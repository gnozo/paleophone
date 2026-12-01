import * as THREE from '../three.module.min.js';
import { GLSL_PHOTOMETRY, GLSL_PROFILE } from './photometry.js';
import { GLSL_STEREO, GLSL_PANO, LIMIT_COS, scaleFor, panoCentre } from './projection.js';
import { FRAME } from './frame.js';

// WebGL engine: one Points buffer for all stars (positions in the display frame), a picking pass with ids,
// a diffuse sphere (panorama in J2000, rotated to the display frame).
export function webgl(count, image) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, preserveDrawingBuffer: true });
  renderer.setClearColor(0);
  const canvas = renderer.domElement;
  const scene = new THREE.Scene();
  const idScene = new THREE.Scene();
  const idTarget = new THREE.WebGLRenderTarget(1, 1);
  idTarget.scissorTest = true;
  const pixel = new Uint8Array(4);
  const uniforms = { dpr: { value: 1 }, realistic: { value: 1 }, bands: { value: new THREE.Vector4() }, planets: { value: 0 }, projScale: { value: 1 }, aspect: { value: 1 }, plan: { value: 0 }, horizon: { value: 0 }, limitMag: { value: 99 }, pano: { value: 0 }, az0: { value: 0 }, alt0: { value: 0 }, halfV: { value: 1 } };
  const vertexShader = `
    uniform float dpr, realistic, planets, horizon, limitMag;
    uniform vec4 bands;
    ${GLSL_STEREO}
    ${GLSL_PANO}
    attribute vec2 photometry; // V, band
    attribute vec3 tint, idColor;
    attribute float emph;
    varying vec3 hue, key;
    varying float lumValue;
    void main() {
      vec4 eye = modelViewMatrix * vec4(position, 1.0);
      vec4 world = modelMatrix * vec4(position, 1.0);
      float ct;
      gl_Position = stereo(eye.xyz, ct);
      if (pano > 0.5) { float ok; gl_Position = panoProj(world.xyz, ok); ct = ok; }
      float m = photometry.x;
      ${GLSL_PHOTOMETRY}
      gl_PointSize = dpr * size;
      lumValue = lum;
      hue = mix(vec3(1.0), tint, realistic);
      key = idColor;
      #ifdef PICKING
      gl_Position.z = clamp((m + 5.0) / 14.0, 0.0, 1.0) * gl_Position.w; // brighter stars win overlaps
      #endif
      float enabled = photometry.y < 4.0 ? bands[int(photometry.y)] : planets;
      if (ct < -0.2 || enabled < 0.5 || (horizon > 0.5 && world.y < 0.0) || m > limitMag) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    }`;
  const fragmentShader = `
    uniform float realistic;
    varying vec3 hue, key;
    varying float lumValue;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      float lum = lumValue;
      ${GLSL_PROFILE}
      if (v < 0.0078) discard;
      #ifdef PICKING
      gl_FragColor = vec4(key, 1.0);
      #else
      gl_FragColor = vec4(hue, v);
      #endif
    }`;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const photometry = new Float32Array(count * 2);
  const tint = new Float32Array(count * 3);
  const ids = new Float32Array(count * 3);
  const emph = new Float32Array(count);
  for (let i = 0; i < count; i++) { const id = i + 1; ids.set([(id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255], i * 3); }
  const attrs = { position: [positions, 3], photometry: [photometry, 2], tint: [tint, 3], idColor: [ids, 3], emph: [emph, 1] };
  for (const [key, [arr, size]] of Object.entries(attrs)) geometry.setAttribute(key, new THREE.BufferAttribute(arr, size));
  const stars = new THREE.Points(geometry, new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  const idStars = new THREE.Points(geometry, new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, defines: { PICKING: 1 }, depthFunc: THREE.LessDepth }));
  stars.frustumCulled = idStars.frustumCulled = false;
  stars.renderOrder = 2;
  const group = new THREE.Group(), idGroup = new THREE.Group(); group.matrixAutoUpdate = idGroup.matrixAutoUpdate = false;
  group.add(stars); idGroup.add(idStars); scene.add(group); idScene.add(idGroup);

  const panorama = new THREE.Texture(image);
  panorama.wrapS = THREE.RepeatWrapping; panorama.colorSpace = THREE.NoColorSpace; panorama.minFilter = THREE.LinearMipmapLinearFilter; panorama.generateMipmaps = true; // mipmaps: the background is sampled with a LOD bias so it reads as a soft glow, not a photo
  // Diffuse background: a full-screen quad; each pixel is un-projected (inverse stereographic) to a world direction,
  // then rotated back to J2000 where the panorama lives.
  const diffuse = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { panorama: { value: panorama }, exposure: { value: 1 }, mono: { value: 0 }, projScale: uniforms.projScale, aspect: uniforms.aspect, plan: uniforms.plan, camRot: { value: new THREE.Matrix3() }, frameInv: { value: new THREE.Matrix3() }, horizon: uniforms.horizon, sunAlt: { value: -90 }, pano: uniforms.pano, az0: uniforms.az0, alt0: uniforms.alt0, halfV: uniforms.halfV },
    depthWrite: false, depthTest: false,
    vertexShader: 'varying vec2 ndc; void main(){ ndc = position.xy; gl_Position = vec4(position.xy, 0.9, 1.0); }',
    fragmentShader: `
      uniform sampler2D panorama; uniform float exposure, mono, projScale, aspect, horizon, sunAlt, pano, az0, alt0, halfV, plan; uniform mat3 camRot, frameInv; varying vec2 ndc;
      void main(){
        vec3 w;
        if (pano > 0.5) {
          float az = az0 + ndc.x * aspect * halfV, alt = alt0 + ndc.y * halfV;
          if (abs(alt) > 1.5707963) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
          w = vec3(sin(az) * cos(alt), sin(alt), -cos(az) * cos(alt));
        } else {
          vec2 q = vec2(ndc.x * aspect, ndc.y) / projScale;
          float r = length(q), th = plan > 0.5 ? atan(r) : 2.0 * atan(r);
          vec3 d = r < 1e-6 ? vec3(0.0, 0.0, -1.0) : vec3(sin(th) * q / r, -cos(th));
          w = camRot * d;                 // display-frame direction
        }
        vec3 p = normalize(frameInv * w); // back to J2000 for the panorama
        float u = fract(0.5 - atan(-p.z, p.x) / 6.28318530718);
        float v = 0.5 + asin(clamp(p.y, -1.0, 1.0)) / 3.14159265359;
        // Soft diffuse glow: blurred sample (LOD bias), gamma, highlight compression, strong desaturation toward a cool grey.
        vec3 raw = pow(texture2D(panorama, vec2(u, v), 1.6).rgb, vec3(1.7));
        float l = dot(raw, vec3(0.3, 0.5, 0.2)) * exposure * 1.6;
        l = l / (0.55 + l);                      // never saturates, keeps the band readable without dominating
        vec3 tintC = normalize(raw + 0.02) * 1.6;
        vec3 photo = mix(vec3(l), l * tintC * vec3(0.78, 0.84, 1.0), 0.35) * 0.62;
        vec3 sky = mix(photo, vec3(l * 0.5), mono);
        // daylight / twilight veil (scenario Sun), then ground below the horizon
        float day = smoothstep(-18.0, -3.0, sunAlt);
        vec3 dayCol = mix(vec3(0.05, 0.08, 0.16), vec3(0.47, 0.60, 0.82), smoothstep(-6.0, 6.0, sunAlt));
        sky = mix(sky, dayCol, day * 0.92);
        if (horizon > 0.5) {
          // GLSL: smoothstep(edge0, edge1, x) is undefined when edge0 >= edge1 (real GPUs differ from SwiftShader)
          float g = 1.0 - smoothstep(-0.012, 0.0, w.y);
          float hatch = 0.5 + 0.5 * sin((w.x + w.z) * 160.0);
          vec3 ground = vec3(0.075, 0.072, 0.066) + 0.028 * hatch + 0.10 * day;
          ground += vec3(0.05) * exp(w.y * 40.0) * (1.0 - g * 0.0); // faint glow just under the horizon line
          sky = mix(sky, ground, g);
          sky += vec3(0.30) * (1.0 - smoothstep(0.0, 0.003, abs(w.y))) * (0.6 + 0.4 * day); // horizon line
        }
        gl_FragColor = vec4(sky, 1.0);
      }` }));
  diffuse.frustumCulled = false; diffuse.renderOrder = 0;
  scene.add(diffuse);
  const frameMatrix = new THREE.Matrix4();
  image.addEventListener('load', () => { panorama.needsUpdate = true; });
  if (image.naturalWidth) panorama.needsUpdate = true;

  return {
    canvas, name: 'WebGL 2', buffers: { positions, photometry, tint, emph },
    commit(which) { for (const k of which || Object.keys(attrs)) geometry.attributes[k].needsUpdate = true; },
    setFrameRotation(m4) { frameMatrix.copy(m4); },
    resize(w, h) {
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setSize(w, h, false);
      idTarget.setSize(canvas.width, canvas.height);
      uniforms.dpr.value = renderer.getPixelRatio();
    },
    paint(camera, state) {
      uniforms.realistic.value = +state.realistic;
      uniforms.bands.value.fromArray(state.bits);
      uniforms.planets.value = +state.planets;
      uniforms.projScale.value = scaleFor(camera.fov); uniforms.aspect.value = camera.aspect;
      uniforms.pano.value = FRAME.proj === 'pano' ? 1 : 0; uniforms.plan.value = FRAME.proj === 'plan' ? 1 : 0; uniforms.halfV.value = camera.fov * Math.PI / 360;
      { const [a, b] = panoCentre(camera); uniforms.az0.value = a; uniforms.alt0.value = b; }
      diffuse.material.uniforms.camRot.value.setFromMatrix4(camera.matrixWorld);
      group.matrix.copy(FRAME.matrix); idGroup.matrix.copy(FRAME.matrix);
      uniforms.horizon.value = FRAME.horizon ? 1 : 0; uniforms.limitMag.value = FRAME.limitMag;
      diffuse.material.uniforms.sunAlt.value = state.sunAlt ?? -90;
      diffuse.material.uniforms.frameInv.value.setFromMatrix4(new THREE.Matrix4().multiplyMatrices(FRAME.matrix, frameMatrix).invert());
      diffuse.visible = (state.milky && image.naturalWidth > 0 && (state.realistic || state.milkySchema)) || FRAME.horizon || (state.sunAlt ?? -90) > -18;
      diffuse.material.uniforms.exposure.value = (state.milky && (state.realistic || state.milkySchema) ? state.exposure : 0) * (state.realistic ? 1 : 0.55);
      diffuse.material.uniforms.mono.value = state.realistic ? 0 : 1;
      renderer.render(scene, camera);
    },
    pick(camera, x, y) {
      const iy = canvas.height - y - 1;
      idTarget.scissor.set(x, iy, 1, 1);
      renderer.setRenderTarget(idTarget);
      renderer.render(idScene, camera);
      renderer.readRenderTargetPixels(idTarget, x, iy, 1, 1, pixel);
      renderer.setRenderTarget(null);
      return (pixel[0] + (pixel[1] << 8) + (pixel[2] << 16)) - 1;
    },
  };
}
