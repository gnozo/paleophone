(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var H0=0,gc=1,z0=2;var vc=1,G0=2,zn=3,Gr=0,hn=1,Gn=2,Oi=0,Vs=1,Ws=2,yc=3,xc=4,V0=5,Vr=100,W0=101,q0=102,j0=103,X0=104,Y0=200,J0=201,$0=202,Z0=203,K0=204,Q0=205,eh=206,th=207,nh=208,ih=209,rh=210,sh=211,ah=212,oh=213,lh=214,Io=0,Lo=1,Wr=2,qs=3,Do=4,Uo=5,No=6,Oo=7,ch=0,uh=1,hh=2,ai=0,dh=1,ph=2,mh=3,fh=4,gh=5,vh=6,yh=7;var _c=300,qr=301,nr=302,Fo=303,ko=304,js=306,Ir=1e3,Lr=1001,Ba=1002,kn=1003,xh=1004;var Xs=1005;var Bn=1006,Bo=1007;var oi=1008;var li=1009,Mc=1010,Sc=1011,jr=1012,Ho=1013,ir=1014,Vn=1015,Xr=1016,zo=1017,Go=1018,Yr=1020,bc=35902,Ec=35899,_h=1021,Mh=1022,In=1023,Ys=1026,Js=1027,Tc=1028,Vo=1029,Sh=1030,wc=1031;var Ac=1033,Wo=33776,qo=33777,jo=33778,Xo=33779,Cc=35840,Rc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Oc=37809,Fc=37810,kc=37811,Bc=37812,Hc=37813,zc=37814,Gc=37815,Vc=37816,Wc=37817,qc=37818,jc=37819,Xc=37820,Yc=37821,Jc=36492,$c=36494,Zc=36495,Kc=36283,Qc=36284,eu=36285,tu=36286;var xs=2300,Ha=2301,ka=2302,ac=2400,oc=2401,lc=2402;var bh=3201;var Eh=0,Th=1,ci="",on="srgb",$i="srgb-linear",_s="linear",mt="srgb";var Ji=7680;var wh=512,Ah=513,Ch=514,nu=515,Rh=516,Ph=517,Ih=518,Lh=519,cc=35044;var iu="300 es",ri=2e3,Ms=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],m0=1234567,Rr=Math.PI/180,Dr=180/Math.PI;function rr(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Vt[255&i]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[255&e]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[63&t|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[255&n]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function uc(i,e){return(i%e+e)%e}function gs(i,e,t){return(1-t)*i+t*e}function Cr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Gt={DEG2RAD:Rr,RAD2DEG:Dr,generateUUID:rr,clamp:nt,euclideanModulo:uc,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:gs,damp:function(i,e,t,n){return gs(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(uc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(m0=i);let e=m0+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Rr},radToDeg:function(i){return i*Dr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Yt,denormalize:Cr},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=u,void(e[t+3]=h);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(h!==y||c!==d||l!==p||u!==m){let f=1-o,g=c*d+l*p+u*m+h*y,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let A=Math.sqrt(x),C=Math.atan2(A,g*v);f=Math.sin(f*C)/A,o=Math.sin(o*C)/A}let S=o*v;if(c=c*f+d*S,l=l*f+p*S,u=u*f+m*S,h=h*f+y*S,f===1-o){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*h+c*p-l*d,e[t+1]=c*m+u*d+l*h-o*p,e[t+2]=l*m+u*p+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),d=c(n/2),p=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"YZX":this._x=d*u*h+l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h-d*p*m;break;case"XZY":this._x=d*u*h-l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(f0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(f0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new R,f0=new Cn,Ze=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],y=r[0],f=r[3],g=r[6],v=r[1],x=r[4],S=r[7],A=r[2],C=r[5],D=r[8];return s[0]=a*y+o*v+c*A,s[3]=a*f+o*x+c*C,s[6]=a*g+o*S+c*D,s[1]=l*y+u*v+h*A,s[4]=l*f+u*x+h*C,s[7]=l*g+u*S+h*D,s[2]=d*y+p*v+m*A,s[5]=d*f+p*x+m*C,s[8]=d*g+p*S+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,p=l*s-a*c,m=t*h+n*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(r*l-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Ze;function ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dh(){let i=Ss("canvas");return i.style.display="block",i}var g0={};function Ur(i){i in g0||(g0[i]=!0,console.warn(i))}function Uh(i,e,t){return new Promise(function(n,r){setTimeout(function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var v0=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y0=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===mt&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?_s:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:_s,toXYZ:v0,fromXYZ:y0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:v0,fromXYZ:y0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ot=Dp();function ii(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Pr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var vr,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=Ss("canvas")),vr.width=e.width,vr.height=e.height;let r=vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*ii(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ii(t[n]/255)):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Up=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ol(r[a].image)):s.push(Ol(r[a]))}else s=Ol(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Np=0,Fl=new R,Jt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=rr(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case Lr:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case Lr:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=_c,Jt.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],m=c[9],y=c[2],f=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,S=(p+1)/2,A=(g+1)/2,C=(u+d)/4,D=(h+y)/4,N=(m+f)/4;return x>S&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=C/n,s=D/n):S>A?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=C/r,s=N/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=D/s,r=N/s),this.set(n,r,s,t),this}let v=Math.sqrt((f-m)*(f-m)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Jt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bs=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(s,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),pa.subVectors(this.max,hs),yr.subVectors(e.a,hs),xr.subVectors(e.b,hs),_r.subVectors(e.c,hs),Ti.subVectors(xr,yr),wi.subVectors(_r,xr),qi.subVectors(yr,_r);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-qi.y,qi.x,0];return!!kl(t,yr,xr,_r,pa)&&(t=[1,0,0,0,1,0,0,0,1],!!kl(t,yr,xr,_r,pa)&&(ma.crossVectors(Ti,wi),t=[ma.x,ma.y,ma.z],kl(t,yr,xr,_r,pa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Tn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new R,new R,new R,new R,new R,new R,new R,new R],Tn=new R,da=new Rn,yr=new R,xr=new R,_r=new R,Ti=new R,wi=new R,qi=new R,hs=new R,pa=new R,ma=new R,ji=new R;function kl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ji.fromArray(i,s);let o=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Op=new Rn,ds=new R,Bl=new R,Pn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Op.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(ds,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Bl)),this.expandByPoint(ds.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new R,Hl=new R,fa=new R,Ai=new R,zl=new R,ga=new R,Gl=new R,Zi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hl.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Hl);let s=.5*e.distanceTo(t),a=-this.direction.dot(fa),o=Ai.dot(this.direction),c=-Ai.dot(fa),l=Ai.lengthSq(),u=Math.abs(1-a*a),h,d,p,m;if(u>0)if(h=a*c-o,d=a*o-c,m=s*u,h>=0)if(d>=-m)if(d<=m){let y=1/u;h*=y,d*=y,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Hl).addScaledVector(fa,d),p}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),r=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,r,s){zl.subVectors(t,e),ga.subVectors(n,e),Gl.crossVectors(zl,ga);let a,o=this.direction.dot(Gl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ai.subVectors(this.origin,e);let c=a*this.direction.dot(ga.crossVectors(Ai,ga));if(c<0)return null;let l=a*this.direction.dot(zl.cross(Ai));if(l<0||c+l>o)return null;let u=-a*Ai.dot(Gl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,r,s,a,o,c,l,u,h,d,p,m,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,d,p,m,y,f)}set(e,t,n,r,s,a,o,c,l,u,h,d,p,m,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=m,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,p=a*h,m=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,m=l*u,y=l*h;t[0]=d+y*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,m=l*u,y=l*h;t[0]=d-y*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,m=o*u,y=o*h;t[0]=c*u,t[4]=m*l-p,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,y=o*l;t[0]=c*u,t[4]=y-d*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+m,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,kp)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Ci.crossVectors(n,sn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Ci.crossVectors(n,sn)),Ci.normalize(),va.crossVectors(sn,Ci),r[0]=Ci.x,r[4]=va.x,r[8]=sn.x,r[1]=Ci.y,r[5]=va.y,r[9]=sn.y,r[2]=Ci.z,r[6]=va.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],y=n[6],f=n[10],g=n[14],v=n[3],x=n[7],S=n[11],A=n[15],C=r[0],D=r[4],N=r[8],w=r[12],O=r[1],G=r[5],F=r[9],ee=r[13],X=r[2],j=r[6],se=r[10],ve=r[14],H=r[3],Q=r[7],$=r[11],ue=r[15];return s[0]=a*C+o*O+c*X+l*H,s[4]=a*D+o*G+c*j+l*Q,s[8]=a*N+o*F+c*se+l*$,s[12]=a*w+o*ee+c*ve+l*ue,s[1]=u*C+h*O+d*X+p*H,s[5]=u*D+h*G+d*j+p*Q,s[9]=u*N+h*F+d*se+p*$,s[13]=u*w+h*ee+d*ve+p*ue,s[2]=m*C+y*O+f*X+g*H,s[6]=m*D+y*G+f*j+g*Q,s[10]=m*N+y*F+f*se+g*$,s[14]=m*w+y*ee+f*ve+g*ue,s[3]=v*C+x*O+S*X+A*H,s[7]=v*D+x*G+S*j+A*Q,s[11]=v*N+x*F+S*se+A*$,s[15]=v*w+x*ee+S*ve+A*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14];return e[3]*(+s*c*h-r*l*h-s*o*d+n*l*d+r*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-r*a*p+r*l*u-s*c*u)+e[11]*(+t*l*h-t*o*p-s*a*h+n*a*p+s*o*u-n*l*u)+e[15]*(-r*o*u-t*c*h+t*o*d+r*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],y=e[13],f=e[14],g=e[15],v=h*f*l-y*d*l+y*c*p-o*f*p-h*c*g+o*d*g,x=m*d*l-u*f*l-m*c*p+a*f*p+u*c*g-a*d*g,S=u*y*l-m*h*l+m*o*p-a*y*p-u*o*g+a*h*g,A=m*h*c-u*y*c-m*o*d+a*y*d+u*o*f-a*h*f,C=t*v+n*x+r*S+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=v*D,e[1]=(y*d*s-h*f*s-y*r*p+n*f*p+h*r*g-n*d*g)*D,e[2]=(o*f*s-y*c*s+y*r*l-n*f*l-o*r*g+n*c*g)*D,e[3]=(h*c*s-o*d*s-h*r*l+n*d*l+o*r*p-n*c*p)*D,e[4]=x*D,e[5]=(u*f*s-m*d*s+m*r*p-t*f*p-u*r*g+t*d*g)*D,e[6]=(m*c*s-a*f*s-m*r*l+t*f*l+a*r*g-t*c*g)*D,e[7]=(a*d*s-u*c*s+u*r*l-t*d*l-a*r*p+t*c*p)*D,e[8]=S*D,e[9]=(m*h*s-u*y*s-m*n*p+t*y*p+u*n*g-t*h*g)*D,e[10]=(a*y*s-m*o*s+m*n*l-t*y*l-a*n*g+t*o*g)*D,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*p-t*o*p)*D,e[12]=A*D,e[13]=(u*y*r-m*h*r+m*n*d-t*y*d-u*n*f+t*h*f)*D,e[14]=(m*o*r-a*y*r-m*n*c+t*y*c+a*n*f-t*o*f)*D,e[15]=(a*h*r-u*o*r+u*n*c-t*h*c-a*n*d+t*o*d)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,p=s*u,m=s*h,y=a*u,f=a*h,g=o*h,v=c*l,x=c*u,S=c*h,A=n.x,C=n.y,D=n.z;return r[0]=(1-(y+g))*A,r[1]=(p+S)*A,r[2]=(m-x)*A,r[3]=0,r[4]=(p-S)*C,r[5]=(1-(d+g))*C,r[6]=(f+v)*C,r[7]=0,r[8]=(m+x)*D,r[9]=(f-v)*D,r[10]=(1-(d+y))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),a=Mr.set(r[4],r[5],r[6]).length(),o=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],wn.copy(this);let c=1/s,l=1/a,u=1/o;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=l,wn.elements[5]*=l,wn.elements[6]*=l,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),m,y;if(c)m=s/(a-s),y=a*s/(a-s);else if(o===ri)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else{if(o!==Ms)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),y=-a*s/(a-s)}return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),m,y;if(c)m=1/(a-s),y=a/(a-s);else if(o===ri)m=-2/(a-s),y=-(a+s)/(a-s);else{if(o!==Ms)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),y=-s/(a-s)}return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new R,wn=new Ne,Fp=new R(0,0,0),kp=new R(1,1,1),Ci=new R,va=new R,sn=new R,x0=new Ne,_0=new Cn,Hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return x0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(x0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _0.setFromEuler(this),this.setFromQuaternion(_0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Bp=0,M0=new R,Sr=new Cn,Qn=new Ne,ya=new R,ps=new R,Hp=new R,zp=new Cn,S0=new R(1,0,0),b0=new R(0,1,0),E0=new R(0,0,1),T0={type:"added"},Gp={type:"removed"},br={type:"childadded",child:null},Vl={type:"childremoved",child:null},cn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Hn,n=new Cn,r=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ze}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(S0,e)}rotateY(e){return this.rotateOnAxis(b0,e)}rotateZ(e){return this.rotateOnAxis(E0,e)}translateOnAxis(e,t){return M0.copy(e).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(S0,e)}translateY(e){return this.translateOnAxis(b0,e)}translateZ(e){return this.translateOnAxis(E0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ps,ya,this.up):Qn.lookAt(ya,ps,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Qn),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(T0),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(T0),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new R(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new R,ei=new R,Wl=new R,ti=new R,Er=new R,Tr=new R,w0=new R,ql=new R,jl=new R,Xl=new R,Yl=new St,Jl=new St,$l=new St,ni=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),An.subVectors(e,t),r.cross(An);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){An.subVectors(r,t),ei.subVectors(n,t),Wl.subVectors(e,t);let a=An.dot(An),o=An.dot(ei),c=An.dot(Wl),l=ei.dot(ei),u=ei.dot(Wl),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,m=(a*u-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ti)!==null&&ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Yl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yl,s.x),a.addScaledVector(Jl,s.y),a.addScaledVector($l,s.z),a}static isFrontFacing(e,t,n,r){return An.subVectors(n,t),ei.subVectors(e,t),An.cross(ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),.5*An.cross(ei).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Er.subVectors(r,n),Tr.subVectors(s,n),ql.subVectors(e,n);let c=Er.dot(ql),l=Tr.dot(ql);if(c<=0&&l<=0)return t.copy(n);jl.subVectors(e,r);let u=Er.dot(jl),h=Tr.dot(jl);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Er,a);Xl.subVectors(e,s);let p=Er.dot(Xl),m=Tr.dot(Xl);if(m>=0&&p<=m)return t.copy(s);let y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Tr,o);let f=u*m-p*h;if(f<=0&&h-u>=0&&p-m>=0)return w0.subVectors(s,r),o=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(w0,o);let g=1/(f+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(Er,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=uc(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Zl(a,s,e+1/3),this.g=Zl(a,s,e),this.b=Zl(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Nh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ot.workingToColorSpace(Wt.copy(this),e),65536*Math.round(nt(255*Wt.r,0,255))+256*Math.round(nt(255*Wt.g,0,255))+Math.round(nt(255*Wt.b,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=on){ot.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,r=Wt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(xa);let n=gs(Ri.h,xa.h,t),r=gs(Ri.s,xa.s,t),s=gs(Ri.l,xa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new st;st.NAMES=Nh;var Vp=0,Di=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ts=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dg=Wp();function Wp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;!(8388608&l);)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ut=new R,_a=new Re,qp=0,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),r=Yt(r,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var ws=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},jp=0,gn=new Ne,Kl=new cn,wr=new R,an=new Rn,ms=new Rn,Bt=new R,Et=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?As:ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(an.min,ms.min),an.expandByPoint(Bt),Bt.addVectors(an.max,ms.max),an.expandByPoint(Bt)):(an.expandByPoint(ms.min),an.expandByPoint(ms.max))}an.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Bt.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(e,l),Bt.add(wr)),r=Math.max(r,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new R,c[N]=new R;let l=new R,u=new R,h=new R,d=new Re,p=new Re,m=new Re,y=new R,f=new R;function g(N,w,O){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,O),d.fromBufferAttribute(s,N),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,O),u.sub(l),h.sub(l),p.sub(d),m.sub(d);let G=1/(p.x*m.y-m.x*p.y);isFinite(G)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(G),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(G),o[N].add(y),o[w].add(y),o[O].add(y),c[N].add(f),c[w].add(f),c[O].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,w=v.length;N<w;++N){let O=v[N],G=O.start;for(let F=G,ee=G+O.count;F<ee;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let x=new R,S=new R,A=new R,C=new R;function D(N){A.fromBufferAttribute(r,N),C.copy(A);let w=o[N];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),S.crossVectors(C,w);let O=S.dot(c[N])<0?-1:1;a.setXYZW(N,x.x,x.y,x.z,O)}for(let N=0,w=v.length;N<w;++N){let O=v[N],G=O.start;for(let F=G,ee=G+O.count;F<ee;F+=3)D(e.getX(F+0)),D(e.getX(F+1)),D(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new R,s=new R,a=new R,o=new R,c=new R,l=new R,u=new R,h=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,m=0;for(let y=0,f=c.length;y<f;y++){p=o.isInterleavedBufferAttribute?c[y]*o.data.stride+o.offset:c[y]*u;for(let g=0;g<u;g++)d[m++]=l[p++]}return new $t(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let d=e(l[u],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},A0=new Ne,Xi=new Zi,Ma=new Pn,C0=new R,Sa=new R,ba=new R,Ea=new R,Ql=new R,Ta=new R,R0=new R,wa=new R,jt=class extends cn{constructor(e=new Et,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ta.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(Ql.fromBufferAttribute(h,e),a?Ta.addScaledVector(Ql,u):Ta.addScaledVector(Ql.sub(t),u))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Xi.copy(e.ray).recast(e.near),Ma.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ma,C0)===null||Xi.origin.distanceToSquared(C0)>(e.far-e.near)**2))return;A0.copy(s).invert(),Xi.copy(e.ray).applyMatrix4(A0),n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Xi)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=Aa(this,g,e,n,l,u,h,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)r=Aa(this,a,e,n,l,u,h,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=Aa(this,g,e,n,l,u,h,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);m<y;m+=3)r=Aa(this,a,e,n,l,u,h,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Aa(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Sa),i.getVertexPosition(c,ba),i.getVertexPosition(l,Ea);let u=(function(h,d,p,m,y,f,g,v){let x;if(x=d.side===1?m.intersectTriangle(g,f,y,!0,v):m.intersectTriangle(y,f,g,d.side===0,v),x===null)return null;wa.copy(v),wa.applyMatrix4(h.matrixWorld);let S=p.ray.origin.distanceTo(wa);return S<p.near||S>p.far?null:{distance:S,point:wa.clone(),object:h}})(i,e,t,n,Sa,ba,Ea,R0);if(u){let h=new R;ni.getBarycoord(R0,Sa,ba,Ea,h),r&&(u.uv=ni.getInterpolatedAttribute(r,o,c,l,h,new Re)),s&&(u.uv1=ni.getInterpolatedAttribute(s,o,c,l,h,new Re)),a&&(u.normal=ni.getInterpolatedAttribute(a,o,c,l,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};ni.getNormal(Sa,ba,Ea,d.normal),u.face=d,u.barycoord=h}return u}var Ki=class i extends Et{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;function m(y,f,g,v,x,S,A,C,D,N,w){let O=S/D,G=A/N,F=S/2,ee=A/2,X=C/2,j=D+1,se=N+1,ve=0,H=0,Q=new R;for(let $=0;$<se;$++){let ue=$*G-ee;for(let re=0;re<j;re++){let te=re*O-F;Q[y]=te*v,Q[f]=ue*x,Q[g]=X,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[f]=0,Q[g]=C>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(re/D),h.push(1-$/N),ve+=1}}for(let $=0;$<N;$++)for(let ue=0;ue<D;ue++){let re=d+ue+j*$,te=d+ue+j*($+1),he=d+(ue+1)+j*($+1),K=d+(ue+1)+j*$;c.push(re,te,K),c.push(te,he,K),H+=6}o.addGroup(p,H,w),p+=H,d+=ve}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let r in n)e[r]=n[r]}return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Oh={clone:sr,merge:Xt},Zt=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new R,P0=new Re,I0=new Re,qt=class extends Or{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Dr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Rr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Dr*Math.atan(Math.tan(.5*Rr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,P0,I0),t.subVectors(I0,P0)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Rr*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Wa=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(Ar,1,e,t);r.layers=this.layers,this.add(r);let s=new qt(Ar,1,e,t);s.layers=this.layers,this.add(s);let a=new qt(Ar,1,e,t);a.layers=this.layers,this.add(a);let o=new qt(Ar,1,e,t);o.layers=this.layers,this.add(o);let c=new qt(Ar,1,e,t);c.layers=this.layers,this.add(c);let l=new qt(Ar,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Ms)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Cs=class extends Jt{constructor(e=[],t=301,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ki(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new jt(r,s),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=Bn),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},On=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),g=this._getHandJoint(l,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pg=new R;var mg=new R,fg=new R,gg=new R,vg=new Re,yg=new Re,xg=new Ne,_g=new R,Mg=new R,Sg=new R,bg=new Re,Eg=new Re,Tg=new Re;var wg=new R,Ag=new R;var Cg=new R,Rg=new St,Pg=new St,Ig=new R,Lg=new Ne,Dg=new R,Ug=new Pn,Ng=new Ne,Og=new Zi;var Fg=new Ne,kg=new Ne;var Bg=new Ne,Hg=new Ne;var zg=new Rn,Gg=new Ne,Vg=new jt,Wg=new Pn;var ec=new R,Yp=new R,Jp=new Ze,Nn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Pn,$p=new Re(.5,.5),Ca=new R,Qi=class{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,s=new Nn,a=new Nn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],m=s[8],y=s[9],f=s[10],g=s[11],v=s[12],x=s[13],S=s[14],A=s[15];if(r[0].setComponents(l-a,p-u,g-m,A-v).normalize(),r[1].setComponents(l+a,p+u,g+m,A+v).normalize(),r[2].setComponents(l+o,p+h,g+y,A+x).normalize(),r[3].setComponents(l-o,p-h,g-y,A-x).normalize(),n)r[4].setComponents(c,d,f,S).normalize(),r[5].setComponents(l-c,p-d,g-f,A-S).normalize();else if(r[4].setComponents(l-c,p-d,g-f,A-S).normalize(),t===ri)r[5].setComponents(l+c,p+d,g+f,A+S).normalize();else{if(t!==Ms)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(c,d,f,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=$p.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ca.x=r.normal.x>0?e.max.x:e.min.x,Ca.y=r.normal.y>0?e.max.y:e.min.y,Ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dn=new Ne,Un=new Qi,ja=class i{constructor(){this.coordinateSystem=ri}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Un.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Un.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Un.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Un.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Un.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Un.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Un.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Un.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let r=t.cameras[n];if(Dn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Un.setFromProjectionMatrix(Dn,r.coordinateSystem,r.reversedDepth),Un.containsPoint(e))return!0}return!1}clone(){return new i}};var hc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},qg=new Ne,jg=new st(1,1,1),Xg=new Qi,Yg=new ja,Jg=new Rn,$g=new Pn,Zg=new R,Kg=new R,Qg=new R,e2=new hc,t2=new jt;var n2=new R,i2=new R,r2=new Ne,s2=new Zi,a2=new Pn,o2=new R,l2=new R;var c2=new R,u2=new R;var Xa=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},L0=new Ne,dc=new Zi,Ra=new Pn,Pa=new R,Br=class extends cn{constructor(e=new Et,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;L0.copy(r).invert(),dc.copy(e.ray).applyMatrix4(L0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null)for(let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);h<d;h++){let p=l.getX(h);Pa.fromBufferAttribute(u,p),D0(Pa,p,c,r,e,t,this)}else for(let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);h<d;h++)Pa.fromBufferAttribute(u,h),D0(Pa,h,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function D0(i,e,t,n,r,s,a){let o=dc.distanceSqToPoint(i);if(o<t){let c=new R;dc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rs=class extends Jt{constructor(e,t,n=1014,r,s,a,o=1003,c=1003,l,u=1026,h=1){if(u!==Ys&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ps=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ya=class i extends Et{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,m=2*n+s,y=r+1,f=new R,g=new R;for(let v=0;v<=m;v++){let x=0,S=0,A=0,C=0;if(v<=n){let w=v/n,O=w*Math.PI/2;S=-u-e*Math.cos(O),A=e*Math.sin(O),C=-e*Math.cos(O),x=w*h}else if(v<=n+s){let w=(v-n)/s;S=w*t-u,A=e,C=0,x=h+w*d}else{let w=(v-n-s)/n,O=w*Math.PI/2;S=u+e*Math.sin(O),A=e*Math.cos(O),C=e*Math.sin(O),x=h+d+w*h}let D=Math.max(0,Math.min(1,x/p)),N=0;v===0?N=.5/r:v===m&&(N=-.5/r);for(let w=0;w<=r;w++){let O=w/r,G=O*Math.PI*2,F=Math.sin(G),ee=Math.cos(G);g.x=-A*ee,g.y=S,g.z=A*F,o.push(g.x,g.y,g.z),f.set(-A*ee,C,A*F),f.normalize(),c.push(f.x,f.y,f.z),l.push(O+N,D)}if(v>0){let w=(v-1)*y;for(let O=0;O<r;O++){let G=w+O,F=w+O+1,ee=v*y+O,X=v*y+O+1;a.push(G,F,ee),a.push(F,X,ee)}}}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ja=class i extends Et{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new R,u=new Re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Is=class i extends Et{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],p=[],m=0,y=[],f=n/2,g=0;function v(x){let S=m,A=new Re,C=new R,D=0,N=x===!0?e:t,w=x===!0?1:-1;for(let G=1;G<=r;G++)h.push(0,f*w,0),d.push(0,w,0),p.push(.5,.5),m++;let O=m;for(let G=0;G<=r;G++){let F=G/r*c+o,ee=Math.cos(F),X=Math.sin(F);C.x=N*X,C.y=f*w,C.z=N*ee,h.push(C.x,C.y,C.z),d.push(0,w,0),A.x=.5*ee+.5,A.y=.5*X*w+.5,p.push(A.x,A.y),m++}for(let G=0;G<r;G++){let F=S+G,ee=O+G;x===!0?u.push(ee,ee+1,F):u.push(ee+1,ee,F),D+=3}l.addGroup(g,D,x===!0?1:2),g+=D}(function(){let x=new R,S=new R,A=0,C=(t-e)/n;for(let D=0;D<=s;D++){let N=[],w=D/s,O=w*(t-e)+e;for(let G=0;G<=r;G++){let F=G/r,ee=F*c+o,X=Math.sin(ee),j=Math.cos(ee);S.x=O*X,S.y=-w*n+f,S.z=O*j,h.push(S.x,S.y,S.z),x.set(X,C,j).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-w),N.push(m++)}y.push(N)}for(let D=0;D<r;D++)for(let N=0;N<s;N++){let w=y[N][D],O=y[N+1][D],G=y[N+1][D+1],F=y[N][D+1];(e>0||N!==0)&&(u.push(w,O,F),A+=3),(t>0||N!==s-1)&&(u.push(O,G,F),A+=3)}l.addGroup(g,A,0),g+=A})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class i extends Is{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ui=class i extends Et{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(p,m,y,f){let g=f+1,v=[];for(let x=0;x<=g;x++){v[x]=[];let S=p.clone().lerp(y,x/g),A=m.clone().lerp(y,x/g),C=g-x;for(let D=0;D<=C;D++)v[x][D]=D===0&&x===g?S:S.clone().lerp(A,D/C)}for(let x=0;x<g;x++)for(let S=0;S<2*(g-x)-1;S++){let A=Math.floor(S/2);S%2==0?(c(v[x][A+1]),c(v[x+1][A]),c(v[x][A])):(c(v[x][A+1]),c(v[x+1][A+1]),c(v[x+1][A]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let y=3*p;m.x=e[y+0],m.y=e[y+1],m.z=e[y+2]}function u(p,m,y,f){f<0&&p.x===1&&(a[m]=p.x-1),y.x===0&&y.z===0&&(a[m]=f/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new R,y=new R,f=new R;for(let g=0;g<t.length;g+=3)l(t[g+0],m),l(t[g+1],y),l(t[g+2],f),o(m,y,f,p)})(r),(function(p){let m=new R;for(let y=0;y<s.length;y+=3)m.x=s[y+0],m.y=s[y+1],m.z=s[y+2],m.normalize().multiplyScalar(p),s[y+0]=m.x,s[y+1]=m.y,s[y+2]=m.z})(n),(function(){let p=new R;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let y=h(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(y,1-f)}(function(){let m=new R,y=new R,f=new R,g=new R,v=new Re,x=new Re,S=new Re;for(let A=0,C=0;A<s.length;A+=9,C+=6){m.set(s[A+0],s[A+1],s[A+2]),y.set(s[A+3],s[A+4],s[A+5]),f.set(s[A+6],s[A+7],s[A+8]),v.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),g.copy(m).add(y).add(f).divideScalar(3);let D=h(g);u(v,C+0,m,D),u(x,C+2,y,D),u(S,C+4,f,D)}})(),(function(){for(let m=0;m<a.length;m+=6){let y=a[m+0],f=a[m+2],g=a[m+4],v=Math.max(y,f,g),x=Math.min(y,f,g);v>.9&&x<.1&&(y<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Za=class i extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ia=new R,La=new R,tc=new R,Da=new ni,Ka=class extends Et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Rr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:f,c:g}=Da;if(y.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Da.getNormal(tc),h[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,h[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let x=(v+1)%3,S=h[v],A=h[x],C=Da[u[v]],D=Da[u[x]],N=`${S}_${A}`,w=`${A}_${S}`;w in d&&d[w]?(tc.dot(d[w].normal)<=s&&(p.push(C.x,C.y,C.z),p.push(D.x,D.y,D.z)),d[w]=null):N in d||(d[N]={index0:l[v],index1:l[x],normal:tc.clone()})}}for(let m in d)if(d[m]){let{index0:y,index1:f}=d[m];Ia.fromBufferAttribute(o,y),La.fromBufferAttribute(o,f),p.push(Ia.x,Ia.y,Ia.z),p.push(La.x,La.y,La.z)}this.setAttribute("position",new qe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let u=n[r];return(r+(a-u)/(n[r+1]-u))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Re:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],s=[],a=[],o=new R,c=new Ne;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new R)}s[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(nt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(nt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hr=class extends un{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Re){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends Hr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,h){let d=(a-s)/l-(o-s)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,p*=u,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Ua=new R,nc=new au,ic=new au,rc=new au,eo=class extends un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),u=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:u===0&&l===s-1&&(l=s-2,u=1),this.closed||l>0?o=r[(l-1)%s]:(Ua.subVectors(r[0],r[1]).add(r[0]),o=Ua);let h=r[l%s],d=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(Ua.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),nc.initNonuniformCatmullRom(o.x,h.x,d.x,c.x,m,y,f),ic.initNonuniformCatmullRom(o.y,h.y,d.y,c.y,m,y,f),rc.initNonuniformCatmullRom(o.z,h.z,d.z,c.z,m,y,f)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(o.x,h.x,d.x,c.x,this.tension),ic.initCatmullRom(o.y,h.y,d.y,c.y,this.tension),rc.initCatmullRom(o.z,h.z,d.z,c.z,this.tension));return n.set(nc.calc(u),ic.calc(u),rc.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function U0(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function vs(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function ys(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var Ls=class extends un{constructor(e=new Re,t=new Re,n=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Re){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,r.x,s.x,a.x,o.x),ys(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends un{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,r.x,s.x,a.x,o.x),ys(e,r.y,s.y,a.y,o.y),ys(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ds=class extends un{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends un{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends un{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(vs(e,r.x,s.x,a.x),vs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends un{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(vs(e,r.x,s.x,a.x),vs(e,r.y,s.y,a.y),vs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(U0(o,c.x,l.x,u.x,h.x),U0(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},io=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:eo,CubicBezierCurve:Ls,CubicBezierCurve3:to,EllipseCurve:Hr,LineCurve:Ds,LineCurve3:no,QuadraticBezierCurve:Us,QuadraticBezierCurve3:Ns,SplineCurve:Os}),ro=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new io[r.type]().fromJSON(r))}return this}},Fs=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ds(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Us(this.currentPoint.clone(),new Re(e,t),new Re(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Ls(this.currentPoint.clone(),new Re(e,t),new Re(n,r),new Re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Os(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Hr(e,t,n,r,s,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class extends Fs{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Fs().fromJSON(r))}return this}};function Zp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=N0(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(u,h,d,p){let m=[];for(let y=0,f=h.length;y<f;y++){let g=N0(u,h[y]*p,y<f-1?h[y+1]*p:u.length,p,!1);g===g.next&&(g.steiner=!0),m.push(sm(g))}m.sort(nm);for(let y=0;y<m.length;y++)d=im(m[y],d);return d})(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){let p=i[d],m=i[d+1];p<o&&(o=p),m<c&&(c=m),p>u&&(u=p),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Bs(s,a,t,o,c,l,0),a}function N0(i,e,t,n,r){let s;if(r===(function(a,o,c,l){let u=0;for(let h=o,d=c-l;h<c;h+=l)u+=(a[d]-a[h])*(a[h+1]+a[d+1]),d=h;return u})(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=O0(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=O0(a/n|0,i[a],i[a+1],s);return s&&zr(s,s.next)&&(zs(s),s=s.next),s}function er(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!zr(n,n.next)&&Rt(n.prev,n,n.next)!==0)n=n.next;else{if(zs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Bs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(c,l,u,h){let d=c;do d.z===0&&(d.z=pc(d.x,d.y,l,u,h)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,y=1;do{let f,g=p;p=null;let v=null;for(m=0;g;){m++;let x=g,S=0;for(let C=0;C<y&&(S++,x=x.nextZ,x);C++);let A=y;for(;S>0||A>0&&x;)S!==0&&(A===0||!x||g.z<=x.z)?(f=g,g=g.nextZ,S--):(f=x,x=x.nextZ,A--),v?v.nextZ=f:p=f,f.prevZ=v,v=f;g=x}v.nextZ=null,y*=2}while(m>1)})(d)})(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Qp(i,n,r,s):Kp(i))e.push(c.i,i.i,l.i),zs(i),i=l.next,o=l.next;else if((i=l)===o){a?a===1?Bs(i=em(er(i),e),e,t,n,r,s,2):a===2&&tm(i,e,t,n,r,s):Bs(er(i),e,t,n,r,s,1);break}}}function Kp(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(r,s,a),h=Math.min(o,c,l),d=Math.max(r,s,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&fs(r,o,s,c,a,l,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qp(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Rt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,u=r.y,h=s.y,d=a.y,p=Math.min(o,c,l),m=Math.min(u,h,d),y=Math.max(o,c,l),f=Math.max(u,h,d),g=pc(p,m,e,t,n),v=pc(y,f,e,t,n),x=i.prevZ,S=i.nextZ;for(;x&&x.z>=g&&S&&S.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&fs(o,u,c,h,l,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=y&&S.y>=m&&S.y<=f&&S!==r&&S!==a&&fs(o,u,c,h,l,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&fs(o,u,c,h,l,d,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=y&&S.y>=m&&S.y<=f&&S!==r&&S!==a&&fs(o,u,c,h,l,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function em(i,e){let t=i;do{let n=t.prev,r=t.next.next;!zr(n,r)&&kh(n,t,t.next,r)&&Hs(n,r)&&Hs(r,n)&&(e.push(n.i,t.i,r.i),zs(t),zs(t.next),t=i=r),t=t.next}while(t!==i);return er(t)}function tm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&am(a,o)){let c=Bh(a,o);return a=er(a,a.next),c=er(c,c.next),Bs(a,e,t,n,r,s,0),void Bs(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function nm(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function im(i,e){let t=(function(r,s){let a=s,o=r.x,c=r.y,l,u=-1/0;if(zr(r,a))return a;do{if(zr(r,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let y=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(y<=o&&y>u&&(u=y,l=a.x<a.next.x?a:a.next,y===o))return l}a=a.next}while(a!==s);if(!l)return null;let h=l,d=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Fh(c<p?o:u,c,d,p,c<p?u:o,c,a.x,a.y)){let y=Math.abs(c-a.y)/(o-a.x);Hs(a,r)&&(y<m||y===m&&(a.x>l.x||a.x===l.x&&rm(l,a)))&&(l=a,m=y)}a=a.next}while(a!==h);return l})(i,e);if(!t)return e;let n=Bh(t,i);return er(n,n.next),er(t,t.next)}function rm(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function pc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function sm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fh(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function fs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Fh(i,e,t,n,r,s,a,o)}function am(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&kh(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Hs(i,e)&&Hs(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||zr(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function kh(i,e,t,n){let r=Oa(Rt(i,e,t)),s=Oa(Rt(i,e,n)),a=Oa(Rt(t,n,i)),o=Oa(Rt(t,n,e));return r!==s&&a!==o||!(r!==0||!Na(i,t,e))||!(s!==0||!Na(i,n,e))||!(a!==0||!Na(t,i,n))||!(o!==0||!Na(t,e,n))}function Na(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function Hs(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Bh(i,e){let t=mc(i.i,i.x,i.y),n=mc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function O0(i,e,t,n){let r=mc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var fc=class{static triangulate(e,t,n=2){return Zp(e,t,n)}},Fn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];F0(e),k0(n,e);let a=e.length;t.forEach(F0);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,k0(n,t[c]);let o=fc.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function F0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function k0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var so=class i extends Et{constructor(e=new ks([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:om,x,S,A,C,D,N=!1;g&&(x=g.getSpacedPoints(u),N=!0,d=!1,S=g.computeFrenetFrames(u,!1),A=new R,C=new R,D=new R),d||(f=0,p=0,m=0,y=0);let w=o.extractPoints(l),O=w.shape,G=w.holes;if(!Fn.isClockWise(O)){O=O.reverse();for(let B=0,M=G.length;B<M;B++){let E=G[B];Fn.isClockWise(E)&&(G[B]=E.reverse())}}function F(B){let M=10000000000000001e-36,E=B[0];for(let k=1;k<=B.length;k++){let L=k%B.length,Z=B[L],q=Z.x-E.x,J=Z.y-E.y,Me=q*q+J*J,Ce=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(E.x),Math.abs(E.y));Me<=M*Ce*Ce?(B.splice(L,1),k--):E=Z}}F(O),G.forEach(F);let ee=G.length,X=O;for(let B=0;B<ee;B++){let M=G[B];O=O.concat(M)}function j(B,M,E){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(M,E)}let se=O.length;function ve(B,M,E){let k,L,Z,q=B.x-M.x,J=B.y-M.y,Me=E.x-B.x,Ce=E.y-B.y,le=q*q+J*J,Ae=q*Ce-J*Me;if(Math.abs(Ae)>Number.EPSILON){let U=Math.sqrt(le),Y=Math.sqrt(Me*Me+Ce*Ce),ae=M.x-J/U,me=M.y+q/U,xe=((E.x-Ce/Y-ae)*Ce-(E.y+Me/Y-me)*Me)/(q*Ce-J*Me);k=ae+q*xe-B.x,L=me+J*xe-B.y;let fe=k*k+L*L;if(fe<=2)return new Re(k,L);Z=Math.sqrt(fe/2)}else{let U=!1;q>Number.EPSILON?Me>Number.EPSILON&&(U=!0):q<-Number.EPSILON?Me<-Number.EPSILON&&(U=!0):Math.sign(J)===Math.sign(Ce)&&(U=!0),U?(k=-J,L=q,Z=Math.sqrt(le)):(k=q,L=J,Z=Math.sqrt(le/2))}return new Re(k/Z,L/Z)}let H=[];for(let B=0,M=X.length,E=M-1,k=B+1;B<M;B++,E++,k++)E===M&&(E=0),k===M&&(k=0),H[B]=ve(X[B],X[E],X[k]);let Q=[],$,ue,re=H.concat();for(let B=0,M=ee;B<M;B++){let E=G[B];$=[];for(let k=0,L=E.length,Z=L-1,q=k+1;k<L;k++,Z++,q++)Z===L&&(Z=0),q===L&&(q=0),$[k]=ve(E[k],E[Z],E[q]);Q.push($),re=re.concat($)}if(f===0)ue=Fn.triangulateShape(X,G);else{let B=[],M=[];for(let E=0;E<f;E++){let k=E/f,L=p*Math.cos(k*Math.PI/2),Z=m*Math.sin(k*Math.PI/2)+y;for(let q=0,J=X.length;q<J;q++){let Me=j(X[q],H[q],Z);be(Me.x,Me.y,-L),k===0&&B.push(Me)}for(let q=0,J=ee;q<J;q++){let Me=G[q];$=Q[q];let Ce=[];for(let le=0,Ae=Me.length;le<Ae;le++){let U=j(Me[le],$[le],Z);be(U.x,U.y,-L),k===0&&Ce.push(U)}k===0&&M.push(Ce)}}ue=Fn.triangulateShape(B,M)}let te=ue.length,he=m+y;for(let B=0;B<se;B++){let M=d?j(O[B],re[B],he):O[B];N?(C.copy(S.normals[0]).multiplyScalar(M.x),A.copy(S.binormals[0]).multiplyScalar(M.y),D.copy(x[0]).add(C).add(A),be(D.x,D.y,D.z)):be(M.x,M.y,0)}for(let B=1;B<=u;B++)for(let M=0;M<se;M++){let E=d?j(O[M],re[M],he):O[M];N?(C.copy(S.normals[B]).multiplyScalar(E.x),A.copy(S.binormals[B]).multiplyScalar(E.y),D.copy(x[B]).add(C).add(A),be(D.x,D.y,D.z)):be(E.x,E.y,h/u*B)}for(let B=f-1;B>=0;B--){let M=B/f,E=p*Math.cos(M*Math.PI/2),k=m*Math.sin(M*Math.PI/2)+y;for(let L=0,Z=X.length;L<Z;L++){let q=j(X[L],H[L],k);be(q.x,q.y,h+E)}for(let L=0,Z=G.length;L<Z;L++){let q=G[L];$=Q[L];for(let J=0,Me=q.length;J<Me;J++){let Ce=j(q[J],$[J],k);N?be(Ce.x,Ce.y+x[u-1].y,x[u-1].x+E):be(Ce.x,Ce.y,h+E)}}}function K(B,M){let E=B.length;for(;--E>=0;){let k=E,L=E-1;L<0&&(L=B.length-1);for(let Z=0,q=u+2*f;Z<q;Z++){let J=se*Z,Me=se*(Z+1);T(M+k+J,M+L+J,M+L+Me,M+k+Me)}}}function be(B,M,E){c.push(B),c.push(M),c.push(E)}function ye(B,M,E){_(B),_(M),_(E);let k=r.length/3,L=v.generateTopUV(n,r,k-3,k-2,k-1);z(L[0]),z(L[1]),z(L[2])}function T(B,M,E,k){_(B),_(M),_(k),_(M),_(E),_(k);let L=r.length/3,Z=v.generateSideWallUV(n,r,L-6,L-3,L-2,L-1);z(Z[0]),z(Z[1]),z(Z[3]),z(Z[1]),z(Z[2]),z(Z[3])}function _(B){r.push(c[3*B+0]),r.push(c[3*B+1]),r.push(c[3*B+2])}function z(B){s.push(B.x),s.push(B.y)}(function(){let B=r.length/3;if(d){let M=0,E=se*M;for(let k=0;k<te;k++){let L=ue[k];ye(L[2]+E,L[1]+E,L[0]+E)}M=u+2*f,E=se*M;for(let k=0;k<te;k++){let L=ue[k];ye(L[0]+E,L[1]+E,L[2]+E)}}else{for(let M=0;M<te;M++){let E=ue[M];ye(E[2],E[1],E[0])}for(let M=0;M<te;M++){let E=ue[M];ye(E[0]+se*u,E[1]+se*u,E[2]+se*u)}}n.addGroup(B,r.length/3-B,0)})(),(function(){let B=r.length/3,M=0;K(X,M),M+=X.length;for(let E=0,k=G.length;E<k;E++){let L=G[E];K(L,M),M+=L.length}n.addGroup(B,r.length/3-B,1)})()}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new io[r.type]().fromJSON(r)),new i(n,e.options)}},om={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],u=e[3*r+1];return[new Re(s,a),new Re(o,c),new Re(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],u=e[3*n+1],h=e[3*n+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],y=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-u)<Math.abs(a-l)?[new Re(a,1-c),new Re(l,1-h),new Re(d,1-m),new Re(y,1-g)]:[new Re(o,1-c),new Re(u,1-h),new Re(p,1-m),new Re(f,1-g)]}},ao=class i extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},oo=class i extends Et{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=nt(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],u=1/t,h=new R,d=new Re,p=new R,m=new R,y=new R,f=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(m)}for(let v=0;v<=t;v++){let x=n+v*u*r,S=Math.sin(x),A=Math.cos(x);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*S,h.y=e[C].y,h.z=e[C].x*A,a.push(h.x,h.y,h.z),d.x=v/t,d.y=C/(e.length-1),o.push(d.x,d.y);let D=c[3*C+0]*S,N=c[3*C+1],w=c[3*C+0]*A;l.push(D,N,w)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let S=x+v*e.length,A=S,C=S+e.length,D=S+e.length+1,N=S+1;s.push(A,C,N),s.push(D,N,C)}this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},lo=class i extends Ui{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ni=class i extends Et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,d=t/c,p=[],m=[],y=[],f=[];for(let g=0;g<u;g++){let v=g*d-a;for(let x=0;x<l;x++){let S=x*h-s;m.push(S,-v,0),y.push(0,0,1),f.push(x/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let x=v+l*g,S=v+l*(g+1),A=v+1+l*(g+1),C=v+1+l*g;p.push(x,S,C),p.push(S,A,C)}this.setIndex(p),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},co=class i extends Et{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/(r=Math.max(1,r)),p=new R,m=new Re;for(let y=0;y<=r;y++){for(let f=0;f<=n;f++){let g=s+f/n*a;p.x=h*Math.cos(g),p.y=h*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let y=0;y<r;y++){let f=y*(n+1);for(let g=0;g<n;g++){let v=g+f,x=v,S=v+n+1,A=v+n+2,C=v+1;o.push(x,S,C),o.push(S,A,C)}}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},uo=class i extends Et{constructor(e=new ks([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;function l(u){let h=r.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;Fn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];Fn.isClockWise(v)===!0&&(m[f]=v.reverse())}let y=Fn.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,g=y.length;f<g;f++){let v=y[f],x=v[0]+h,S=v[1]+h,A=v[2]+h;n.push(x,S,A),c+=3}}this.setIndex(n),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(s,3)),this.setAttribute("uv",new qe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},ho=class i extends Et{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new R,d=new R,p=[],m=[],y=[],f=[];for(let g=0;g<=n;g++){let v=[],x=g/n,S=0;g===0&&a===0?S=.5/t:g===n&&c===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){let C=A/t;h.x=-e*Math.cos(r+C*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(r+C*s)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),f.push(C+S,1-x),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let x=u[g][v+1],S=u[g][v],A=u[g+1][v],C=u[g+1][v+1];(g!==0||a>0)&&p.push(x,S,C),(g!==n-1||c<Math.PI)&&p.push(S,A,C)}this.setIndex(p),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},po=class i extends Ui{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mo=class i extends Et{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],u=new R,h=new R,d=new R;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let y=m/r*s,f=p/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(y),h.y=(e+t*Math.cos(f))*Math.sin(y),h.z=t*Math.sin(f),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let y=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,v=(r+1)*p+m;a.push(y,f,v),a.push(f,g,v)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},fo=class i extends Et{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],u=[],h=new R,d=new R,p=new R,m=new R,y=new R,f=new R,g=new R;for(let x=0;x<=n;++x){let S=x/n*s*Math.PI*2;v(S,s,a,e,p),v(S+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),y.crossVectors(f,g),g.crossVectors(y,f),y.normalize(),g.normalize();for(let A=0;A<=r;++A){let C=A/r*Math.PI*2,D=-t*Math.cos(C),N=t*Math.sin(C);h.x=p.x+(D*g.x+N*y.x),h.y=p.y+(D*g.y+N*y.y),h.z=p.z+(D*g.z+N*y.z),c.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),l.push(d.x,d.y,d.z),u.push(x/n),u.push(A/r)}}for(let x=1;x<=n;x++)for(let S=1;S<=r;S++){let A=(r+1)*(x-1)+(S-1),C=(r+1)*x+(S-1),D=(r+1)*x+S,N=(r+1)*(x-1)+S;o.push(A,C,N),o.push(C,D,N)}function v(x,S,A,C,D){let N=Math.cos(x),w=Math.sin(x),O=A/S*x,G=Math.cos(O);D.x=C*(2+G)*.5*N,D.y=C*(2+G)*w*.5,D.z=C*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},go=class i extends Et{constructor(e=new Ns(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new Re,u=new R,h=[],d=[],p=[],m=[];function y(f){u=e.getPointAt(f/t,u);let g=a.normals[f],v=a.binormals[f];for(let x=0;x<=r;x++){let S=x/r*Math.PI*2,A=Math.sin(S),C=-Math.cos(S);c.x=C*g.x+A*v.x,c.y=C*g.y+A*v.y,c.z=C*g.z+A*v.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)y(f);y(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let v=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),S=(r+1)*f+g,A=(r+1)*(f-1)+g;m.push(v,x,A),m.push(x,S,A)}})()})(),this.setIndex(m),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vo=class extends Et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],d=h.start;for(let p=d,m=d+h.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),g=o.getX(p+(y+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),B0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let u=3*o+l,h=3*o+(l+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,h),B0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new qe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function B0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var h2=Object.freeze({__proto__:null,BoxGeometry:Ki,CapsuleGeometry:Ya,CircleGeometry:Ja,ConeGeometry:$a,CylinderGeometry:Is,DodecahedronGeometry:Za,EdgesGeometry:Ka,ExtrudeGeometry:so,IcosahedronGeometry:ao,LatheGeometry:oo,OctahedronGeometry:lo,PlaneGeometry:Ni,PolyhedronGeometry:Ui,RingGeometry:co,ShapeGeometry:uo,SphereGeometry:ho,TetrahedronGeometry:po,TorusGeometry:mo,TorusKnotGeometry:fo,TubeGeometry:go,WireframeGeometry:vo});var yo=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends tr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:s=e,o=2*t-n;break;case lc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,c=2*n-t;break;case lc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=.5*(n-t),u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),y=m*m,f=y*m,g=-d*f+2*d*y-d*m,v=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*y+.5*m,S=p*f-p*y;for(let A=0;A!==o;++A)s[A]=g*a[u+A]+v*a[l+A]+x*a[c+A]+S*a[h+A];return s}},Mo=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*h+a[c+d]*u;return s}},So=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&lm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ka,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[h+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ln.prototype.ValueTypeName="",ln.prototype.TimeBufferType=Float32Array,ln.prototype.ValueBufferType=Float32Array,ln.prototype.DefaultInterpolation=Ha;var Ii=class extends ln{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=xs,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};bo.prototype.ValueTypeName="color";var Eo=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Eo.prototype.ValueTypeName="number";var To=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Cn.slerpFlat(s,0,a,l-o,a,l,c);return s}},Gs=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Gs.prototype.ValueTypeName="quaternion",Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends ln{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=xs,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};wo.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){c++,a===!1&&r.onStart!==void 0&&r.onStart(u,o,c),a=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return s?s(u):u},this.setURLModifier=function(u){return s=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hh=new Ao,Co=class{constructor(e){this.manager=e!==void 0?e:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var d2=new Ne,p2=new R,m2=new R;var f2=new Ne,g2=new R,v2=new R;var Ro=class extends Or{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var y2=new Ne,x2=new Ne,_2=new Ne;var Po=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var M2=new R,S2=new Cn,b2=new R,E2=new R,T2=new R;var w2=new R,A2=new Cn,C2=new R,R2=new R;var ou="\\[\\]\\.:\\/",cm=new RegExp("["+ou+"]","g"),sc="[^"+ou+"]",um="[^"+ou.replace("\\.","")+"]",hm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",sc)+/(WCOD+)?/.source.replace("WCOD",um)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc)+"$"),dm=["material","materials","bones","map"],bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=class{constructor(i,e,t){let n=t||bt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray],bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P2=new Float32Array(1);var I2=new Ne;var L2=new Re;var D2=new R,U2=new R,N2=new R,O2=new R,F2=new R,k2=new R,B2=new R;var H2=new R;var z2=new R,G2=new Ne,V2=new Ne;var W2=new R,q2=new st,j2=new st;var X2=new R,Y2=new R,J2=new R;var $2=new R,Z2=new Or;var K2=new Rn;var Q2=new R;function lu(i,e,t,n){let r=(function(s){switch(s){case li:case Mc:return{byteLength:1,components:1};case jr:case Sc:case Xr:return{byteLength:2,components:1};case zo:case Go:return{byteLength:2,components:4};case ir:case Ho:case Vn:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return i*e;case Tc:case Vo:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case In:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mm(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(a,u),i.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=i.HALF_FLOAT;else if(o instanceof Uint16Array)h=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=i.SHORT;else if(o instanceof Uint32Array)h=i.UNSIGNED_INT;else if(o instanceof Int32Array)h=i.INT;else if(o instanceof Int8Array)h=i.BYTE;else if(o instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(i.bindBuffer(o,s),l.length===0)i.bufferSubData(o,0,c);else{l.sort((h,d)=>h.start-d.start);let u=0;for(let h=1;h<l.length;h++){let d=l[u],p=l[h];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++u,l[u]=p)}l.length=u+1;for(let h=0,d=l.length;h<d;h++){let p=l[h];i.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var tt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Ie={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Wn={basic:{uniforms:Xt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Xt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new st(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Xt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Xt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Xt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new st(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Xt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Xt([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Xt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Xt([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Xt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Xt([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Xt([Ie.common,Ie.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Xt([Ie.lights,Ie.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Wn.physical={uniforms:Xt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Yo={r:0,b:0,g:0},ar=new Hn,fm=new Ne;function gm(i,e,t,n,r,s,a){let o=new st(0),c,l,u=s===!0?0:1,h=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function y(f,g){f.getRGB(Yo,su(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),u=g,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(f){u=f,y(o,u)},render:function(f){let g=!1,v=m(f);v===null?y(o,u):v&&v.isColor&&(y(v,1),g=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===js)?(l===void 0&&(l=new jt(new Ki(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:sr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),ar.copy(g.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(ar)),l.material.toneMapped=ot.getTransfer(v.colorSpace)!==mt,h===v&&d===v.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new Ni(2,2),new Zt({name:"BackgroundMaterial",uniforms:sr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ot.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),h===v&&d===v.version&&p===i.toneMapping||(c.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function vm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=l(null),s=r,a=!1;function o(g){return i.bindVertexArray(g)}function c(g){return i.deleteVertexArray(g)}function l(g){let v=[],x=[],S=[];for(let A=0;A<t;A++)v[A]=0,x[A]=0,S[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:S,object:g,attributes:{},index:null}}function u(){let g=s.newAttributes;for(let v=0,x=g.length;v<x;v++)g[v]=0}function h(g){d(g,0)}function d(g,v){let x=s.newAttributes,S=s.enabledAttributes,A=s.attributeDivisors;x[g]=1,S[g]===0&&(i.enableVertexAttribArray(g),S[g]=1),A[g]!==v&&(i.vertexAttribDivisor(g,v),A[g]=v)}function p(){let g=s.newAttributes,v=s.enabledAttributes;for(let x=0,S=v.length;x<S;x++)v[x]!==g[x]&&(i.disableVertexAttribArray(x),v[x]=0)}function m(g,v,x,S,A,C,D){D===!0?i.vertexAttribIPointer(g,v,x,A,C):i.vertexAttribPointer(g,v,x,S,A,C)}function y(){f(),a=!0,s!==r&&(s=r,o(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,v,x,S,A){let C=!1,D=(function(N,w,O){let G=O.wireframe===!0,F=n[N.id];F===void 0&&(F={},n[N.id]=F);let ee=F[w.id];ee===void 0&&(ee={},F[w.id]=ee);let X=ee[G];return X===void 0&&(X=l(i.createVertexArray()),ee[G]=X),X})(S,x,v);s!==D&&(s=D,o(s.object)),C=(function(N,w,O,G){let F=s.attributes,ee=w.attributes,X=0,j=O.getAttributes();for(let se in j)if(j[se].location>=0){let ve=F[se],H=ee[se];if(H===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),ve===void 0||ve.attribute!==H||H&&ve.data!==H.data)return!0;X++}return s.attributesNum!==X||s.index!==G})(g,S,x,A),C&&(function(N,w,O,G){let F={},ee=w.attributes,X=0,j=O.getAttributes();for(let se in j)if(j[se].location>=0){let ve=ee[se];ve===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor));let H={};H.attribute=ve,ve&&ve.data&&(H.data=ve.data),F[se]=H,X++}s.attributes=F,s.attributesNum=X,s.index=G})(g,S,x,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,(function(N,w,O,G){u();let F=G.attributes,ee=O.getAttributes(),X=w.defaultAttributeValues;for(let j in ee){let se=ee[j];if(se.location>=0){let ve=F[j];if(ve===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),ve!==void 0){let H=ve.normalized,Q=ve.itemSize,$=e.get(ve);if($===void 0)continue;let ue=$.buffer,re=$.type,te=$.bytesPerElement,he=re===i.INT||re===i.UNSIGNED_INT||ve.gpuType===Ho;if(ve.isInterleavedBufferAttribute){let K=ve.data,be=K.stride,ye=ve.offset;if(K.isInstancedInterleavedBuffer){for(let T=0;T<se.locationSize;T++)d(se.location+T,K.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let T=0;T<se.locationSize;T++)h(se.location+T);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let T=0;T<se.locationSize;T++)m(se.location+T,Q/se.locationSize,re,H,be*te,(ye+Q/se.locationSize*T)*te,he)}else{if(ve.isInstancedBufferAttribute){for(let K=0;K<se.locationSize;K++)d(se.location+K,ve.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let K=0;K<se.locationSize;K++)h(se.location+K);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let K=0;K<se.locationSize;K++)m(se.location+K,Q/se.locationSize,re,H,Q*te,Q/se.locationSize*K*te,he)}}else if(X!==void 0){let H=X[j];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(se.location,H);break;case 3:i.vertexAttrib3fv(se.location,H);break;case 4:i.vertexAttrib4fv(se.location,H);break;default:i.vertexAttrib1fv(se.location,H)}}}}p()})(g,v,x,S),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:y,resetDefaultState:f,dispose:function(){y();for(let g in n){let v=n[g];for(let x in v){let S=v[x];for(let A in S)c(S[A].object),delete S[A];delete v[x]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let x in v){let S=v[x];for(let A in S)c(S[A].object),delete S[A];delete v[x]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let v in n){let x=n[v];if(x[g.id]===void 0)continue;let S=x[g.id];for(let A in S)c(S[A].object),delete S[A];delete x[g.id]}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function ym(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let u=0;u<s.length;u++)r(s[u],a[u],c[u]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let u=0;for(let h=0;h<o;h++)u+=a[h]*c[h];t.update(u,n,1)}}}function xm(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===In||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==li&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Vn&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:h,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function _m(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Nn,o=new Ze,c={value:null,needsUpdate:!1};function l(u,h,d,p){let m=u!==null?u.length:0,y=null;if(m!==0){if(y=c.value,p!==!0||y===null){let f=d+4*m,g=h.matrixWorldInverse;o.getNormalMatrix(g),(y===null||y.length<f)&&(y=new Float32Array(f));for(let v=0,x=d;v!==m;++v,x+=4)a.copy(u[v]).applyMatrix4(g,o),a.normal.toArray(y,x),y[x+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||r;return r=h,n=u.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=l(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,m=u.clipIntersection,y=u.clipShadows,f=i.get(u);if(!r||p===null||p.length===0||s&&!y)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,v=4*g,x=f.clippingState||null;c.value=x,x=l(p,h,v,d);for(let S=0;S!==v;++S)x[S]=t[S];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Mm(i){let e=new WeakMap;function t(r,s){return s===Fo?r.mapping=qr:s===ko&&(r.mapping=nr),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Fo||s===ko){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new qa(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var zh=[.125,.215,.35,.446,.526,.582],$s=20,cu=new Ro,Gh=new st,uu=null,hu=0,du=0,pu=!1,lr=(1+Math.sqrt(5))/2,Jr=1/lr,Vh=[new R(-lr,Jr,0),new R(lr,Jr,0),new R(-Jr,0,lr),new R(Jr,0,lr),new R(0,lr,-Jr),new R(0,lr,Jr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Sm=new R,Zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Sm}=s;uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,hu,du),this._renderer.xr.enabled=pu,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Xr,format:In,colorSpace:$i,depthBuffer:!1},r=Wh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],u=a,h=a-4+1+zh.length;for(let d=0;d<h;d++){let p=Math.pow(2,u);c.push(p);let m=1/p;d>a-4?m=zh[d-a+4-1]:d===0&&(m=0),l.push(m);let y=1/(p-2),f=-y,g=1+y,v=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,S=6,A=3,C=2,D=1,N=new Float32Array(A*S*x),w=new Float32Array(C*S*x),O=new Float32Array(D*S*x);for(let F=0;F<x;F++){let ee=F%3*2/3-1,X=F>2?0:-1,j=[ee,X,0,ee+2/3,X,0,ee+2/3,X+1,0,ee,X,0,ee+2/3,X+1,0,ee,X+1,0];N.set(j,A*S*F),w.set(v,C*S*F);let se=[F,F,F,F,F,F];O.set(se,D*S*F)}let G=new Et;G.setAttribute("position",new $t(N,A)),G.setAttribute("uv",new $t(w,C)),G.setAttribute("faceIndex",new $t(O,D)),o.push(G),u>4&&u--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array($s),u=new R(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,n,r,s){let a=new qt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,h=l.toneMapping;l.getClearColor(Gh),l.toneMapping=ai,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let d=new Ts({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new jt(new Ki,d),m=!1,y=e.background;y?y.isColor&&(d.color.copy(y),e.background=null,m=!0):(d.color.copy(Gh),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let v=this._cubeSize;Jo(r,g*v,f>2?v:0,v,v),l.setRenderTarget(r),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===qr||e.mapping===nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Jo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,cu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Vh[(r-s-1)%Vh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=new jt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,y=isFinite(s)?1+Math.floor(3*m):$s;y>$s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],g=0;for(let S=0;S<$s;++S){let A=S/m,C=Math.exp(-A*A/2);f.push(C),S===0?g+=C:S<y&&(g+=2*C)}for(let S=0;S<f.length;S++)f[S]=f[S]/g;h.envMap.value=e.texture,h.samples.value=y,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-n;let x=this._sizeLods[r];Jo(t,3*x*(r>v-4?r-v+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(u,cu)}};function Wh(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qh(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function jh(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function bu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bm(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Fo||s===ko,o=s===qr||s===nr;if(a||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new Zo(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let u=r.image;return a&&u&&u.height>0||o&&u&&(function(h){let d=0,p=6;for(let m=0;m<p;m++)h[m]!==void 0&&d++;return d===p})(u)?(t===null&&(t=new Zo(i)),c=a?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",n),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Tm(i,e,t,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let h in l.attributes)e.remove(l.attributes[h]);l.removeEventListener("dispose",a),delete r[l.id];let u=s.get(l);u&&(e.remove(u),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],u=c.index,h=c.attributes.position,d=0;if(u!==null){let y=u.array;d=u.version;for(let f=0,g=y.length;f<g;f+=3){let v=y[f+0],x=y[f+1],S=y[f+2];l.push(v,x,x,S,S,v)}}else{if(h===void 0)return;{let y=h.array;d=h.version;for(let f=0,g=y.length/3-1;f<g;f+=3){let v=f+0,x=f+1,S=f+2;l.push(v,x,x,S,S,v)}}}let p=new(ru(l)?As:ws)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let u in l)e.update(l[u],i.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let u=c.index;u!==null&&l.version<u.version&&o(c)}else o(c);return s.get(c)}}}function wm(i,e,t){let n,r,s;function a(o,c,l){l!==0&&(i.drawElementsInstanced(n,c,r,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,c){i.drawElements(n,c,r,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,o,0,l);let u=0;for(let h=0;h<l;h++)u+=c[h];t.update(u,n,1)},this.renderMultiDrawInstances=function(o,c,l,u){if(l===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],u[d]);else{h.multiDrawElementsInstancedWEBGL(n,c,0,r,o,0,u,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*u[p];t.update(d,n,1)}}}function Am(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Cm(i,e,t){let n=new WeakMap,r=new St;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,h=n.get(a);if(h===void 0||h.count!==u){let N=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let x=a.attributes.position.count*v,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*S*4*u),C=new bs(A,x,S,u);C.type=Vn,C.needsUpdate=!0;let D=4*v;for(let w=0;w<u;w++){let O=y[w],G=f[w],F=g[w],ee=x*S*4*w;for(let X=0;X<O.count;X++){let j=X*D;d===!0&&(r.fromBufferAttribute(O,X),A[ee+j+0]=r.x,A[ee+j+1]=r.y,A[ee+j+2]=r.z,A[ee+j+3]=0),p===!0&&(r.fromBufferAttribute(G,X),A[ee+j+4]=r.x,A[ee+j+5]=r.y,A[ee+j+6]=r.z,A[ee+j+7]=0),m===!0&&(r.fromBufferAttribute(F,X),A[ee+j+8]=r.x,A[ee+j+9]=r.y,A[ee+j+10]=r.z,A[ee+j+11]=F.itemSize===4?r.w:1)}}h={count:u,texture:C,size:new Re(x,S)},n.set(a,h),a.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function Rm(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return l},dispose:function(){r=new WeakMap}}}var hd=new Jt,Xh=new Rs(1,1),dd=new bs,pd=new Va,md=new Cs,Yh=[],Jh=[],$h=new Float32Array(16),Zh=new Float32Array(9),Kh=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Yh[r];if(s===void 0&&(s=new Float32Array(r),Yh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),kt(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),kt(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),kt(t,n)}}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function qm(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=nu,s=Xh):s=hd,t.setTexture2D(e||s,r)}function jm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||pd,r)}function Xm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||md,r)}function Ym(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||dd,r)}function Jm(i,e){i.uniform1fv(this.addr,e)}function $m(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function Zm(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Km(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qm(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ef(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tf(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nf(i,e){i.uniform1iv(this.addr,e)}function rf(i,e){i.uniform2iv(this.addr,e)}function sf(i,e){i.uniform3iv(this.addr,e)}function af(i,e){i.uniform4iv(this.addr,e)}function of(i,e){i.uniform1uiv(this.addr,e)}function lf(i,e){i.uniform2uiv(this.addr,e)}function cf(i,e){i.uniform3uiv(this.addr,e)}function uf(i,e){i.uniform4uiv(this.addr,e)}function hf(i,e,t){let n=this.cache,r=e.length,s=Qo(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||hd,s[a])}function df(i,e,t){let n=this.cache,r=e.length,s=Qo(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||pd,s[a])}function pf(i,e,t){let n=this.cache,r=e.length,s=Qo(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||md,s[a])}function mf(i,e,t){let n=this.cache,r=e.length,s=Qo(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||dd,s[a])}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Pm;case 35664:return Im;case 35665:return Lm;case 35666:return Dm;case 35674:return Um;case 35675:return Nm;case 35676:return Om;case 5124:case 35670:return Fm;case 35667:case 35671:return km;case 35668:case 35672:return Bm;case 35669:case 35673:return Hm;case 5125:return zm;case 36294:return Gm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}})(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Jm;case 35664:return $m;case 35665:return Zm;case 35666:return Km;case 35674:return Qm;case 35675:return ef;case 35676:return tf;case 5124:case 35670:return nf;case 35667:case 35671:return rf;case 35668:case 35672:return sf;case 35669:case 35673:return af;case 5125:return of;case 36294:return lf;case 36295:return cf;case 36296:return uf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return df;case 35680:case 36300:case 36308:case 36293:return pf;case 36289:case 36303:case 36311:case 36292:return mf}})(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Qh(i,e){i.seq.push(e),i.map[e.id]=e}function ff(i,e,t){let n=i.name,r=n.length;for(mu.lastIndex=0;;){let s=mu.exec(n),a=mu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){Qh(t,l===void 0?new fu(o,i,e):new gu(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new vu(o),Qh(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);ff(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gf=0,td=new Ze;function nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),u=[],h=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=h;p<d;p++){let m=p+1;u.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return u.join(`
`)})(i.getShaderSource(e),a)}return r}function vf(i,e){let t=(function(n){ot._getMatrix(td,ot.workingColorSpace,n);let r=`mat3( ${td.elements.map(s=>s.toFixed(4))} )`;switch(ot.getTransfer(n)){case _s:return[r,"LinearTransferOETF"];case mt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yf(i,e){let t;switch(e){case dh:t="Linear";break;case ph:t="Reinhard";break;case mh:t="Cineon";break;case fh:t="ACESFilmic";break;case vh:t="AgX";break;case yh:t="Neutral";break;case gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new R;function xf(){return ot.getLuminanceCoefficients($o),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$o.x.toFixed(4)}, ${$o.y.toFixed(4)}, ${$o.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zs(i){return i!==""}function id(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _f=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(_f,Sf)}var Mf=new Map;function Sf(i,e){let t=tt[e];if(t===void 0){let n=Mf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return yu(t)}var bf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(bf,Ef)}function Ef(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ad(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tf(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(G){let F="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===vc?F="SHADOWMAP_TYPE_PCF":G.shadowMapType===G0?F="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===zn&&(F="SHADOWMAP_TYPE_VSM"),F})(t),l=(function(G){let F="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case qr:case nr:F="ENVMAP_TYPE_CUBE";break;case js:F="ENVMAP_TYPE_CUBE_UV"}return F})(t),u=(function(G){let F="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===nr&&(F="ENVMAP_MODE_REFRACTION"),F})(t),h=(function(G){let F="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case ch:F="ENVMAP_BLENDING_MULTIPLY";break;case uh:F="ENVMAP_BLENDING_MIX";break;case hh:F="ENVMAP_BLENDING_ADD"}return F})(t),d=(function(G){let F=G.envMapCubeUVHeight;if(F===null)return null;let ee=Math.log2(F)-2,X=1/F;return{texelWidth:1/(3*Math.max(Math.pow(2,ee),112)),texelHeight:X,maxMip:ee}})(t),p=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)})(t),m=(function(G){let F=[];for(let ee in G){let X=G[ee];X!==!1&&F.push("#define "+ee+" "+X)}return F.join(`
`)})(s),y=r.createProgram(),f,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Zs).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Zs).join(`
`),g.length>0&&(g+=`
`)):(f=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),g=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?tt.tonemapping_pars_fragment:"",t.toneMapping!==ai?yf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,vf("linearToOutputTexel",t.outputColorSpace),xf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),a=yu(a),a=id(a,t),a=rd(a,t),o=yu(o),o=id(o,t),o=rd(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+f+a,S=v+g+o,A=ed(r,r.VERTEX_SHADER,x),C=ed(r,r.FRAGMENT_SHADER,S);function D(G){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(y)||"",ee=r.getShaderInfoLog(A)||"",X=r.getShaderInfoLog(C)||"",j=F.trim(),se=ee.trim(),ve=X.trim(),H=!0,Q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,A,C);else{let $=nd(r,A,"vertex"),ue=nd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+j+`
`+$+`
`+ue)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):se!==""&&ve!==""||(Q=!1);Q&&(G.diagnostics={runnable:H,programLog:j,vertexShader:{log:se,prefix:f},fragmentShader:{log:ve,prefix:g}})}r.deleteShader(A),r.deleteShader(C),N=new $r(r,y),w=(function(F,ee){let X={},j=F.getProgramParameter(ee,F.ACTIVE_ATTRIBUTES);for(let se=0;se<j;se++){let ve=F.getActiveAttrib(ee,se),H=ve.name,Q=1;ve.type===F.FLOAT_MAT2&&(Q=2),ve.type===F.FLOAT_MAT3&&(Q=3),ve.type===F.FLOAT_MAT4&&(Q=4),X[H]={type:ve.type,location:F.getAttribLocation(ee,H),locationSize:Q}}return X})(r,y)}let N,w;r.attachShader(y,A),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y),this.getUniforms=function(){return N===void 0&&D(this),N},this.getAttributes=function(){return w===void 0&&D(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(y,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gf++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=C,this}var wf=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=wf++,this.code=e,this.usedTimes=0}};function Af(i,e,t,n,r,s,a){let o=new Es,c=new xu,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,x,S){let A=x.fog,C=S.geometry,D=f.isMeshStandardMaterial?x.environment:null,N=(f.isMeshStandardMaterial?t:e).get(f.envMap||D),w=N&&N.mapping===js?N.image.height:null,O=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,F=G!==void 0?G.length:0,ee,X,j,se,ve=0;if(C.morphAttributes.position!==void 0&&(ve=1),C.morphAttributes.normal!==void 0&&(ve=2),C.morphAttributes.color!==void 0&&(ve=3),O){let rt=Wn[O];ee=rt.vertexShader,X=rt.fragmentShader}else ee=f.vertexShader,X=f.fragmentShader,c.update(f),j=c.getVertexShaderID(f),se=c.getFragmentShaderID(f);let H=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),$=S.isInstancedMesh===!0,ue=S.isBatchedMesh===!0,re=!!f.map,te=!!f.matcap,he=!!N,K=!!f.aoMap,be=!!f.lightMap,ye=!!f.bumpMap,T=!!f.normalMap,_=!!f.displacementMap,z=!!f.emissiveMap,B=!!f.metalnessMap,M=!!f.roughnessMap,E=f.anisotropy>0,k=f.clearcoat>0,L=f.dispersion>0,Z=f.iridescence>0,q=f.sheen>0,J=f.transmission>0,Me=E&&!!f.anisotropyMap,Ce=k&&!!f.clearcoatMap,le=k&&!!f.clearcoatNormalMap,Ae=k&&!!f.clearcoatRoughnessMap,U=Z&&!!f.iridescenceMap,Y=Z&&!!f.iridescenceThicknessMap,ae=q&&!!f.sheenColorMap,me=q&&!!f.sheenRoughnessMap,xe=!!f.specularMap,fe=!!f.specularColorMap,ie=!!f.specularIntensityMap,Ee=J&&!!f.transmissionMap,Xe=J&&!!f.thicknessMap,Pe=!!f.gradientMap,Ue=!!f.alphaMap,Oe=f.alphaTest>0,gt=!!f.alphaHash,ht=!!f.extensions,V=ai;f.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(V=i.toneMapping));let Ge={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:ee,fragmentShader:X,defines:f.defines,customVertexShaderID:j,customFragmentShaderID:se,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:ue,batchingColor:ue&&S._colorsTexture!==null,instancing:$,instancingColor:$&&S.instanceColor!==null,instancingMorph:$&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:$i,alphaToCoverage:!!f.alphaToCoverage,map:re,matcap:te,envMap:he,envMapMode:he&&N.mapping,envMapCubeUVHeight:w,aoMap:K,lightMap:be,bumpMap:ye,normalMap:T,displacementMap:d&&_,emissiveMap:z,normalMapObjectSpace:T&&f.normalMapType===Th,normalMapTangentSpace:T&&f.normalMapType===Eh,metalnessMap:B,roughnessMap:M,anisotropy:E,anisotropyMap:Me,clearcoat:k,clearcoatMap:Ce,clearcoatNormalMap:le,clearcoatRoughnessMap:Ae,dispersion:L,iridescence:Z,iridescenceMap:U,iridescenceThicknessMap:Y,sheen:q,sheenColorMap:ae,sheenRoughnessMap:me,specularMap:xe,specularColorMap:fe,specularIntensityMap:ie,transmission:J,transmissionMap:Ee,thicknessMap:Xe,gradientMap:Pe,opaque:f.transparent===!1&&f.blending===Vs&&f.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Oe,alphaHash:gt,combine:f.combine,mapUv:re&&y(f.map.channel),aoMapUv:K&&y(f.aoMap.channel),lightMapUv:be&&y(f.lightMap.channel),bumpMapUv:ye&&y(f.bumpMap.channel),normalMapUv:T&&y(f.normalMap.channel),displacementMapUv:_&&y(f.displacementMap.channel),emissiveMapUv:z&&y(f.emissiveMap.channel),metalnessMapUv:B&&y(f.metalnessMap.channel),roughnessMapUv:M&&y(f.roughnessMap.channel),anisotropyMapUv:Me&&y(f.anisotropyMap.channel),clearcoatMapUv:Ce&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:le&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:me&&y(f.sheenRoughnessMap.channel),specularMapUv:xe&&y(f.specularMap.channel),specularColorMapUv:fe&&y(f.specularColorMap.channel),specularIntensityMapUv:ie&&y(f.specularIntensityMap.channel),transmissionMapUv:Ee&&y(f.transmissionMap.channel),thicknessMapUv:Xe&&y(f.thicknessMap.channel),alphaMapUv:Ue&&y(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(T||E),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!C.attributes.uv&&(re||Ue),fog:!!A,useFog:f.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:S.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ve,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:re&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===mt,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===mt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ht&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&f.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(g,f),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(i.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let x=Wn[g];v=Oh.clone(x.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v;for(let x=0,S=u.length;x<S;x++){let A=u[x];if(A.cacheKey===g){v=A,++v.usedTimes;break}}return v===void 0&&(v=new Tf(i,g,f,s),u.push(v)),v},releaseProgram:function(f){if(--f.usedTimes===0){let g=u.indexOf(f);u[g]=u[u.length-1],u.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:u,dispose:function(){c.dispose()}}}function Cf(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,u,h){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:u,group:h},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=u,d.group=h),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,u,h){let d=s(a,o,c,l,u,h);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,c,l,u,h){let d=s(a,o,c,l,u,h);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Rf),n.length>1&&n.sort(o||od),r.length>1&&r.sort(o||od)}}}function Pf(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new ld,i.set(e,[r])):t>=n.length?(r=new ld,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function If(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new st};break;case"SpotLight":t={position:new R,direction:new R,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}var Lf=0;function Df(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Uf(i){let e=new If,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let r=new R,s=new Ne,a=new Ne;return{setup:function(o){let c=0,l=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let h=0,d=0,p=0,m=0,y=0,f=0,g=0,v=0,x=0,S=0,A=0;o.sort(Df);for(let D=0,N=o.length;D<N;D++){let w=o[D],O=w.color,G=w.intensity,F=w.distance,ee=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)c+=O.r*G,l+=O.g*G,u+=O.b*G;else if(w.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(w.sh.coefficients[X],G);A++}else if(w.isDirectionalLight){let X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let j=w.shadow,se=t.get(w);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,n.directionalShadow[h]=se,n.directionalShadowMap[h]=ee,n.directionalShadowMatrix[h]=w.shadow.matrix,f++}n.directional[h]=X,h++}else if(w.isSpotLight){let X=e.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(O).multiplyScalar(G),X.distance=F,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[p]=X;let j=w.shadow;if(w.map&&(n.spotLightMap[x]=w.map,x++,j.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[p]=j.matrix,w.castShadow){let se=t.get(w);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,n.spotShadow[p]=se,n.spotShadowMap[p]=ee,v++}p++}else if(w.isRectAreaLight){let X=e.get(w);X.color.copy(O).multiplyScalar(G),X.halfWidth.set(.5*w.width,0,0),X.halfHeight.set(0,.5*w.height,0),n.rectArea[m]=X,m++}else if(w.isPointLight){let X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let j=w.shadow,se=t.get(w);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,se.shadowCameraNear=j.camera.near,se.shadowCameraFar=j.camera.far,n.pointShadow[d]=se,n.pointShadowMap[d]=ee,n.pointShadowMatrix[d]=w.shadow.matrix,g++}n.point[d]=X,d++}else if(w.isHemisphereLight){let X=e.get(w);X.skyColor.copy(w.color).multiplyScalar(G),X.groundColor.copy(w.groundColor).multiplyScalar(G),n.hemi[y]=X,y++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=u;let C=n.hash;C.directionalLength===h&&C.pointLength===d&&C.spotLength===p&&C.rectAreaLength===m&&C.hemiLength===y&&C.numDirectionalShadows===f&&C.numPointShadows===g&&C.numSpotShadows===v&&C.numSpotMaps===x&&C.numLightProbes===A||(n.directional.length=h,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=y,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+x-S,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=h,C.pointLength=d,C.spotLength=p,C.rectAreaLength=m,C.hemiLength=y,C.numDirectionalShadows=f,C.numPointShadows=g,C.numSpotShadows=v,C.numSpotMaps=x,C.numLightProbes=A,n.version=Lf++)},setupView:function(o,c){let l=0,u=0,h=0,d=0,p=0,m=c.matrixWorldInverse;for(let y=0,f=o.length;y<f;y++){let g=o[y];if(g.isDirectionalLight){let v=n.directional[l];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),l++}else if(g.isSpotLight){let v=n.spot[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(g.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),u++}else if(g.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:n}}function cd(i){let e=new Uf(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Nf(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new cd(i),e.set(t,[s])):n>=r.length?(s=new cd(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}function Of(i,e,t){let n=new Qi,r=new Re,s=new Re,a=new St,o=new yo({depthPacking:bh}),c=new xo,l={},u=t.maxTextureSize,h={[Gr]:hn,[hn]:Gr,[Gn]:Gn},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let g=this.type;function v(C,D){let N=e.update(y);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new vn(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(D,null,N,d,y,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(D,null,N,p,y,null)}function x(C,D,N,w){let O=null,G=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)O=G;else if(O=N.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let F=O.uuid,ee=D.uuid,X=l[F];X===void 0&&(X={},l[F]=X);let j=X[ee];j===void 0&&(j=O.clone(),X[ee]=j,D.addEventListener("dispose",A)),O=j}return O.visible=D.visible,O.wireframe=D.wireframe,O.side=w===zn?D.shadowSide!==null?D.shadowSide:D.side:D.shadowSide!==null?D.shadowSide:h[D.side],O.alphaMap=D.alphaMap,O.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,O.map=D.map,O.clipShadows=D.clipShadows,O.clippingPlanes=D.clippingPlanes,O.clipIntersection=D.clipIntersection,O.displacementMap=D.displacementMap,O.displacementScale=D.displacementScale,O.displacementBias=D.displacementBias,O.wireframeLinewidth=D.wireframeLinewidth,O.linewidth=D.linewidth,N.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(i.properties.get(O).light=N),O}function S(C,D,N,w,O){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&O===zn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let F=e.update(C),ee=C.material;if(Array.isArray(ee)){let X=F.groups;for(let j=0,se=X.length;j<se;j++){let ve=X[j],H=ee[ve.materialIndex];if(H&&H.visible){let Q=x(C,H,w,O);C.onBeforeShadow(i,C,D,N,F,Q,ve),i.renderBufferDirect(N,null,F,Q,C,ve),C.onAfterShadow(i,C,D,N,F,Q,ve)}}}else if(ee.visible){let X=x(C,ee,w,O);C.onBeforeShadow(i,C,D,N,F,X,null),i.renderBufferDirect(N,null,F,X,C,null),C.onAfterShadow(i,C,D,N,F,X,null)}}let G=C.children;for(let F=0,ee=G.length;F<ee;F++)S(G[F],D,N,w,O)}function A(C){C.target.removeEventListener("dispose",A);for(let D in l){let N=l[D],w=C.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}this.render=function(C,D,N){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),O=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Oi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let ee=g!==zn&&this.type===zn,X=g===zn&&this.type!==zn;for(let j=0,se=C.length;j<se;j++){let ve=C[j],H=ve.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ve,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Q=H.getFrameExtents();if(r.multiply(Q),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||ee===!0||X===!0){let ue=this.type!==zn?{minFilter:kn,magFilter:kn}:{};H.map!==null&&H.map.dispose(),H.map=new vn(r.x,r.y,ue),H.map.texture.name=ve.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let $=H.getViewportCount();for(let ue=0;ue<$;ue++){let re=H.getViewport(ue);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),F.viewport(a),H.updateMatrices(ve,ue),n=H.getFrustum(),S(D,N,H.camera,ve,this.type)}H.isPointLightShadow!==!0&&this.type===zn&&v(H,N),H.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(w,O,G)}}var Ff={[Io]:Lo,[Wr]:No,[Do]:Oo,[qs]:Uo,[Lo]:Io,[No]:Wr,[Oo]:Do,[Uo]:qs};function kf(i,e){let t=new function(){let M=!1,E=new St,k=null,L=new St(0,0,0,0);return{setMask:function(Z){k===Z||M||(i.colorMask(Z,Z,Z,Z),k=Z)},setLocked:function(Z){M=Z},setClear:function(Z,q,J,Me,Ce){Ce===!0&&(Z*=Me,q*=Me,J*=Me),E.set(Z,q,J,Me),L.equals(E)===!1&&(i.clearColor(Z,q,J,Me),L.copy(E))},reset:function(){M=!1,k=null,L.set(-1,0,0,0)}}},n=new function(){let M=!1,E=!1,k=null,L=null,Z=null;return{setReversed:function(q){if(E!==q){let J=e.get("EXT_clip_control");q?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),E=q;let Me=Z;Z=null,this.setClear(Me)}},getReversed:function(){return E},setTest:function(q){q?he(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(q){k===q||M||(i.depthMask(q),k=q)},setFunc:function(q){if(E&&(q=Ff[q]),L!==q){switch(q){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}L=q}},setLocked:function(q){M=q},setClear:function(q){Z!==q&&(E&&(q=1-q),i.clearDepth(q),Z=q)},reset:function(){M=!1,k=null,L=null,Z=null,E=!1}}},r=new function(){let M=!1,E=null,k=null,L=null,Z=null,q=null,J=null,Me=null,Ce=null;return{setTest:function(le){M||(le?he(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(le){E===le||M||(i.stencilMask(le),E=le)},setFunc:function(le,Ae,U){k===le&&L===Ae&&Z===U||(i.stencilFunc(le,Ae,U),k=le,L=Ae,Z=U)},setOp:function(le,Ae,U){q===le&&J===Ae&&Me===U||(i.stencilOp(le,Ae,U),q=le,J=Ae,Me=U)},setLocked:function(le){M=le},setClear:function(le){Ce!==le&&(i.clearStencil(le),Ce=le)},reset:function(){M=!1,E=null,k=null,L=null,Z=null,q=null,J=null,Me=null,Ce=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,u=[],h=null,d=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,S=new st(0,0,0),A=0,C=!1,D=null,N=null,w=null,O=null,G=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,X=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),ee=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ee=X>=2);let se=null,ve={},H=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),$=new St().fromArray(H),ue=new St().fromArray(Q);function re(M,E,k,L){let Z=new Uint8Array(4),q=i.createTexture();i.bindTexture(M,q),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<k;J++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(E,0,i.RGBA,1,1,L,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(E+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return q}let te={};function he(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function K(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}te[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),he(i.DEPTH_TEST),n.setFunc(qs),_(!1),z(gc),he(i.CULL_FACE),T(Oi);let be={[Vr]:i.FUNC_ADD,[W0]:i.FUNC_SUBTRACT,[q0]:i.FUNC_REVERSE_SUBTRACT};be[j0]=i.MIN,be[X0]=i.MAX;let ye={[Y0]:i.ZERO,[J0]:i.ONE,[$0]:i.SRC_COLOR,[K0]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[nh]:i.DST_COLOR,[eh]:i.DST_ALPHA,[Z0]:i.ONE_MINUS_SRC_COLOR,[Q0]:i.ONE_MINUS_SRC_ALPHA,[ih]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[ah]:i.ONE_MINUS_CONSTANT_COLOR,[oh]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function T(M,E,k,L,Z,q,J,Me,Ce,le){if(M!==Oi){if(d===!1&&(he(i.BLEND),d=!0),M===V0)Z=Z||E,q=q||k,J=J||L,E===m&&Z===g||(i.blendEquationSeparate(be[E],be[Z]),m=E,g=Z),k===y&&L===f&&q===v&&J===x||(i.blendFuncSeparate(ye[k],ye[L],ye[q],ye[J]),y=k,f=L,v=q,x=J),Me.equals(S)!==!1&&Ce===A||(i.blendColor(Me.r,Me.g,Me.b,Ce),S.copy(Me),A=Ce),p=M,C=!1;else if(M!==p||le!==C){if(m===Vr&&g===Vr||(i.blendEquation(i.FUNC_ADD),m=Vr,g=Vr),le)switch(M){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}y=null,f=null,v=null,x=null,S.set(0,0,0),A=0,p=M,C=le}}else d===!0&&(K(i.BLEND),d=!1)}function _(M){D!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),D=M)}function z(M){M!==H0?(he(i.CULL_FACE),M!==N&&(M===gc?i.cullFace(i.BACK):M===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),N=M}function B(M,E,k){M?(he(i.POLYGON_OFFSET_FILL),O===E&&G===k||(i.polygonOffset(E,k),O=E,G=k)):K(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:he,disable:K,bindFramebuffer:function(M,E){return c[M]!==E&&(i.bindFramebuffer(M,E),c[M]=E,M===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=E),M===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=E),!0)},drawBuffers:function(M,E){let k=u,L=!1;if(M){k=l.get(E),k===void 0&&(k=[],l.set(E,k));let Z=M.textures;if(k.length!==Z.length||k[0]!==i.COLOR_ATTACHMENT0){for(let q=0,J=Z.length;q<J;q++)k[q]=i.COLOR_ATTACHMENT0+q;k.length=Z.length,L=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,L=!0);L&&i.drawBuffers(k)},useProgram:function(M){return h!==M&&(i.useProgram(M),h=M,!0)},setBlending:T,setMaterial:function(M,E){M.side===Gn?K(i.CULL_FACE):he(i.CULL_FACE);let k=M.side===hn;E&&(k=!k),_(k),M.blending===Vs&&M.transparent===!1?T(Oi):T(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let L=M.stencilWrite;r.setTest(L),L&&(r.setMask(M.stencilWriteMask),r.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),r.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),B(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_,setCullFace:z,setLineWidth:function(M){M!==w&&(ee&&i.lineWidth(M),w=M)},setPolygonOffset:B,setScissorTest:function(M){M?he(i.SCISSOR_TEST):K(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+F-1),se!==M&&(i.activeTexture(M),se=M)},bindTexture:function(M,E,k){k===void 0&&(k=se===null?i.TEXTURE0+F-1:se);let L=ve[k];L===void 0&&(L={type:void 0,texture:void 0},ve[k]=L),L.type===M&&L.texture===E||(se!==k&&(i.activeTexture(k),se=k),i.bindTexture(M,E||te[M]),L.type=M,L.texture=E)},unbindTexture:function(){let M=ve[se];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,E){let k=a.get(E);k===void 0&&(k=new WeakMap,a.set(E,k));let L=k.get(M);L===void 0&&(L=i.getUniformBlockIndex(E,M.name),k.set(M,L))},uniformBlockBinding:function(M,E){let k=a.get(E).get(M);s.get(E)!==k&&(i.uniformBlockBinding(E,k,M.__bindingPointIndex),s.set(E,k))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){$.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),$.copy(M))},viewport:function(M){ue.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),ue.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},se=null,ve={},c={},l=new WeakMap,u=[],h=null,d=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,S=new st(0,0,0),A=0,C=!1,D=null,N=null,w=null,O=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function Bf(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Re,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return p?new OffscreenCanvas(T,_):Ss("canvas")}function y(T,_,z){let B=1,M=ye(T);if((M.width>z||M.height>z)&&(B=z/Math.max(M.width,M.height)),B<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let E=Math.floor(B*M.width),k=Math.floor(B*M.height);h===void 0&&(h=m(E,k));let L=_?m(E,k):h;return L.width=E,L.height=k,L.getContext("2d").drawImage(T,0,0,E,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+E+"x"+k+")."),L}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),T}return T}function f(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,_,z,B,M=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let E=_;if(_===i.RED&&(z===i.FLOAT&&(E=i.R32F),z===i.HALF_FLOAT&&(E=i.R16F),z===i.UNSIGNED_BYTE&&(E=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(E=i.R8UI),z===i.UNSIGNED_SHORT&&(E=i.R16UI),z===i.UNSIGNED_INT&&(E=i.R32UI),z===i.BYTE&&(E=i.R8I),z===i.SHORT&&(E=i.R16I),z===i.INT&&(E=i.R32I)),_===i.RG&&(z===i.FLOAT&&(E=i.RG32F),z===i.HALF_FLOAT&&(E=i.RG16F),z===i.UNSIGNED_BYTE&&(E=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(E=i.RG8UI),z===i.UNSIGNED_SHORT&&(E=i.RG16UI),z===i.UNSIGNED_INT&&(E=i.RG32UI),z===i.BYTE&&(E=i.RG8I),z===i.SHORT&&(E=i.RG16I),z===i.INT&&(E=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(E=i.RGB8UI),z===i.UNSIGNED_SHORT&&(E=i.RGB16UI),z===i.UNSIGNED_INT&&(E=i.RGB32UI),z===i.BYTE&&(E=i.RGB8I),z===i.SHORT&&(E=i.RGB16I),z===i.INT&&(E=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(E=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(E=i.RGBA16UI),z===i.UNSIGNED_INT&&(E=i.RGBA32UI),z===i.BYTE&&(E=i.RGBA8I),z===i.SHORT&&(E=i.RGBA16I),z===i.INT&&(E=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(E=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(E=i.R11F_G11F_B10F)),_===i.RGBA){let k=M?_s:ot.getTransfer(B);z===i.FLOAT&&(E=i.RGBA32F),z===i.HALF_FLOAT&&(E=i.RGBA16F),z===i.UNSIGNED_BYTE&&(E=k===mt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(E=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(E=i.RGB5_A1)}return E!==i.R16F&&E!==i.R32F&&E!==i.RG16F&&E!==i.RG32F&&E!==i.RGBA16F&&E!==i.RGBA32F||e.get("EXT_color_buffer_float"),E}function S(T,_){let z;return T?_===null||_===ir||_===Yr?z=i.DEPTH24_STENCIL8:_===Vn?z=i.DEPTH32F_STENCIL8:_===jr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ir||_===Yr?z=i.DEPTH_COMPONENT24:_===Vn?z=i.DEPTH_COMPONENT32F:_===jr&&(z=i.DEPTH_COMPONENT16),z}function A(T,_){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==Bn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function C(T){let _=T.target;_.removeEventListener("dispose",C),(function(z){let B=n.get(z);if(B.__webglInit===void 0)return;let M=z.source,E=d.get(M);if(E){let k=E[B.__cacheKey];k.usedTimes--,k.usedTimes===0&&N(z),Object.keys(E).length===0&&d.delete(M)}n.remove(z)})(_),_.isVideoTexture&&u.delete(_)}function D(T){let _=T.target;_.removeEventListener("dispose",D),(function(z){let B=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(B.__webglFramebuffer[E]))for(let k=0;k<B.__webglFramebuffer[E].length;k++)i.deleteFramebuffer(B.__webglFramebuffer[E][k]);else i.deleteFramebuffer(B.__webglFramebuffer[E]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[E])}else{if(Array.isArray(B.__webglFramebuffer))for(let E=0;E<B.__webglFramebuffer.length;E++)i.deleteFramebuffer(B.__webglFramebuffer[E]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let E=0;E<B.__webglColorRenderbuffer.length;E++)B.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[E]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let M=z.textures;for(let E=0,k=M.length;E<k;E++){let L=n.get(M[E]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(M[E])}n.remove(z)})(_)}function N(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let z=T.source;delete d.get(z)[_.__cacheKey],a.memory.textures--}let w=0;function O(T,_){let z=n.get(T);if(T.isVideoTexture&&(function(B){let M=a.render.frame;u.get(B)!==M&&(u.set(B,M),B.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let B=T.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void ve(z,T,_);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}let G={[Ir]:i.REPEAT,[Lr]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},F={[kn]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},ee={[wh]:i.NEVER,[Lh]:i.ALWAYS,[Ah]:i.LESS,[nu]:i.LEQUAL,[Ch]:i.EQUAL,[Ih]:i.GEQUAL,[Rh]:i.GREATER,[Ph]:i.NOTEQUAL};function X(T,_){if(_.type!==Vn||e.has("OES_texture_float_linear")!==!1||_.magFilter!==Bn&&_.magFilter!==Bo&&_.magFilter!==Xs&&_.magFilter!==oi&&_.minFilter!==Bn&&_.minFilter!==Bo&&_.minFilter!==Xs&&_.minFilter!==oi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,G[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,G[_.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,G[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,F[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,F[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===kn||_.minFilter!==Xs&&_.minFilter!==oi||_.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function j(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",C));let B=_.source,M=d.get(B);M===void 0&&(M={},d.set(B,M));let E=(function(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()})(_);if(E!==T.__cacheKey){M[E]===void 0&&(M[E]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),M[E].usedTimes++;let k=M[T.__cacheKey];k!==void 0&&(M[T.__cacheKey].usedTimes--,k.usedTimes===0&&N(_)),T.__cacheKey=E,T.__webglTexture=M[E].texture}return z}function se(T,_,z){return Math.floor(Math.floor(T/z)/_)}function ve(T,_,z){let B=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(B=i.TEXTURE_3D);let M=j(T,_),E=_.source;t.bindTexture(B,T.__webglTexture,i.TEXTURE0+z);let k=n.get(E);if(E.version!==k.__version||M===!0){t.activeTexture(i.TEXTURE0+z);let L=ot.getPrimaries(ot.workingColorSpace),Z=_.colorSpace===ci?null:ot.getPrimaries(_.colorSpace),q=_.colorSpace===ci||L===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let J=y(_.image,!1,r.maxTextureSize);J=be(_,J);let Me=s.convert(_.format,_.colorSpace),Ce=s.convert(_.type),le,Ae=x(_.internalFormat,Me,Ce,_.colorSpace,_.isVideoTexture);X(B,_);let U=_.mipmaps,Y=_.isVideoTexture!==!0,ae=k.__version===void 0||M===!0,me=E.dataReady,xe=A(_,J);if(_.isDepthTexture)Ae=S(_.format===Js,_.type),ae&&(Y?t.texStorage2D(i.TEXTURE_2D,1,Ae,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Ae,J.width,J.height,0,Me,Ce,null));else if(_.isDataTexture)if(U.length>0){Y&&ae&&t.texStorage2D(i.TEXTURE_2D,xe,Ae,U[0].width,U[0].height);for(let fe=0,ie=U.length;fe<ie;fe++)le=U[fe],Y?me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,le.width,le.height,Me,Ce,le.data):t.texImage2D(i.TEXTURE_2D,fe,Ae,le.width,le.height,0,Me,Ce,le.data);_.generateMipmaps=!1}else Y?(ae&&t.texStorage2D(i.TEXTURE_2D,xe,Ae,J.width,J.height),me&&(function(fe,ie,Ee,Xe){let Pe=fe.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Ee,Xe,ie.data);else{Pe.sort((V,Ge)=>V.start-Ge.start);let Ue=0;for(let V=1;V<Pe.length;V++){let Ge=Pe[Ue],rt=Pe[V],we=Ge.start+Ge.count,dt=se(rt.start,ie.width,4),It=se(Ge.start,ie.width,4);rt.start<=we+1&&dt===It&&se(rt.start+rt.count-1,ie.width,4)===dt?Ge.count=Math.max(Ge.count,rt.start+rt.count-Ge.start):(++Ue,Pe[Ue]=rt)}Pe.length=Ue+1;let Oe=i.getParameter(i.UNPACK_ROW_LENGTH),gt=i.getParameter(i.UNPACK_SKIP_PIXELS),ht=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,ie.width);for(let V=0,Ge=Pe.length;V<Ge;V++){let rt=Pe[V],we=Math.floor(rt.start/4),dt=Math.ceil(rt.count/4),It=we%ie.width,Lt=Math.floor(we/ie.width),Ln=dt;i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),t.texSubImage2D(i.TEXTURE_2D,0,It,Lt,Ln,1,Ee,Xe,ie.data)}fe.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}})(_,J,Me,Ce)):t.texImage2D(i.TEXTURE_2D,0,Ae,J.width,J.height,0,Me,Ce,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Y&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ae,U[0].width,U[0].height,J.depth);for(let fe=0,ie=U.length;fe<ie;fe++)if(le=U[fe],_.format!==In)if(Me!==null)if(Y){if(me)if(_.layerUpdates.size>0){let Ee=lu(le.width,le.height,_.format,_.type);for(let Xe of _.layerUpdates){let Pe=le.data.subarray(Xe*Ee/le.data.BYTES_PER_ELEMENT,(Xe+1)*Ee/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Xe,le.width,le.height,1,Me,Pe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,le.width,le.height,J.depth,Me,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Ae,le.width,le.height,J.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,le.width,le.height,J.depth,Me,Ce,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Ae,le.width,le.height,J.depth,0,Me,Ce,le.data)}else{Y&&ae&&t.texStorage2D(i.TEXTURE_2D,xe,Ae,U[0].width,U[0].height);for(let fe=0,ie=U.length;fe<ie;fe++)le=U[fe],_.format!==In?Me!==null?Y?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,le.width,le.height,Me,le.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,le.width,le.height,Me,Ce,le.data):t.texImage2D(i.TEXTURE_2D,fe,Ae,le.width,le.height,0,Me,Ce,le.data)}else if(_.isDataArrayTexture)if(Y){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ae,J.width,J.height,J.depth),me)if(_.layerUpdates.size>0){let fe=lu(J.width,J.height,_.format,_.type);for(let ie of _.layerUpdates){let Ee=J.data.subarray(ie*fe/J.data.BYTES_PER_ELEMENT,(ie+1)*fe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,J.width,J.height,1,Me,Ce,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Me,Ce,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,J.width,J.height,J.depth,0,Me,Ce,J.data);else if(_.isData3DTexture)Y?(ae&&t.texStorage3D(i.TEXTURE_3D,xe,Ae,J.width,J.height,J.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Me,Ce,J.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,J.width,J.height,J.depth,0,Me,Ce,J.data);else if(_.isFramebufferTexture){if(ae)if(Y)t.texStorage2D(i.TEXTURE_2D,xe,Ae,J.width,J.height);else{let fe=J.width,ie=J.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ae,fe,ie,0,Me,Ce,null),fe>>=1,ie>>=1}}else if(U.length>0){if(Y&&ae){let fe=ye(U[0]);t.texStorage2D(i.TEXTURE_2D,xe,Ae,fe.width,fe.height)}for(let fe=0,ie=U.length;fe<ie;fe++)le=U[fe],Y?me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Me,Ce,le):t.texImage2D(i.TEXTURE_2D,fe,Ae,Me,Ce,le);_.generateMipmaps=!1}else if(Y){if(ae){let fe=ye(J);t.texStorage2D(i.TEXTURE_2D,xe,Ae,fe.width,fe.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ce,J)}else t.texImage2D(i.TEXTURE_2D,0,Ae,Me,Ce,J);f(_)&&g(B),k.__version=E.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function H(T,_,z,B,M,E){let k=s.convert(z.format,z.colorSpace),L=s.convert(z.type),Z=x(z.internalFormat,k,L,z.colorSpace),q=n.get(_),J=n.get(z);if(J.__renderTarget=_,!q.__hasExternalTextures){let Me=Math.max(1,_.width>>E),Ce=Math.max(1,_.height>>E);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?t.texImage3D(M,E,Z,Me,Ce,_.depth,0,k,L,null):t.texImage2D(M,E,Z,Me,Ce,0,k,L,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),K(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,M,J.__webglTexture,0,he(_)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,M,J.__webglTexture,E),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let B=_.depthTexture,M=B&&B.isDepthTexture?B.type:null,E=S(_.stencilBuffer,M),k=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=he(_);K(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L,E,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,L,E,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,E,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,T)}else{let B=_.textures;for(let M=0;M<B.length;M++){let E=B[M],k=s.convert(E.format,E.colorSpace),L=s.convert(E.type),Z=x(E.internalFormat,k,L,E.colorSpace),q=he(_);z&&K(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,_.width,_.height):K(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!_.depthTexture||!_.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(_.depthTexture);z.__renderTarget=_,z.__webglTexture&&_.depthTexture.image.width===_.width&&_.depthTexture.image.height===_.height||(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),O(_.depthTexture,0);let B=z.__webglTexture,M=he(_);if(_.depthTexture.format===Ys)K(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,B,0);else{if(_.depthTexture.format!==Js)throw new Error("Unknown depthTexture format");K(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,B,0)}}function ue(T){let _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let B=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),B){let M=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,B.removeEventListener("dispose",M)};B.addEventListener("dispose",M),_.__depthDisposeCallback=M}_.__boundDepthTexture=B}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let B=T.texture.mipmaps;B&&B.length>0?$(_.__webglFramebuffer[0],T):$(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[B]),_.__webglDepthbuffer[B]===void 0)_.__webglDepthbuffer[B]=i.createRenderbuffer(),Q(_.__webglDepthbuffer[B],T,!1);else{let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=_.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,E),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,E)}}else{let B=T.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Q(_.__webglDepthbuffer,T,!1);else{let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,E),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,E)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let re=[],te=[];function he(T){return Math.min(r.maxSamples,T.samples)}function K(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function be(T,_){let z=T.colorSpace,B=T.format,M=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==$i&&z!==ci&&(ot.getTransfer(z)===mt?B===In&&M===li||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=function(){let T=w;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),w+=1,T},this.resetTextureUnits=function(){w=0},this.setTexture2D=O,this.setTexture2DArray=function(T,_){let z=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version?ve(z,T,_):t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)},this.setTexture3D=function(T,_){let z=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version?ve(z,T,_):t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)},this.setTextureCube=function(T,_){let z=n.get(T);T.version>0&&z.__version!==T.version?(function(B,M,E){if(M.image.length!==6)return;let k=j(B,M),L=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E);let Z=n.get(L);if(L.version!==Z.__version||k===!0){t.activeTexture(i.TEXTURE0+E);let q=ot.getPrimaries(ot.workingColorSpace),J=M.colorSpace===ci?null:ot.getPrimaries(M.colorSpace),Me=M.colorSpace===ci||q===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let Pe=0;Pe<6;Pe++)Ae[Pe]=Ce||le?le?M.image[Pe].image:M.image[Pe]:y(M.image[Pe],!0,r.maxCubemapSize),Ae[Pe]=be(M,Ae[Pe]);let U=Ae[0],Y=s.convert(M.format,M.colorSpace),ae=s.convert(M.type),me=x(M.internalFormat,Y,ae,M.colorSpace),xe=M.isVideoTexture!==!0,fe=Z.__version===void 0||k===!0,ie=L.dataReady,Ee,Xe=A(M,U);if(X(i.TEXTURE_CUBE_MAP,M),Ce){xe&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,me,U.width,U.height);for(let Pe=0;Pe<6;Pe++){Ee=Ae[Pe].mipmaps;for(let Ue=0;Ue<Ee.length;Ue++){let Oe=Ee[Ue];M.format!==In?Y!==null?xe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue,0,0,Oe.width,Oe.height,Y,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue,me,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue,0,0,Oe.width,Oe.height,Y,ae,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue,me,Oe.width,Oe.height,0,Y,ae,Oe.data)}}}else{if(Ee=M.mipmaps,xe&&fe){Ee.length>0&&Xe++;let Pe=ye(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,me,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(le){xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ae[Pe].width,Ae[Pe].height,Y,ae,Ae[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,me,Ae[Pe].width,Ae[Pe].height,0,Y,ae,Ae[Pe].data);for(let Ue=0;Ue<Ee.length;Ue++){let Oe=Ee[Ue].image[Pe].image;xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue+1,0,0,Oe.width,Oe.height,Y,ae,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue+1,me,Oe.width,Oe.height,0,Y,ae,Oe.data)}}else{xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Y,ae,Ae[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,me,Y,ae,Ae[Pe]);for(let Ue=0;Ue<Ee.length;Ue++){let Oe=Ee[Ue];xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue+1,0,0,Y,ae,Oe.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue+1,me,Y,ae,Oe.image[Pe])}}}f(M)&&g(i.TEXTURE_CUBE_MAP),Z.__version=L.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version})(z,T,_):t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)},this.rebindTextures=function(T,_,z){let B=n.get(T);_!==void 0&&H(B.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ue(T)},this.setupRenderTarget=function(T){let _=T.texture,z=n.get(T),B=n.get(_);T.addEventListener("dispose",D);let M=T.textures,E=T.isWebGLCubeRenderTarget===!0,k=M.length>1;if(k||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=_.version,a.memory.textures++),E){z.__webglFramebuffer=[];for(let L=0;L<6;L++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[L]=[];for(let Z=0;Z<_.mipmaps.length;Z++)z.__webglFramebuffer[L][Z]=i.createFramebuffer()}else z.__webglFramebuffer[L]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let L=0;L<_.mipmaps.length;L++)z.__webglFramebuffer[L]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(k)for(let L=0,Z=M.length;L<Z;L++){let q=n.get(M[L]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&K(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let L=0;L<M.length;L++){let Z=M[L];z.__webglColorRenderbuffer[L]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[L]);let q=s.convert(Z.format,Z.colorSpace),J=s.convert(Z.type),Me=x(Z.internalFormat,q,J,Z.colorSpace,T.isXRRenderTarget===!0),Ce=he(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,z.__webglColorRenderbuffer[L])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(E){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),X(i.TEXTURE_CUBE_MAP,_);for(let L=0;L<6;L++)if(_.mipmaps&&_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)H(z.__webglFramebuffer[L][Z],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Z);else H(z.__webglFramebuffer[L],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(_)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(k){for(let L=0,Z=M.length;L<Z;L++){let q=M[L],J=n.get(q),Me=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Me=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,J.__webglTexture),X(Me,q),H(z.__webglFramebuffer,T,q,i.COLOR_ATTACHMENT0+L,Me,0),f(q)&&g(Me)}t.unbindTexture()}else{let L=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,B.__webglTexture),X(L,_),_.mipmaps&&_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)H(z.__webglFramebuffer[Z],T,_,i.COLOR_ATTACHMENT0,L,Z);else H(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,L,0);f(_)&&g(L),t.unbindTexture()}T.depthBuffer&&ue(T)},this.updateRenderTargetMipmap=function(T){let _=T.textures;for(let z=0,B=_.length;z<B;z++){let M=_[z];if(f(M)){let E=v(T),k=n.get(M).__webglTexture;t.bindTexture(E,k),g(E),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(K(T)===!1){let _=T.textures,z=T.width,B=T.height,M=i.COLOR_BUFFER_BIT,E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(T),L=_.length>1;if(L)for(let q=0;q<_.length;q++)t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let Z=T.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let q=0;q<_.length;q++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),L){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let J=n.get(_[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,z,B,0,0,z,B,M,i.NEAREST),c===!0&&(re.length=0,te.length=0,re.push(i.COLOR_ATTACHMENT0+q),T.depthBuffer&&T.resolveDepthBuffer===!1&&(re.push(E),te.push(E),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),L)for(let q=0;q<_.length;q++){t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let J=n.get(_[q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=H,this.useMultisampledRTT=K}function Hf(i,e){return{convert:function(t,n=ci){let r,s=ot.getTransfer(n);if(t===li)return i.UNSIGNED_BYTE;if(t===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(t===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Mc)return i.BYTE;if(t===Sc)return i.SHORT;if(t===jr)return i.UNSIGNED_SHORT;if(t===Ho)return i.INT;if(t===ir)return i.UNSIGNED_INT;if(t===Vn)return i.FLOAT;if(t===Xr)return i.HALF_FLOAT;if(t===_h)return i.ALPHA;if(t===Mh)return i.RGB;if(t===In)return i.RGBA;if(t===Ys)return i.DEPTH_COMPONENT;if(t===Js)return i.DEPTH_STENCIL;if(t===Tc)return i.RED;if(t===Vo)return i.RED_INTEGER;if(t===Sh)return i.RG;if(t===wc)return i.RG_INTEGER;if(t===Ac)return i.RGBA_INTEGER;if(t===Wo||t===qo||t===jo||t===Xo)if(s===mt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Cc||t===Rc||t===Pc||t===Ic){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Lc||t===Dc||t===Uc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Lc||t===Dc)return s===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Uc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Nc||t===Oc||t===Fc||t===kc||t===Bc||t===Hc||t===zc||t===Gc||t===Vc||t===Wc||t===qc||t===jc||t===Xc||t===Yc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Nc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Oc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Fc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===kc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Bc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Hc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===zc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Gc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Vc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Wc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===qc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===jc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Xc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Yc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Jc||t===$c||t===Zc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Jc)return s===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Kc||t===Qc||t===eu||t===tu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Yr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ps(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends si{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",f=new Mu,g={},v=t.getContextAttributes(),x=null,S=null,A=[],C=[],D=new Re,N=null,w=new qt;w.viewport=new St;let O=new qt;O.viewport=new St;let G=[w,O],F=new Po,ee=null,X=null;function j(te){let he=C.indexOf(te.inputSource);if(he===-1)return;let K=A[he];K!==void 0&&(K.update(te.inputSource,te.frame,l||a),K.dispatchEvent({type:te.type,data:te.inputSource}))}function se(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",se),r.removeEventListener("inputsourceschange",ve);for(let te=0;te<A.length;te++){let he=C[te];he!==null&&(C[te]=null,A[te].disconnect(he))}ee=null,X=null,f.reset();for(let te in g)delete g[te];e.setRenderTarget(x),p=null,d=null,h=null,r=null,S=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}function ve(te){for(let he=0;he<te.removed.length;he++){let K=te.removed[he],be=C.indexOf(K);be>=0&&(C[be]=null,A[be].disconnect(K))}for(let he=0;he<te.added.length;he++){let K=te.added[he],be=C.indexOf(K);if(be===-1){for(let T=0;T<A.length;T++){if(T>=C.length){C.push(K),be=T;break}if(C[T]===null){C[T]=K,be=T;break}}if(be===-1)break}let ye=A[be];ye&&ye.connect(K)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let he=A[te];return he===void 0&&(he=new Fr,A[te]=he),he.getTargetRaySpace()},this.getControllerGrip=function(te){let he=A[te];return he===void 0&&(he=new Fr,A[te]=he),he.getGripSpace()},this.getHand=function(te){let he=A[te];return he===void 0&&(he=new Fr,A[te]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(te){s=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",se),r.addEventListener("inputsourceschange",ve),v.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,K=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?Js:Ys,K=v.stencil?Yr:ir);let ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new vn(d.textureWidth,d.textureHeight,{format:In,type:li,depthTexture:new Rs(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new vn(p.framebufferWidth,p.framebufferHeight,{format:In,type:li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let H=new R,Q=new R;function $(te,he){he===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(he.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let he=te.near,K=te.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(K=f.depthFar)),F.near=O.near=w.near=he,F.far=O.far=w.far=K,ee===F.near&&X===F.far||(r.updateRenderState({depthNear:F.near,depthFar:F.far}),ee=F.near,X=F.far),F.layers.mask=6|te.layers.mask,w.layers.mask=3&F.layers.mask,O.layers.mask=5&F.layers.mask;let be=te.parent,ye=F.cameras;$(F,be);for(let T=0;T<ye.length;T++)$(ye[T],be);ye.length===2?(function(T,_,z){H.setFromMatrixPosition(_.matrixWorld),Q.setFromMatrixPosition(z.matrixWorld);let B=H.distanceTo(Q),M=_.projectionMatrix.elements,E=z.projectionMatrix.elements,k=M[14]/(M[10]-1),L=M[14]/(M[10]+1),Z=(M[9]+1)/M[5],q=(M[9]-1)/M[5],J=(M[8]-1)/M[0],Me=(E[8]+1)/E[0],Ce=k*J,le=k*Me,Ae=B/(-J+Me),U=Ae*-J;if(_.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(U),T.translateZ(Ae),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),M[10]===-1)T.projectionMatrix.copy(_.projectionMatrix),T.projectionMatrixInverse.copy(_.projectionMatrixInverse);else{let Y=k+Ae,ae=L+Ae,me=Ce-U,xe=le+(B-U),fe=Z*L/ae*Y,ie=q*L/ae*Y;T.projectionMatrix.makePerspective(me,xe,fe,ie,Y,ae),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(F,w,O):F.projectionMatrix.copy(w.projectionMatrix),(function(T,_,z){z===null?T.matrix.copy(_.matrixWorld):(T.matrix.copy(z.matrixWorld),T.matrix.invert(),T.matrix.multiply(_.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(_.projectionMatrix),T.projectionMatrixInverse.copy(_.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Dr*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(te,F,be)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(te){c=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(te){return g[te]};let ue=null,re=new ud;re.setAnimationLoop(function(te,he){if(u=he.getViewerPose(l||a),m=he,u!==null){let K=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let be=!1;K.length!==F.cameras.length&&(F.cameras.length=0,be=!0);for(let T=0;T<K.length;T++){let _=K[T],z=null;if(p!==null)z=p.getViewport(_);else{let M=h.getViewSubImage(d,_);z=M.viewport,T===0&&(e.setRenderTargetTextures(S,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(S))}let B=G[T];B===void 0&&(B=new qt,B.layers.enable(T),B.viewport=new St,G[T]=B),B.matrix.fromArray(_.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(_.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(z.x,z.y,z.width,z.height),T===0&&(F.matrix.copy(B.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),be===!0&&F.cameras.push(B)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let T=h.getDepthInformation(K[0]);T&&T.isValid&&T.texture&&f.init(T,r.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let T=0;T<K.length;T++){let _=K[T].camera;if(_){let z=g[_];z||(z=new Ps,g[_]=z);let B=h.getCameraImage(_);z.sourceTexture=B}}}}for(let K=0;K<A.length;K++){let be=C[K],ye=A[K];be!==null&&ye!==void 0&&ye.update(be,he,l||a)}ue&&ue(te,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}),this.setAnimationLoop=function(te){ue=te},this.dispose=function(){}}},or=new Hn,zf=new Ne;function Gf(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===hn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===hn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(r.envMap.value=o,or.copy(c),or.x*=-1,or.y*=-1,or.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),r.envMapRotation.value.setFromMatrix4(zf.makeRotationFromEuler(or)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,su(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(l,u){u.gradientMap&&(l.gradientMap.value=u.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(l,u){l.specular.value.copy(u.specular),l.shininess.value=Math.max(u.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(l,u){l.metalness.value=u.metalness,u.metalnessMap&&(l.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,l.metalnessMapTransform)),l.roughness.value=u.roughness,u.roughnessMap&&(l.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,l.roughnessMapTransform)),u.envMap&&(l.envMapIntensity.value=u.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(l,u,h){l.ior.value=u.ior,u.sheen>0&&(l.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),l.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(l.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,l.sheenColorMapTransform)),u.sheenRoughnessMap&&(l.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,l.sheenRoughnessMapTransform))),u.clearcoat>0&&(l.clearcoat.value=u.clearcoat,l.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(l.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,l.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(l.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===hn&&l.clearcoatNormalScale.value.negate())),u.dispersion>0&&(l.dispersion.value=u.dispersion),u.iridescence>0&&(l.iridescence.value=u.iridescence,l.iridescenceIOR.value=u.iridescenceIOR,l.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(l.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,l.iridescenceMapTransform)),u.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),u.transmission>0&&(l.transmission.value=u.transmission,l.transmissionSamplerMap.value=h.texture,l.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(l.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,l.transmissionMapTransform)),l.thickness.value=u.thickness,u.thicknessMap&&(l.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=u.attenuationDistance,l.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(l.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(l.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=u.specularIntensity,l.specularColor.value.copy(u.specularColor),u.specularColorMap&&(l.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,l.specularColorMapTransform)),u.specularIntensityMap&&(l.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,l.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),(function(l,u){u.matcap&&(l.matcap.value=u.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(l,u){let h=e.get(u).light;l.referencePosition.value.setFromMatrixPosition(h.matrixWorld),l.nearDistance.value=h.shadow.camera.near,l.farDistance.value=h.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,u.map&&(l.map.value=u.map,t(u.map,l.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(l,u){l.dashSize.value=u.dashSize,l.totalSize.value=u.dashSize+u.gapSize,l.scale.value=u.scale})(r,s)):s.isPointsMaterial?(function(l,u,h,d){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.size.value=u.size*h,l.scale.value=.5*d,u.map&&(l.map.value=u.map,t(u.map,l.uvTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,t(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.rotation.value=u.rotation,u.map&&(l.map.value=u.map,t(u.map,l.mapTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,t(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Vf(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(h,d,p,m){let y=h.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let g=m[f];if(typeof y=="number"||typeof y=="boolean"){if(g!==y)return m[f]=y,!0}else if(g.equals(y)===!1)return g.copy(y),!0}return!1}function l(h){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),d}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(h,d){let p=d.program;n.uniformBlockBinding(h,p)},update:function(h,d){let p=r[h.id];p===void 0&&((function(f){let g=f.uniforms,v=0,x=16;for(let A=0,C=g.length;A<C;A++){let D=Array.isArray(g[A])?g[A]:[g[A]];for(let N=0,w=D.length;N<w;N++){let O=D[N],G=Array.isArray(O.value)?O.value:[O.value];for(let F=0,ee=G.length;F<ee;F++){let X=l(G[F]),j=v%x,se=j%X.boundary,ve=j+se;v+=se,ve!==0&&x-ve<X.storage&&(v+=x-ve),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=X.storage}}}let S=v%x;S>0&&(v+=x-S),f.__size=v,f.__cache={}})(h),p=(function(f){let g=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=i.createBuffer(),x=f.__size,S=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v})(h),r[h.id]=p,h.addEventListener("dispose",u));let m=d.program;n.updateUBOMapping(h,m);let y=e.render.frame;s[h.id]!==y&&((function(f){let g=r[f.id],v=f.uniforms,x=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let S=0,A=v.length;S<A;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let D=0,N=C.length;D<N;D++){let w=C[D];if(c(w,S,D,x)===!0){let O=w.__offset,G=Array.isArray(w.value)?w.value:[w.value],F=0;for(let ee=0;ee<G.length;ee++){let X=G[ee],j=l(X);typeof X=="number"||typeof X=="boolean"?(w.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+F,w.__data)):X.isMatrix3?(w.__data[0]=X.elements[0],w.__data[1]=X.elements[1],w.__data[2]=X.elements[2],w.__data[3]=0,w.__data[4]=X.elements[3],w.__data[5]=X.elements[4],w.__data[6]=X.elements[5],w.__data[7]=0,w.__data[8]=X.elements[6],w.__data[9]=X.elements[7],w.__data[10]=X.elements[8],w.__data[11]=0):(X.toArray(w.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),s[h.id]=y)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);a=[],r={},s={}}}}var Ko=class{constructor(e={}){let{canvas:t=Dh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),y=new Int32Array(4),f=null,g=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=on;let C=0,D=0,N=null,w=-1,O=null,G=new St,F=new St,ee=null,X=new st(0),j=0,se=t.width,ve=t.height,H=1,Q=null,$=null,ue=new St(0,0,se,ve),re=new St(0,0,se,ve),te=!1,he=new Qi,K=!1,be=!1,ye=new Ne,T=new R,_=new St,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function M(){return N===null?H:1}let E,k,L,Z,q,J,Me,Ce,le,Ae,U,Y,ae,me,xe,fe,ie,Ee,Xe,Pe,Ue,Oe,gt,ht,V=n;function Ge(I,ne){return t.getContext(I,ne)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",Lt,!1),V===null){let ne="webgl2";if(V=Ge(ne,I),V===null)throw Ge(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function rt(){E=new Em(V),E.init(),Oe=new Hf(V,E),k=new xm(V,E,e,Oe),L=new kf(V,E),k.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),Z=new Am(V),q=new Cf,J=new Bf(V,E,L,q,k,Oe,Z),Me=new Mm(S),Ce=new bm(S),le=new mm(V),gt=new vm(V,le),Ae=new Tm(V,le,Z,gt),U=new Rm(V,Ae,le,Z),Xe=new Cm(V,k,J),fe=new _m(q),Y=new Af(S,Me,Ce,E,k,gt,fe),ae=new Gf(S,q),me=new Pf,xe=new Nf(E),Ee=new gm(S,Me,Ce,L,U,p,c),ie=new Of(S,U,k),ht=new Vf(V,Z,k,L),Pe=new ym(V,E,Z),Ue=new wm(V,E,Z),Z.programs=Y.programs,S.capabilities=k,S.extensions=E,S.properties=q,S.renderLists=me,S.shadowMap=ie,S.state=L,S.info=Z}rt();let we=new Su(S,V);function dt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=Z.autoReset,ne=ie.enabled,de=ie.autoUpdate,ge=ie.needsUpdate,oe=ie.type;rt(),Z.autoReset=I,ie.enabled=ne,ie.autoUpdate=de,ie.needsUpdate=ge,ie.type=oe}function Lt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ln(I){let ne=I.target;ne.removeEventListener("dispose",Ln),(function(de){(function(ge){let oe=q.get(ge).programs;oe!==void 0&&(oe.forEach(function(Te){Y.releaseProgram(Te)}),ge.isShaderMaterial&&Y.releaseShaderCache(ge))})(de),q.remove(de)})(ne)}function yn(I,ne,de){I.transparent===!0&&I.side===Gn&&I.forceSinglePass===!1?(I.side=hn,I.needsUpdate=!0,_n(I,ne,de),I.side=Gr,I.needsUpdate=!0,_n(I,ne,de),I.side=Gn):_n(I,ne,de)}this.xr=we,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=E.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=E.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(I){I!==void 0&&(H=I,this.setSize(se,ve,!1))},this.getSize=function(I){return I.set(se,ve)},this.setSize=function(I,ne,de=!0){we.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(se=I,ve=ne,t.width=Math.floor(I*H),t.height=Math.floor(ne*H),de===!0&&(t.style.width=I+"px",t.style.height=ne+"px"),this.setViewport(0,0,I,ne))},this.getDrawingBufferSize=function(I){return I.set(se*H,ve*H).floor()},this.setDrawingBufferSize=function(I,ne,de){se=I,ve=ne,H=de,t.width=Math.floor(I*de),t.height=Math.floor(ne*de),this.setViewport(0,0,I,ne)},this.getCurrentViewport=function(I){return I.copy(G)},this.getViewport=function(I){return I.copy(ue)},this.setViewport=function(I,ne,de,ge){I.isVector4?ue.set(I.x,I.y,I.z,I.w):ue.set(I,ne,de,ge),L.viewport(G.copy(ue).multiplyScalar(H).round())},this.getScissor=function(I){return I.copy(re)},this.setScissor=function(I,ne,de,ge){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,ne,de,ge),L.scissor(F.copy(re).multiplyScalar(H).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){L.setScissorTest(te=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){$=I},this.getClearColor=function(I){return I.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(I=!0,ne=!0,de=!0){let ge=0;if(I){let oe=!1;if(N!==null){let Te=N.texture.format;oe=Te===Ac||Te===wc||Te===Vo}if(oe){let Te=N.texture.type,Le=Te===li||Te===ir||Te===jr||Te===Yr||Te===zo||Te===Go,De=Ee.getClearColor(),Fe=Ee.getClearAlpha(),ze=De.r,je=De.g,Ve=De.b;Le?(m[0]=ze,m[1]=je,m[2]=Ve,m[3]=Fe,V.clearBufferuiv(V.COLOR,0,m)):(y[0]=ze,y[1]=je,y[2]=Ve,y[3]=Fe,V.clearBufferiv(V.COLOR,0,y))}else ge|=V.COLOR_BUFFER_BIT}ne&&(ge|=V.DEPTH_BUFFER_BIT),de&&(ge|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Lt,!1),Ee.dispose(),me.dispose(),xe.dispose(),q.dispose(),Me.dispose(),Ce.dispose(),U.dispose(),gt.dispose(),ht.dispose(),Y.dispose(),we.dispose(),we.removeEventListener("sessionstart",et),we.removeEventListener("sessionend",vt),lt.stop()},this.renderBufferDirect=function(I,ne,de,ge,oe,Te){ne===null&&(ne=z);let Le=oe.isMesh&&oe.matrixWorld.determinant()<0,De=(function(it,Mt,Dt,Ye,Je){Mt.isScene!==!0&&(Mt=z),J.resetTextureUnits();let nn=Mt.fog,fr=Ye.isMeshStandardMaterial?Mt.environment:null,Ot=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:$i,Sn=(Ye.isMeshStandardMaterial?Ce:Me).get(Ye.envMap||fr),ct=Ye.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,Ei=!!Dt.attributes.tangent&&(!!Ye.normalMap||Ye.anisotropy>0),mn=!!Dt.morphAttributes.position,gr=!!Dt.morphAttributes.normal,b=!!Dt.morphAttributes.color,P=ai;Ye.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(P=S.toneMapping));let W=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,_e=W!==void 0?W.length:0,pe=q.get(Ye),We=g.state.lights;if(K===!0&&(be===!0||it!==O)){let fn=it===O&&Ye.id===w;fe.setState(Ye,it,fn)}let Ke=!1;Ye.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==We.state.version||pe.outputColorSpace!==Ot||Je.isBatchedMesh&&pe.batching===!1?Ke=!0:Je.isBatchedMesh||pe.batching!==!0?Je.isBatchedMesh&&pe.batchingColor===!0&&Je.colorTexture===null||Je.isBatchedMesh&&pe.batchingColor===!1&&Je.colorTexture!==null||Je.isInstancedMesh&&pe.instancing===!1?Ke=!0:Je.isInstancedMesh||pe.instancing!==!0?Je.isSkinnedMesh&&pe.skinning===!1?Ke=!0:Je.isSkinnedMesh||pe.skinning!==!0?Je.isInstancedMesh&&pe.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&pe.instancingColor===!1&&Je.instanceColor!==null||Je.isInstancedMesh&&pe.instancingMorph===!0&&Je.morphTexture===null||Je.isInstancedMesh&&pe.instancingMorph===!1&&Je.morphTexture!==null||pe.envMap!==Sn||Ye.fog===!0&&pe.fog!==nn?Ke=!0:pe.numClippingPlanes===void 0||pe.numClippingPlanes===fe.numPlanes&&pe.numIntersection===fe.numIntersection?(pe.vertexAlphas!==ct||pe.vertexTangents!==Ei||pe.morphTargets!==mn||pe.morphNormals!==gr||pe.morphColors!==b||pe.toneMapping!==P||pe.morphTargetsCount!==_e)&&(Ke=!0):Ke=!0:Ke=!0:Ke=!0:Ke=!0:(Ke=!0,pe.__version=Ye.version);let ut=pe.currentProgram;Ke===!0&&(ut=_n(Ye,Mt,Je));let ke=!1,$e=!1,At=!1,xt=ut.getUniforms(),rn=pe.uniforms;if(L.useProgram(ut.program)&&(ke=!0,$e=!0,At=!0),Ye.id!==w&&(w=Ye.id,$e=!0),ke||O!==it){L.buffers.depth.getReversed()&&it.reversedDepth!==!0&&(it._reversedDepth=!0,it.updateProjectionMatrix()),xt.setValue(V,"projectionMatrix",it.projectionMatrix),xt.setValue(V,"viewMatrix",it.matrixWorldInverse);let fn=xt.map.cameraPosition;fn!==void 0&&fn.setValue(V,T.setFromMatrixPosition(it.matrixWorld)),k.logarithmicDepthBuffer&&xt.setValue(V,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(Ye.isMeshPhongMaterial||Ye.isMeshToonMaterial||Ye.isMeshLambertMaterial||Ye.isMeshBasicMaterial||Ye.isMeshStandardMaterial||Ye.isShaderMaterial)&&xt.setValue(V,"isOrthographic",it.isOrthographicCamera===!0),O!==it&&(O=it,$e=!0,At=!0)}if(Je.isSkinnedMesh){xt.setOptional(V,Je,"bindMatrix"),xt.setOptional(V,Je,"bindMatrixInverse");let fn=Je.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),xt.setValue(V,"boneTexture",fn.boneTexture,J))}Je.isBatchedMesh&&(xt.setOptional(V,Je,"batchingTexture"),xt.setValue(V,"batchingTexture",Je._matricesTexture,J),xt.setOptional(V,Je,"batchingIdTexture"),xt.setValue(V,"batchingIdTexture",Je._indirectTexture,J),xt.setOptional(V,Je,"batchingColorTexture"),Je._colorsTexture!==null&&xt.setValue(V,"batchingColorTexture",Je._colorsTexture,J));let bn=Dt.morphAttributes;bn.position===void 0&&bn.normal===void 0&&bn.color===void 0||Xe.update(Je,Dt,ut),($e||pe.receiveShadow!==Je.receiveShadow)&&(pe.receiveShadow=Je.receiveShadow,xt.setValue(V,"receiveShadow",Je.receiveShadow)),Ye.isMeshGouraudMaterial&&Ye.envMap!==null&&(rn.envMap.value=Sn,rn.flipEnvMap.value=Sn.isCubeTexture&&Sn.isRenderTargetTexture===!1?-1:1),Ye.isMeshStandardMaterial&&Ye.envMap===null&&Mt.environment!==null&&(rn.envMapIntensity.value=Mt.environmentIntensity),$e&&(xt.setValue(V,"toneMappingExposure",S.toneMappingExposure),pe.needsLights&&(En=At,(Qt=rn).ambientLightColor.needsUpdate=En,Qt.lightProbe.needsUpdate=En,Qt.directionalLights.needsUpdate=En,Qt.directionalLightShadows.needsUpdate=En,Qt.pointLights.needsUpdate=En,Qt.pointLightShadows.needsUpdate=En,Qt.spotLights.needsUpdate=En,Qt.spotLightShadows.needsUpdate=En,Qt.rectAreaLights.needsUpdate=En,Qt.hemisphereLights.needsUpdate=En),nn&&Ye.fog===!0&&ae.refreshFogUniforms(rn,nn),ae.refreshMaterialUniforms(rn,Ye,H,ve,g.state.transmissionRenderTarget[it.id]),$r.upload(V,cs(pe),rn,J));var Qt,En;if(Ye.isShaderMaterial&&Ye.uniformsNeedUpdate===!0&&($r.upload(V,cs(pe),rn,J),Ye.uniformsNeedUpdate=!1),Ye.isSpriteMaterial&&xt.setValue(V,"center",Je.center),xt.setValue(V,"modelViewMatrix",Je.modelViewMatrix),xt.setValue(V,"normalMatrix",Je.normalMatrix),xt.setValue(V,"modelMatrix",Je.matrixWorld),Ye.isShaderMaterial||Ye.isRawShaderMaterial){let fn=Ye.uniformsGroups;for(let Dl=0,Lp=fn.length;Dl<Lp;Dl++){let p0=fn[Dl];ht.update(p0,ut),ht.bind(p0,ut)}}return ut})(I,ne,de,ge,oe);L.setMaterial(ge,Le);let Fe=de.index,ze=1;if(ge.wireframe===!0){if(Fe=Ae.getWireframeAttribute(de),Fe===void 0)return;ze=2}let je=de.drawRange,Ve=de.attributes.position,Qe=je.start*ze,yt=(je.start+je.count)*ze;Te!==null&&(Qe=Math.max(Qe,Te.start*ze),yt=Math.min(yt,(Te.start+Te.count)*ze)),Fe!==null?(Qe=Math.max(Qe,0),yt=Math.min(yt,Fe.count)):Ve!=null&&(Qe=Math.max(Qe,0),yt=Math.min(yt,Ve.count));let _t=yt-Qe;if(_t<0||_t===1/0)return;let wt;gt.setup(oe,ge,De,de,Fe);let pt=Pe;if(Fe!==null&&(wt=le.get(Fe),pt=Ue,pt.setIndex(wt)),oe.isMesh)ge.wireframe===!0?(L.setLineWidth(ge.wireframeLinewidth*M()),pt.setMode(V.LINES)):pt.setMode(V.TRIANGLES);else if(oe.isLine){let it=ge.linewidth;it===void 0&&(it=1),L.setLineWidth(it*M()),oe.isLineSegments?pt.setMode(V.LINES):oe.isLineLoop?pt.setMode(V.LINE_LOOP):pt.setMode(V.LINE_STRIP)}else oe.isPoints?pt.setMode(V.POINTS):oe.isSprite&&pt.setMode(V.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(E.get("WEBGL_multi_draw"))pt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let it=oe._multiDrawStarts,Mt=oe._multiDrawCounts,Dt=oe._multiDrawCount,Ye=Fe?le.get(Fe).bytesPerElement:1,Je=q.get(ge).currentProgram.getUniforms();for(let nn=0;nn<Dt;nn++)Je.setValue(V,"_gl_DrawID",nn),pt.render(it[nn]/Ye,Mt[nn])}else if(oe.isInstancedMesh)pt.renderInstances(Qe,_t,oe.count);else if(de.isInstancedBufferGeometry){let it=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Mt=Math.min(de.instanceCount,it);pt.renderInstances(Qe,_t,Mt)}else pt.render(Qe,_t)},this.compile=function(I,ne,de=null){de===null&&(de=I),g=xe.get(de),g.init(ne),x.push(g),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ne.layers)&&(g.pushLight(oe),oe.castShadow&&g.pushShadow(oe))}),I!==de&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ne.layers)&&(g.pushLight(oe),oe.castShadow&&g.pushShadow(oe))}),g.setupLights();let ge=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Te=oe.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let De=Te[Le];yn(De,de,oe),ge.add(De)}else yn(Te,de,oe),ge.add(Te)}),g=x.pop(),ge},this.compileAsync=function(I,ne,de=null){let ge=this.compile(I,ne,de);return new Promise(oe=>{function Te(){ge.forEach(function(Le){q.get(Le).currentProgram.isReady()&&ge.delete(Le)}),ge.size!==0?setTimeout(Te,10):oe(I)}E.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let xn=null;function et(){lt.stop()}function vt(){lt.start()}let lt=new ud;function Ct(I,ne,de,ge){if(I.visible===!1)return;if(I.layers.test(ne.layers)){if(I.isGroup)de=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ne);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||he.intersectsSprite(I)){ge&&_.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ye);let Te=U.update(I),Le=I.material;Le.visible&&f.push(I,Te,Le,de,_.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||he.intersectsObject(I))){let Te=U.update(I),Le=I.material;if(ge&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),_.copy(I.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),_.copy(Te.boundingSphere.center)),_.applyMatrix4(I.matrixWorld).applyMatrix4(ye)),Array.isArray(Le)){let De=Te.groups;for(let Fe=0,ze=De.length;Fe<ze;Fe++){let je=De[Fe],Ve=Le[je.materialIndex];Ve&&Ve.visible&&f.push(I,Te,Ve,de,_.z,je)}}else Le.visible&&f.push(I,Te,Le,de,_.z,null)}}let oe=I.children;for(let Te=0,Le=oe.length;Te<Le;Te++)Ct(oe[Te],ne,de,ge)}function Tt(I,ne,de,ge){let oe=I.opaque,Te=I.transmissive,Le=I.transparent;g.setupLightsView(de),K===!0&&fe.setGlobalState(S.clippingPlanes,de),ge&&L.viewport(G.copy(ge)),oe.length>0&&zt(oe,ne,de),Te.length>0&&zt(Te,ne,de),Le.length>0&&zt(Le,ne,de),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function pn(I,ne,de,ge){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ge.id]===void 0&&(g.state.transmissionRenderTarget[ge.id]=new vn(1,1,{generateMipmaps:!0,type:E.has("EXT_color_buffer_half_float")||E.has("EXT_color_buffer_float")?Xr:li,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let oe=g.state.transmissionRenderTarget[ge.id],Te=ge.viewport||G;oe.setSize(Te.z*S.transmissionResolutionScale,Te.w*S.transmissionResolutionScale);let Le=S.getRenderTarget(),De=S.getActiveCubeFace(),Fe=S.getActiveMipmapLevel();S.setRenderTarget(oe),S.getClearColor(X),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),B&&Ee.render(de);let ze=S.toneMapping;S.toneMapping=ai;let je=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),g.setupLightsView(ge),K===!0&&fe.setGlobalState(S.clippingPlanes,ge),zt(I,de,ge),J.updateMultisampleRenderTarget(oe),J.updateRenderTargetMipmap(oe),E.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Qe=0,yt=ne.length;Qe<yt;Qe++){let _t=ne[Qe],wt=_t.object,pt=_t.geometry,it=_t.material,Mt=_t.group;if(it.side===Gn&&wt.layers.test(ge.layers)){let Dt=it.side;it.side=hn,it.needsUpdate=!0,tn(wt,de,ge,pt,it,Mt),it.side=Dt,it.needsUpdate=!0,Ve=!0}}Ve===!0&&(J.updateMultisampleRenderTarget(oe),J.updateRenderTargetMipmap(oe))}S.setRenderTarget(Le,De,Fe),S.setClearColor(X,j),je!==void 0&&(ge.viewport=je),S.toneMapping=ze}function zt(I,ne,de){let ge=ne.isScene===!0?ne.overrideMaterial:null;for(let oe=0,Te=I.length;oe<Te;oe++){let Le=I[oe],De=Le.object,Fe=Le.geometry,ze=Le.group,je=Le.material;je.allowOverride===!0&&ge!==null&&(je=ge),De.layers.test(de.layers)&&tn(De,ne,de,Fe,je,ze)}}function tn(I,ne,de,ge,oe,Te){I.onBeforeRender(S,ne,de,ge,oe,Te),I.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(S,ne,de,ge,I,Te),oe.transparent===!0&&oe.side===Gn&&oe.forceSinglePass===!1?(oe.side=hn,oe.needsUpdate=!0,S.renderBufferDirect(de,ne,ge,oe,I,Te),oe.side=Gr,oe.needsUpdate=!0,S.renderBufferDirect(de,ne,ge,oe,I,Te),oe.side=Gn):S.renderBufferDirect(de,ne,ge,oe,I,Te),I.onAfterRender(S,ne,de,ge,oe,Te)}function _n(I,ne,de){ne.isScene!==!0&&(ne=z);let ge=q.get(I),oe=g.state.lights,Te=g.state.shadowsArray,Le=oe.state.version,De=Y.getParameters(I,oe.state,Te,ne,de),Fe=Y.getProgramCacheKey(De),ze=ge.programs;ge.environment=I.isMeshStandardMaterial?ne.environment:null,ge.fog=ne.fog,ge.envMap=(I.isMeshStandardMaterial?Ce:Me).get(I.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&I.envMap===null?ne.environmentRotation:I.envMapRotation,ze===void 0&&(I.addEventListener("dispose",Ln),ze=new Map,ge.programs=ze);let je=ze.get(Fe);if(je!==void 0){if(ge.currentProgram===je&&ge.lightsStateVersion===Le)return Mn(I,De),je}else De.uniforms=Y.getUniforms(I),I.onBeforeCompile(De,S),je=Y.acquireProgram(De,Fe),ze.set(Fe,je),ge.uniforms=De.uniforms;let Ve=ge.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Ve.clippingPlanes=fe.uniform),Mn(I,De),ge.needsLights=(function(Qe){return Qe.isMeshLambertMaterial||Qe.isMeshToonMaterial||Qe.isMeshPhongMaterial||Qe.isMeshStandardMaterial||Qe.isShadowMaterial||Qe.isShaderMaterial&&Qe.lights===!0})(I),ge.lightsStateVersion=Le,ge.needsLights&&(Ve.ambientLightColor.value=oe.state.ambient,Ve.lightProbe.value=oe.state.probe,Ve.directionalLights.value=oe.state.directional,Ve.directionalLightShadows.value=oe.state.directionalShadow,Ve.spotLights.value=oe.state.spot,Ve.spotLightShadows.value=oe.state.spotShadow,Ve.rectAreaLights.value=oe.state.rectArea,Ve.ltc_1.value=oe.state.rectAreaLTC1,Ve.ltc_2.value=oe.state.rectAreaLTC2,Ve.pointLights.value=oe.state.point,Ve.pointLightShadows.value=oe.state.pointShadow,Ve.hemisphereLights.value=oe.state.hemi,Ve.directionalShadowMap.value=oe.state.directionalShadowMap,Ve.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ve.spotShadowMap.value=oe.state.spotShadowMap,Ve.spotLightMatrix.value=oe.state.spotLightMatrix,Ve.spotLightMap.value=oe.state.spotLightMap,Ve.pointShadowMap.value=oe.state.pointShadowMap,Ve.pointShadowMatrix.value=oe.state.pointShadowMatrix),ge.currentProgram=je,ge.uniformsList=null,je}function cs(I){if(I.uniformsList===null){let ne=I.currentProgram.getUniforms();I.uniformsList=$r.seqWithValue(ne.seq,I.uniforms)}return I.uniformsList}function Mn(I,ne){let de=q.get(I);de.outputColorSpace=ne.outputColorSpace,de.batching=ne.batching,de.batchingColor=ne.batchingColor,de.instancing=ne.instancing,de.instancingColor=ne.instancingColor,de.instancingMorph=ne.instancingMorph,de.skinning=ne.skinning,de.morphTargets=ne.morphTargets,de.morphNormals=ne.morphNormals,de.morphColors=ne.morphColors,de.morphTargetsCount=ne.morphTargetsCount,de.numClippingPlanes=ne.numClippingPlanes,de.numIntersection=ne.numClipIntersection,de.vertexAlphas=ne.vertexAlphas,de.vertexTangents=ne.vertexTangents,de.toneMapping=ne.toneMapping}lt.setAnimationLoop(function(I){xn&&xn(I)}),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(I){xn=I,we.setAnimationLoop(I),I===null?lt.stop():lt.start()},we.addEventListener("sessionstart",et),we.addEventListener("sessionend",vt),this.render=function(I,ne){if(ne!==void 0&&ne.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(ne),ne=we.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,ne,N),g=xe.get(I,x.length),g.init(ne),x.push(g),ye.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),he.setFromProjectionMatrix(ye,ri,ne.reversedDepth),be=this.localClippingEnabled,K=fe.init(this.clippingPlanes,be),f=me.get(I,v.length),f.init(),v.push(f),we.enabled===!0&&we.isPresenting===!0){let Te=S.xr.getDepthSensingMesh();Te!==null&&Ct(Te,ne,-1/0,S.sortObjects)}Ct(I,ne,0,S.sortObjects),f.finish(),S.sortObjects===!0&&f.sort(Q,$),B=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,B&&Ee.addToRenderList(f,I),this.info.render.frame++,K===!0&&fe.beginShadows();let de=g.state.shadowsArray;ie.render(de,I,ne),K===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=f.opaque,oe=f.transmissive;if(g.setupLights(),ne.isArrayCamera){let Te=ne.cameras;if(oe.length>0)for(let Le=0,De=Te.length;Le<De;Le++)pn(ge,oe,I,Te[Le]);B&&Ee.render(I);for(let Le=0,De=Te.length;Le<De;Le++){let Fe=Te[Le];Tt(f,I,Fe,Fe.viewport)}}else oe.length>0&&pn(ge,oe,I,ne),B&&Ee.render(I),Tt(f,I,ne);N!==null&&D===0&&(J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N)),I.isScene===!0&&I.onAfterRender(S,I,ne),gt.resetDefaultState(),w=-1,O=null,x.pop(),x.length>0?(g=x[x.length-1],K===!0&&fe.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,v.pop(),f=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(I,ne,de){let ge=q.get(I);ge.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ge.__autoAllocateDepthBuffer===!1&&(ge.__useRenderToTexture=!1),q.get(I.texture).__webglTexture=ne,q.get(I.depthTexture).__webglTexture=ge.__autoAllocateDepthBuffer?void 0:de,ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ne){let de=q.get(I);de.__webglFramebuffer=ne,de.__useDefaultFramebuffer=ne===void 0};let bi=V.createFramebuffer();this.setRenderTarget=function(I,ne=0,de=0){N=I,C=ne,D=de;let ge=!0,oe=null,Te=!1,Le=!1;if(I){let De=q.get(I);if(De.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(V.FRAMEBUFFER,null),ge=!1;else if(De.__webglFramebuffer===void 0)J.setupRenderTarget(I);else if(De.__hasExternalTextures)J.rebindTextures(I,q.get(I.texture).__webglTexture,q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(De.__boundDepthTexture!==je){if(je!==null&&q.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(I)}}let Fe=I.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);let ze=q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(oe=Array.isArray(ze[ne])?ze[ne][de]:ze[ne],Te=!0):oe=I.samples>0&&J.useMultisampledRTT(I)===!1?q.get(I).__webglMultisampledFramebuffer:Array.isArray(ze)?ze[de]:ze,G.copy(I.viewport),F.copy(I.scissor),ee=I.scissorTest}else G.copy(ue).multiplyScalar(H).floor(),F.copy(re).multiplyScalar(H).floor(),ee=te;if(de!==0&&(oe=bi),L.bindFramebuffer(V.FRAMEBUFFER,oe)&&ge&&L.drawBuffers(I,oe),L.viewport(G),L.scissor(F),L.setScissorTest(ee),Te){let De=q.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De.__webglTexture,de)}else if(Le){let De=ne;for(let Fe=0;Fe<I.textures.length;Fe++){let ze=q.get(I.textures[Fe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,de,De)}}else if(I!==null&&de!==0){let De=q.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,de)}w=-1},this.readRenderTargetPixels=function(I,ne,de,ge,oe,Te,Le,De=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){L.bindFramebuffer(V.FRAMEBUFFER,Fe);try{let ze=I.textures[De],je=ze.format,Ve=ze.type;if(!k.textureFormatReadable(je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ve))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ne>=0&&ne<=I.width-ge&&de>=0&&de<=I.height-oe&&(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De),V.readPixels(ne,de,ge,oe,Oe.convert(je),Oe.convert(Ve),Te))}finally{let ze=N!==null?q.get(N).__webglFramebuffer:null;L.bindFramebuffer(V.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(I,ne,de,ge,oe,Te,Le,De=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){if(ne>=0&&ne<=I.width-ge&&de>=0&&de<=I.height-oe){L.bindFramebuffer(V.FRAMEBUFFER,Fe);let ze=I.textures[De],je=ze.format,Ve=ze.type;if(!k.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.bufferData(V.PIXEL_PACK_BUFFER,Te.byteLength,V.STREAM_READ),I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De),V.readPixels(ne,de,ge,oe,Oe.convert(je),Oe.convert(Ve),0);let yt=N!==null?q.get(N).__webglFramebuffer:null;L.bindFramebuffer(V.FRAMEBUFFER,yt);let _t=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Uh(V,_t,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Te),V.deleteBuffer(Qe),V.deleteSync(_t),Te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,ne=null,de=0){let ge=Math.pow(2,-de),oe=Math.floor(I.image.width*ge),Te=Math.floor(I.image.height*ge),Le=ne!==null?ne.x:0,De=ne!==null?ne.y:0;J.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,de,0,0,Le,De,oe,Te),L.unbindTexture()};let us=V.createFramebuffer(),ha=V.createFramebuffer();this.copyTextureToTexture=function(I,ne,de=null,ge=null,oe=0,Te=null){let Le,De,Fe,ze,je,Ve,Qe,yt,_t;Te===null&&(oe!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=oe,oe=0):Te=0);let wt=I.isCompressedTexture?I.mipmaps[Te]:I.image;if(de!==null)Le=de.max.x-de.min.x,De=de.max.y-de.min.y,Fe=de.isBox3?de.max.z-de.min.z:1,ze=de.min.x,je=de.min.y,Ve=de.isBox3?de.min.z:0;else{let ct=Math.pow(2,-oe);Le=Math.floor(wt.width*ct),De=Math.floor(wt.height*ct),Fe=I.isDataArrayTexture?wt.depth:I.isData3DTexture?Math.floor(wt.depth*ct):1,ze=0,je=0,Ve=0}ge!==null?(Qe=ge.x,yt=ge.y,_t=ge.z):(Qe=0,yt=0,_t=0);let pt=Oe.convert(ne.format),it=Oe.convert(ne.type),Mt;ne.isData3DTexture?(J.setTexture3D(ne,0),Mt=V.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(J.setTexture2DArray(ne,0),Mt=V.TEXTURE_2D_ARRAY):(J.setTexture2D(ne,0),Mt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ne.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ne.unpackAlignment);let Dt=V.getParameter(V.UNPACK_ROW_LENGTH),Ye=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Je=V.getParameter(V.UNPACK_SKIP_PIXELS),nn=V.getParameter(V.UNPACK_SKIP_ROWS),fr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,wt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,je),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ve);let Ot=I.isDataArrayTexture||I.isData3DTexture,Sn=ne.isDataArrayTexture||ne.isData3DTexture;if(I.isDepthTexture){let ct=q.get(I),Ei=q.get(ne),mn=q.get(ct.__renderTarget),gr=q.get(Ei.__renderTarget);L.bindFramebuffer(V.READ_FRAMEBUFFER,mn.__webglFramebuffer),L.bindFramebuffer(V.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let b=0;b<Fe;b++)Ot&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,q.get(I).__webglTexture,oe,Ve+b),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,q.get(ne).__webglTexture,Te,_t+b)),V.blitFramebuffer(ze,je,Le,De,Qe,yt,Le,De,V.DEPTH_BUFFER_BIT,V.NEAREST);L.bindFramebuffer(V.READ_FRAMEBUFFER,null),L.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(oe!==0||I.isRenderTargetTexture||q.has(I)){let ct=q.get(I),Ei=q.get(ne);L.bindFramebuffer(V.READ_FRAMEBUFFER,us),L.bindFramebuffer(V.DRAW_FRAMEBUFFER,ha);for(let mn=0;mn<Fe;mn++)Ot?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.__webglTexture,oe,Ve+mn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ct.__webglTexture,oe),Sn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ei.__webglTexture,Te,_t+mn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ei.__webglTexture,Te),oe!==0?V.blitFramebuffer(ze,je,Le,De,Qe,yt,Le,De,V.COLOR_BUFFER_BIT,V.NEAREST):Sn?V.copyTexSubImage3D(Mt,Te,Qe,yt,_t+mn,ze,je,Le,De):V.copyTexSubImage2D(Mt,Te,Qe,yt,ze,je,Le,De);L.bindFramebuffer(V.READ_FRAMEBUFFER,null),L.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Sn?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Mt,Te,Qe,yt,_t,Le,De,Fe,pt,it,wt.data):ne.isCompressedArrayTexture?V.compressedTexSubImage3D(Mt,Te,Qe,yt,_t,Le,De,Fe,pt,wt.data):V.texSubImage3D(Mt,Te,Qe,yt,_t,Le,De,Fe,pt,it,wt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Te,Qe,yt,Le,De,pt,it,wt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Te,Qe,yt,wt.width,wt.height,pt,wt.data):V.texSubImage2D(V.TEXTURE_2D,Te,Qe,yt,Le,De,pt,it,wt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Dt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ye),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Je),V.pixelStorei(V.UNPACK_SKIP_ROWS,nn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,fr),Te===0&&ne.generateMipmaps&&V.generateMipmap(Mt),L.unbindTexture()},this.initRenderTarget=function(I){q.get(I).__webglFramebuffer===void 0&&J.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?J.setTextureCube(I,0):I.isData3DTexture?J.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?J.setTexture2DArray(I,0):J.setTexture2D(I,0),L.unbindTexture()},this.resetState=function(){C=0,D=0,N=null,L.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};/**
    @preserve

    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*//**
 * @fileoverview Astronomy calculation library for browser scripting and Node.js.
 * @author Don Cross <cosinekitty@gmail.com>
 * @license MIT
 */var Sd=173.1446326846693,ta=14959787069098932e-8;var dn=.017453292519943295;var ns=57.29577951308232;var Wf=365.24217,fd=new Date("2000-01-01T12:00:00Z"),ui=2*Math.PI,Fi=3600*(180/Math.PI),Qr=484813681109536e-20,bd=10800*60,qf=2*bd;var jf=bd/Math.PI,Xf=-.17-5*Math.log10(jf);var Yf=24*3600,ex=Yf*1e3;var Jf=695700,tx=Jf/ta,Tu=.996647180302104,nx=Tu*Tu,Ed=6378.1366,$f=Ed/ta,ix=Ed*Tu,Zf=6371,Kf=88,rx=Zf+Kf,Qf=1738.1,sx=Qf/ta;var e1=1736,ax=e1/ta,ox=34/60,Gu=81.30056,Vu=.0002959122082855911;var t1=8887692390113509e-25;var wu=2825345909524226e-22,Au=8459715185680659e-23,Cu=1292024916781969e-23,Ru=1524358900784276e-23;var lx=t1/Gu;function Td(i){if(i!==!0&&i!==!1)throw console.trace(),`Value is not boolean: ${i}`;return i}function ki(i){if(!Number.isFinite(i))throw console.trace(),`Value is not a finite number: ${i}`;return i}function Kr(i){return i-Math.floor(i)}function n1(i,e){let t=i.x*i.x+i.y*i.y+i.z*i.z;if(Math.abs(t)<1e-8)throw"AngleBetween: first vector is too short.";let n=e.x*e.x+e.y*e.y+e.z*e.z;if(Math.abs(n)<1e-8)throw"AngleBetween: second vector is too short.";let r=(i.x*e.x+i.y*e.y+i.z*e.z)/Math.sqrt(t*n);return r<=-1?180:r>=1?0:ns*Math.acos(r)}var Be;(function(i){i.Sun="Sun",i.Moon="Moon",i.Mercury="Mercury",i.Venus="Venus",i.Earth="Earth",i.Mars="Mars",i.Jupiter="Jupiter",i.Saturn="Saturn",i.Uranus="Uranus",i.Neptune="Neptune",i.Pluto="Pluto",i.SSB="SSB",i.EMB="EMB",i.Star1="Star1",i.Star2="Star2",i.Star3="Star3",i.Star4="Star4",i.Star5="Star5",i.Star6="Star6",i.Star7="Star7",i.Star8="Star8"})(Be||(Be={}));var i1=[Be.Star1,Be.Star2,Be.Star3,Be.Star4,Be.Star5,Be.Star6,Be.Star7,Be.Star8],r1=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function s1(i){let e=i1.indexOf(i);return e>=0?r1[e]:null}function Wu(i){let e=s1(i);return e&&e.dist>0?e:null}var pi;(function(i){i[i.From2000=0]="From2000",i[i.Into2000=1]="Into2000"})(pi||(pi={}));var di={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function a1(i){var e,t,n,r,s,a,o;let c=2e3+(i-14)/Wf;return c<-500?(e=(c-1820)/100,-20+32*e*e):c<500?(e=c/100,t=e*e,n=e*t,r=t*t,s=t*n,a=n*n,10583.6-1014.41*e+33.78311*t-5.952053*n-.1798452*r+.022174192*s+.0090316521*a):c<1600?(e=(c-1e3)/100,t=e*e,n=e*t,r=t*t,s=t*n,a=n*n,1574.2-556.01*e+71.23472*t+.319781*n-.8503463*r-.005050998*s+.0083572073*a):c<1700?(e=c-1600,t=e*e,n=e*t,120-.9808*e-.01532*t+n/7129):c<1800?(e=c-1700,t=e*e,n=e*t,r=t*t,8.83+.1603*e-.0059285*t+13336e-8*n-r/1174e3):c<1860?(e=c-1800,t=e*e,n=e*t,r=t*t,s=t*n,a=n*n,o=n*r,13.72-.332447*e+.0068612*t+.0041116*n-37436e-8*r+121272e-10*s-1699e-10*a+875e-12*o):c<1900?(e=c-1860,t=e*e,n=e*t,r=t*t,s=t*n,7.62+.5737*e-.251754*t+.01680668*n-.0004473624*r+s/233174):c<1920?(e=c-1900,t=e*e,n=e*t,r=t*t,-2.79+1.494119*e-.0598939*t+.0061966*n-197e-6*r):c<1941?(e=c-1920,t=e*e,n=e*t,21.2+.84493*e-.0761*t+.0020936*n):c<1961?(e=c-1950,t=e*e,n=e*t,29.07+.407*e-t/233+n/2547):c<1986?(e=c-1975,t=e*e,n=e*t,45.45+1.067*e-t/260-n/718):c<2005?(e=c-2e3,t=e*e,n=e*t,r=t*t,s=t*n,63.86+.3345*e-.060374*t+.0017275*n+651814e-9*r+2373599e-11*s):c<2050?(e=c-2e3,62.92+.32217*e+.005589*e*e):c<2150?(e=(c-1820)/100,-20+32*e*e-.5628*(2150-c)):(e=(c-1820)/100,-20+32*e*e)}var o1=a1;function gd(i){return i+o1(i)/86400}var il=class i{constructor(e){if(e instanceof i){this.date=e.date,this.ut=e.ut,this.tt=e.tt;return}let t=1e3*3600*24;if(e instanceof Date&&Number.isFinite(e.getTime())){this.date=e,this.ut=(e.getTime()-fd.getTime())/t,this.tt=gd(this.ut);return}if(Number.isFinite(e)){this.date=new Date(fd.getTime()+e*t),this.ut=e,this.tt=gd(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(e){let t=new i(e);for(;;){let n=e-t.tt;if(Math.abs(n)<1e-12)return t;t=t.AddDays(n)}}toString(){return this.date.toISOString()}AddDays(e){return new i(this.ut+e)}};function fi(i){return i instanceof il?i:new il(i)}function l1(i){function e(d){return d%qf*Qr}let t=i.tt/36525,n=e(128710479305e-5+t*1295965810481e-4),r=e(335779.526232+t*17395272628478e-4),s=e(107226070369e-5+t*1602961601209e-3),a=e(450160.398036-t*69628905431e-4),o=Math.sin(a),c=Math.cos(a),l=(-172064161-174666*t)*o+33386*c,u=(92052331+9086*t)*c+15377*o,h=2*(r-s+a);return o=Math.sin(h),c=Math.cos(h),l+=(-13170906-1675*t)*o-13696*c,u+=(5730336-3015*t)*c-4587*o,h=2*(r+a),o=Math.sin(h),c=Math.cos(h),l+=(-2276413-234*t)*o+2796*c,u+=(978459-485*t)*c+1374*o,h=2*a,o=Math.sin(h),c=Math.cos(h),l+=(2074554+207*t)*o-698*c,u+=(-897492+470*t)*c-291*o,o=Math.sin(n),c=Math.cos(n),l+=(1475877-3633*t)*o+11817*c,u+=(73871-184*t)*c-1924*o,{dpsi:-135e-6+l*1e-7,deps:388e-6+u*1e-7}}function wd(i){var e=i.tt/36525,t=((((-434e-10*e-576e-9)*e+.0020034)*e-1831e-7)*e-46.836769)*e+84381.406;return t/3600}var el;function Ad(i){if(!el||Math.abs(el.tt-i.tt)>1e-6){let e=l1(i),t=wd(i),n=t+e.deps/3600;el={tt:i.tt,dpsi:e.dpsi,deps:e.deps,ee:e.dpsi*Math.cos(t*dn)/15,mobl:t,tobl:n}}return el}function c1(i,e){let t=i*dn,n=Math.cos(t),r=Math.sin(t);return[e[0],e[1]*n-e[2]*r,e[1]*r+e[2]*n]}function u1(i,e){return c1(wd(i),e)}var h1=0;function d1(i){++h1;let e=i.tt/36525;function t(M,E){let k=[],L;for(L=0;L<=E-M;++L)k.push(0);return{min:M,array:k}}function n(M,E,k,L){let Z=[];for(let q=0;q<=E-M;++q)Z.push(t(k,L));return{min:M,array:Z}}function r(M,E,k){let L=M.array[E-M.min];return L.array[k-L.min]}function s(M,E,k,L){let Z=M.array[E-M.min];Z.array[k-Z.min]=L}let a,o,c,l,u,h,d,p,m,y,f,g,v,x,S,A,C,D,N,w,O,G,F,ee=n(-6,6,1,4),X=n(-6,6,1,4);function j(M,E){return r(ee,M,E)}function se(M,E){return r(X,M,E)}function ve(M,E,k){return s(ee,M,E,k)}function H(M,E,k){return s(X,M,E,k)}function Q(M,E,k,L,Z){Z(M*k-E*L,E*k+M*L)}function $(M){return Math.sin(ui*M)}d=e*e,m=0,F=0,f=0,g=3422.7;var ue=$(.19833+.05611*e),re=$(.27869+.04508*e),te=$(.16827-.36903*e),he=$(.34734-5.37261*e),K=$(.10498-5.37899*e),be=$(.42681-.41855*e),ye=$(.14943-5.37511*e);for(D=.84*ue+.31*re+14.27*te+7.26*he+.28*K+.24*be,N=2.94*ue+.31*re+14.27*te+9.34*he+1.12*K+.83*be,w=-6.4*ue-1.89*be,O=.21*ue+.31*re+14.27*te-88.7*he-15.3*K+.24*be-1.86*ye,G=D-w,p=-3332e-9*$(.59734-5.37261*e)-539e-9*$(.35498-5.37899*e)-64e-9*$(.39943-5.37511*e),v=ui*Kr(.60643382+1336.85522467*e-313e-8*d)+D/Fi,x=ui*Kr(.37489701+1325.55240982*e+2565e-8*d)+N/Fi,S=ui*Kr(.99312619+99.99735956*e-44e-8*d)+w/Fi,A=ui*Kr(.25909118+1342.2278298*e-892e-8*d)+O/Fi,C=ui*Kr(.82736186+1236.85308708*e-397e-8*d)+G/Fi,u=1;u<=4;++u){switch(u){case 1:c=x,o=4,l=1.000002208;break;case 2:c=S,o=3,l=.997504612-.002495388*e;break;case 3:c=A,o=4,l=1.000002708+139.978*p;break;case 4:c=C,o=6,l=1;break;default:throw`Internal error: I = ${u}`}for(ve(0,u,1),ve(1,u,Math.cos(c)*l),H(0,u,0),H(1,u,Math.sin(c)*l),h=2;h<=o;++h)Q(j(h-1,u),se(h-1,u),j(1,u),se(1,u),(M,E)=>(ve(h,u,M),H(h,u,E)));for(h=1;h<=o;++h)ve(-h,u,j(h,u)),H(-h,u,-se(h,u))}function T(M,E,k,L){for(var Z={x:1,y:0},q=[0,M,E,k,L],J=1;J<=4;++J)q[J]!==0&&Q(Z.x,Z.y,j(q[J],J),se(q[J],J),(Me,Ce)=>(Z.x=Me,Z.y=Ce));return Z}function _(M,E,k,L,Z,q,J,Me){var Ce=T(Z,q,J,Me);m+=M*Ce.y,F+=E*Ce.y,f+=k*Ce.x,g+=L*Ce.x}_(13.902,14.06,-.001,.2607,0,0,0,4),_(.403,-4.01,.394,.0023,0,0,0,3),_(2369.912,2373.36,.601,28.2333,0,0,0,2),_(-125.154,-112.79,-.725,-.9781,0,0,0,1),_(1.979,6.98,-.445,.0433,1,0,0,4),_(191.953,192.72,.029,3.0861,1,0,0,2),_(-8.466,-13.51,.455,-.1093,1,0,0,1),_(22639.5,22609.07,.079,186.5398,1,0,0,0),_(18.609,3.59,-.094,.0118,1,0,0,-1),_(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),_(3.215,5.44,.192,-.0386,1,0,0,-3),_(-38.428,-38.64,.001,.6008,1,0,0,-4),_(-.393,-1.43,-.092,.0086,1,0,0,-6),_(-.289,-1.59,.123,-.0053,0,1,0,4),_(-24.42,-25.1,.04,-.3,0,1,0,2),_(18.023,17.93,.007,.1494,0,1,0,1),_(-668.146,-126.98,-1.302,-.3997,0,1,0,0),_(.56,.32,-.001,-.0037,0,1,0,-1),_(-165.145,-165.06,.054,1.9178,0,1,0,-2),_(-1.877,-6.46,-.416,.0339,0,1,0,-4),_(.213,1.02,-.074,.0054,2,0,0,4),_(14.387,14.78,-.017,.2833,2,0,0,2),_(-.586,-1.2,.054,-.01,2,0,0,1),_(769.016,767.96,.107,10.1657,2,0,0,0),_(1.75,2.01,-.018,.0155,2,0,0,-1),_(-211.656,-152.53,5.679,-.3039,2,0,0,-2),_(1.225,.91,-.03,-.0088,2,0,0,-3),_(-30.773,-34.07,-.308,.3722,2,0,0,-4),_(-.57,-1.4,-.074,.0109,2,0,0,-6),_(-2.921,-11.75,.787,-.0484,1,1,0,2),_(1.267,1.52,-.022,.0164,1,1,0,1),_(-109.673,-115.18,.461,-.949,1,1,0,0),_(-205.962,-182.36,2.056,1.4437,1,1,0,-2),_(.233,.36,.012,-.0025,1,1,0,-3),_(-4.391,-9.66,-.471,.0673,1,1,0,-4),_(.283,1.53,-.111,.006,1,-1,0,4),_(14.577,31.7,-1.54,.2302,1,-1,0,2),_(147.687,138.76,.679,1.1528,1,-1,0,0),_(-1.089,.55,.021,0,1,-1,0,-1),_(28.475,23.59,-.443,-.2257,1,-1,0,-2),_(-.276,-.38,-.006,-.0036,1,-1,0,-3),_(.636,2.27,.146,-.0102,1,-1,0,-4),_(-.189,-1.68,.131,-.0028,0,2,0,2),_(-7.486,-.66,-.037,-.0086,0,2,0,0),_(-8.096,-16.35,-.74,.0918,0,2,0,-2),_(-5.741,-.04,0,-9e-4,0,0,2,2),_(.255,0,0,0,0,0,2,1),_(-411.608,-.2,0,-.0124,0,0,2,0),_(.584,.84,0,.0071,0,0,2,-1),_(-55.173,-52.14,0,-.1052,0,0,2,-2),_(.254,.25,0,-.0017,0,0,2,-3),_(.025,-1.67,0,.0031,0,0,2,-4),_(1.06,2.96,-.166,.0243,3,0,0,2),_(36.124,50.64,-1.3,.6215,3,0,0,0),_(-13.193,-16.4,.258,-.1187,3,0,0,-2),_(-1.187,-.74,.042,.0074,3,0,0,-4),_(-.293,-.31,-.002,.0046,3,0,0,-6),_(-.29,-1.45,.116,-.0051,2,1,0,2),_(-7.649,-10.56,.259,-.1038,2,1,0,0),_(-8.627,-7.59,.078,-.0192,2,1,0,-2),_(-2.74,-2.54,.022,.0324,2,1,0,-4),_(1.181,3.32,-.212,.0213,2,-1,0,2),_(9.703,11.67,-.151,.1268,2,-1,0,0),_(-.352,-.37,.001,-.0028,2,-1,0,-1),_(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),_(.36,.2,-.012,-.0043,2,-1,0,-4),_(-1.167,-1.25,.008,-.0106,1,2,0,0),_(-7.412,-6.12,.117,.0484,1,2,0,-2),_(-.311,-.65,-.032,.0044,1,2,0,-4),_(.757,1.82,-.105,.0112,1,-2,0,2),_(2.58,2.32,.027,.0196,1,-2,0,0),_(2.533,2.4,-.014,-.0212,1,-2,0,-2),_(-.344,-.57,-.025,.0036,0,3,0,-2),_(-.992,-.02,0,0,1,0,2,2),_(-45.099,-.02,0,-.001,1,0,2,0),_(-.179,-9.52,0,-.0833,1,0,2,-2),_(-.301,-.33,0,.0014,1,0,2,-4),_(-6.382,-3.37,0,-.0481,1,0,-2,2),_(39.528,85.13,0,-.7136,1,0,-2,0),_(9.366,.71,0,-.0112,1,0,-2,-2),_(.202,.02,0,0,1,0,-2,-4),_(.415,.1,0,.0013,0,1,2,0),_(-2.152,-2.26,0,-.0066,0,1,2,-2),_(-1.44,-1.3,0,.0014,0,1,-2,2),_(.384,-.04,0,0,0,1,-2,-2),_(1.938,3.6,-.145,.0401,4,0,0,0),_(-.952,-1.58,.052,-.013,4,0,0,-2),_(-.551,-.94,.032,-.0097,3,1,0,0),_(-.482,-.57,.005,-.0045,3,1,0,-2),_(.681,.96,-.026,.0115,3,-1,0,0),_(-.297,-.27,.002,-9e-4,2,2,0,-2),_(.254,.21,-.003,0,2,-2,0,-2),_(-.25,-.22,.004,.0014,1,3,0,-2),_(-3.996,0,0,4e-4,2,0,2,0),_(.557,-.75,0,-.009,2,0,2,-2),_(-.459,-.38,0,-.0053,2,0,-2,2),_(-1.298,.74,0,4e-4,2,0,-2,0),_(.538,1.14,0,-.0141,2,0,-2,-2),_(.263,.02,0,0,1,1,2,0),_(.426,.07,0,-6e-4,1,1,-2,-2),_(-.304,.03,0,3e-4,1,-1,2,0),_(-.372,-.19,0,-.0027,1,-1,-2,2),_(.418,0,0,0,0,0,4,0),_(-.33,-.04,0,0,3,0,2,0);function z(M,E,k,L,Z){return M*T(E,k,L,Z).y}y=0,y+=z(-526.069,0,0,1,-2),y+=z(-3.352,0,0,1,-4),y+=z(44.297,1,0,1,-2),y+=z(-6,1,0,1,-4),y+=z(20.599,-1,0,1,0),y+=z(-30.598,-1,0,1,-2),y+=z(-24.649,-2,0,1,0),y+=z(-2,-2,0,1,-2),y+=z(-22.571,0,1,1,-2),y+=z(10.985,0,-1,1,-2),m+=.82*$(.7736-62.5512*e)+.31*$(.0466-125.1025*e)+.35*$(.5785-25.1042*e)+.66*$(.4591+1335.8075*e)+.64*$(.313-91.568*e)+1.14*$(.148+1331.2898*e)+.21*$(.5918+1056.5859*e)+.44*$(.5784+1322.8595*e)+.24*$(.2275-5.7374*e)+.28*$(.2965+2.6929*e)+.33*$(.3132+6.3368*e),a=A+F/Fi;let B=(1.000002708+139.978*p)*(18518.511+1.189+f)*Math.sin(a)-6.24*Math.sin(3*a)+y;return{geo_eclip_lon:ui*Kr((v+m/Fi)/ui),geo_eclip_lat:Math.PI/(180*3600)*B,distance_au:Fi*$f/(.999953253*g)}}function Cd(i,e){return[i.rot[0][0]*e[0]+i.rot[1][0]*e[1]+i.rot[2][0]*e[2],i.rot[0][1]*e[0]+i.rot[1][1]*e[1]+i.rot[2][1]*e[2],i.rot[0][2]*e[0]+i.rot[1][2]*e[1]+i.rot[2][2]*e[2]]}function Rd(i,e,t){let n=p1(e,t);return Cd(n,i)}function p1(i,e){let t=i.tt/36525,n=84381.406,r=((((-951e-10*t+132851e-9)*t-.00114045)*t-1.0790069)*t+5038.481507)*t,s=((((3337e-10*t-467e-9)*t-.00772503)*t+.0512623)*t-.025754)*t+n,a=((((-56e-9*t+170663e-9)*t-.00121197)*t-2.3814292)*t+10.556403)*t;n*=Qr,r*=Qr,s*=Qr,a*=Qr;let o=Math.sin(n),c=Math.cos(n),l=Math.sin(-r),u=Math.cos(-r),h=Math.sin(-s),d=Math.cos(-s),p=Math.sin(a),m=Math.cos(a),y=m*u-l*p*d,f=m*l*c+p*d*u*c-o*p*h,g=m*l*o+p*d*u*o+c*p*h,v=-p*u-l*m*d,x=-p*l*c+m*d*u*c-o*m*h,S=-p*l*o+m*d*u*o+c*m*h,A=l*h,C=-h*u*c-o*d,D=-h*u*o+d*c;if(e===pi.Into2000)return new hr([[y,f,g],[v,x,S],[A,C,D]]);if(e===pi.From2000)return new hr([[y,v,A],[f,x,C],[g,S,D]]);throw"Invalid precess direction"}function m1(i,e,t){let n=f1(e,t);return Cd(n,i)}function f1(i,e){let t=Ad(i),n=t.mobl*dn,r=t.tobl*dn,s=t.dpsi*Qr,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s),d=u,p=-h*a,m=-h*o,y=h*c,f=u*a*c+o*l,g=u*o*c-a*l,v=h*l,x=u*a*l-o*c,S=u*o*l+a*c;if(e===pi.From2000)return new hr([[d,y,v],[p,f,x],[m,g,S]]);if(e===pi.Into2000)return new hr([[d,p,m],[y,f,g],[v,x,S]]);throw"Invalid precess direction"}var Pt=class{constructor(e,t,n,r){this.x=e,this.y=t,this.z=n,this.t=r}Length(){return Math.hypot(this.x,this.y,this.z)}},jn=class{constructor(e,t,n,r,s,a,o){this.x=e,this.y=t,this.z=n,this.vx=r,this.vy=s,this.vz=a,this.t=o}},rl=class{constructor(e,t,n){this.lat=ki(e),this.lon=ki(t),this.dist=ki(n)}},Pu=class{constructor(e,t,n,r){this.ra=ki(e),this.dec=ki(t),this.dist=ki(n),this.vec=r}};var hr=class{constructor(e){this.rot=e}};var Iu=class{constructor(e,t,n){this.vec=e,this.elat=ki(t),this.elon=ki(n)}};function g1(i,e,t){let n=i.x,r=i.y*e+i.z*t,s=-i.y*t+i.z*e,a=Math.hypot(n,r),o=0;a>0&&(o=ns*Math.atan2(r,n),o<0&&(o+=360));let c=ns*Math.atan2(s,a),l=new Pt(n,r,s,i.t);return new Iu(l,c,o)}function v1(i){let e=Ad(i.t),t=[i.x,i.y,i.z],n=Rd(t,i.t,pi.From2000),[r,s,a]=m1(n,i.t,pi.From2000),o=new Pt(r,s,a,i.t),c=e.tobl*dn;return g1(o,Math.cos(c),Math.sin(c))}function is(i){let e=fi(i),t=d1(e),n=t.distance_au*Math.cos(t.geo_eclip_lat),r=[n*Math.cos(t.geo_eclip_lon),n*Math.sin(t.geo_eclip_lon),t.distance_au*Math.sin(t.geo_eclip_lat)],s=u1(e,r),a=Rd(s,e,pi.Into2000);return new Pt(a[0],a[1],a[2],e)}function Pd(i){let e=fi(i),t=1e-5,n=e.AddDays(-t),r=e.AddDays(+t),s=is(n),a=is(r);return new jn((s.x+a.x)/2,(s.y+a.y)/2,(s.z+a.z)/2,(a.x-s.x)/(2*t),(a.y-s.y)/(2*t),(a.z-s.z)/(2*t),e)}function y1(i){let e=fi(i),t=Pd(e),n=1+Gu;return new jn(t.x/n,t.y/n,t.z/n,t.vx/n,t.vy/n,t.vz/n,e)}function ts(i,e,t){let n=1,r=0;for(let s of i){let a=0;for(let[c,l,u]of s)a+=c*Math.cos(l+e*u);let o=n*a;t&&(o%=ui),r+=o,n*=e}return r}function Eu(i,e){let t=1,n=0,r=0,s=0;for(let a of i){let o=0,c=0;for(let[l,u,h]of a){let d=u+e*h;o+=l*h*Math.sin(d),s>0&&(c+=l*Math.cos(d))}r+=s*n*c-t*o,n=t,t*=e,++s}return r}var Qs=365250,Lu=0,Du=1,Uu=2;function Nu(i){return new mi(i[0]+44036e-11*i[1]-190919e-12*i[2],-479966e-12*i[0]+.917482137087*i[1]-.397776982902*i[2],.397776982902*i[1]+.917482137087*i[2])}function Id(i,e,t){let n=t*Math.cos(e),r=Math.cos(i),s=Math.sin(i);return[n*r,n*s,t*Math.sin(e)]}function ea(i,e){let t=e.tt/Qs,n=ts(i[Lu],t,!0),r=ts(i[Du],t,!1),s=ts(i[Uu],t,!1),a=Id(n,r,s);return Nu(a).ToAstroVector(e)}function Ou(i,e){let t=e/Qs,n=ts(i[Lu],t,!0),r=ts(i[Du],t,!1),s=ts(i[Uu],t,!1),a=Eu(i[Lu],t),o=Eu(i[Du],t),c=Eu(i[Uu],t),l=Math.cos(n),u=Math.sin(n),h=Math.cos(r),d=Math.sin(r),p=+(c*h*l)-s*d*l*o-s*h*u*a,m=+(c*h*u)-s*d*u*o+s*h*l*a,y=+(c*d)+s*h*o,f=Id(n,r,s),g=[p/Qs,m/Qs,y/Qs],v=Nu(f),x=Nu(g);return new rs(e,v,x)}function tl(i,e,t,n){let r=n/(n+Vu),s=ea(di[t],e);i.x+=r*s.x,i.y+=r*s.y,i.z+=r*s.z}function x1(i){let e=new Pt(0,0,0,i);return tl(e,i,Be.Jupiter,wu),tl(e,i,Be.Saturn,Au),tl(e,i,Be.Uranus,Cu),tl(e,i,Be.Neptune,Ru),e}var Fu=51,_1=29200,es=146,hi=201,cr=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],mi=class i{constructor(e,t,n){this.x=e,this.y=t,this.z=n}clone(){return new i(this.x,this.y,this.z)}ToAstroVector(e){return new Pt(this.x,this.y,this.z,e)}static zero(){return new i(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(e){return new i(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return new i(this.x-e.x,this.y-e.y,this.z-e.z)}incr(e){this.x+=e.x,this.y+=e.y,this.z+=e.z}decr(e){this.x-=e.x,this.y-=e.y,this.z-=e.z}mul(e){return new i(e*this.x,e*this.y,e*this.z)}div(e){return new i(this.x/e,this.y/e,this.z/e)}mean(e){return new i((this.x+e.x)/2,(this.y+e.y)/2,(this.z+e.z)/2)}neg(){return new i(-this.x,-this.y,-this.z)}},rs=class i{constructor(e,t,n){this.tt=e,this.r=t,this.v=n}clone(){return new i(this.tt,this.r,this.v)}sub(e){return new i(this.tt,this.r.sub(e.r),this.v.sub(e.v))}};function M1(i){let[e,[t,n,r],[s,a,o]]=i;return new rs(e,new mi(t,n,r),new mi(s,a,o))}function nl(i,e,t,n){let r=n/(n+Vu),s=Ou(di[t],e);return i.r.incr(s.r.mul(r)),i.v.incr(s.v.mul(r)),s}function Ks(i,e,t){let n=t.sub(i),r=n.quadrature();return n.mul(e/(r*Math.sqrt(r)))}var ss=class{constructor(e){let t=new rs(e,new mi(0,0,0),new mi(0,0,0));this.Jupiter=nl(t,e,Be.Jupiter,wu),this.Saturn=nl(t,e,Be.Saturn,Au),this.Uranus=nl(t,e,Be.Uranus,Cu),this.Neptune=nl(t,e,Be.Neptune,Ru),this.Jupiter.r.decr(t.r),this.Jupiter.v.decr(t.v),this.Saturn.r.decr(t.r),this.Saturn.v.decr(t.v),this.Uranus.r.decr(t.r),this.Uranus.v.decr(t.v),this.Neptune.r.decr(t.r),this.Neptune.v.decr(t.v),this.Sun=new rs(e,t.r.mul(-1),t.v.mul(-1))}Acceleration(e){let t=Ks(e,Vu,this.Sun.r);return t.incr(Ks(e,wu,this.Jupiter.r)),t.incr(Ks(e,Au,this.Saturn.r)),t.incr(Ks(e,Cu,this.Uranus.r)),t.incr(Ks(e,Ru,this.Neptune.r)),t}},sl=class i{constructor(e,t,n,r){this.tt=e,this.r=t,this.v=n,this.a=r}clone(){return new i(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},al=class{constructor(e,t){this.bary=e,this.grav=t}};function ol(i,e,t,n){return new mi(e.x+i*(t.x+i*n.x/2),e.y+i*(t.y+i*n.y/2),e.z+i*(t.z+i*n.z/2))}function vd(i,e,t){return new mi(e.x+i*t.x,e.y+i*t.y,e.z+i*t.z)}function ku(i,e){let t=i-e.tt,n=new ss(i),r=ol(t,e.r,e.v,e.a),s=n.Acceleration(r).mean(e.a),a=ol(t,e.r,e.v,s),o=e.v.add(s.mul(t)),c=n.Acceleration(a),l=new sl(i,a,o,c);return new al(n,l)}var S1=[];function Ld(i,e){let t=Math.floor(i);return t<0?0:t>=e?e-1:t}function Bu(i){let e=M1(i),t=new ss(e.tt),n=e.r.add(t.Sun.r),r=e.v.add(t.Sun.v),s=t.Acceleration(n),a=new sl(e.tt,n,r,s);return new al(t,a)}function b1(i,e){let t=cr[0][0];if(e<t||e>cr[Fu-1][0])return null;let n=Ld((e-t)/_1,Fu-1);if(!i[n]){let s=i[n]=[];s[0]=Bu(cr[n]).grav,s[hi-1]=Bu(cr[n+1]).grav;let a,o=s[0].tt;for(a=1;a<hi-1;++a)s[a]=ku(o+=es,s[a-1]).grav;o=s[hi-1].tt;var r=[];for(r[hi-1]=s[hi-1],a=hi-2;a>0;--a)r[a]=ku(o-=es,r[a+1]).grav;for(a=hi-2;a>0;--a){let c=a/(hi-1);s[a].r=s[a].r.mul(1-c).add(r[a].r.mul(c)),s[a].v=s[a].v.mul(1-c).add(r[a].v.mul(c)),s[a].a=s[a].a.mul(1-c).add(r[a].a.mul(c))}}return i[n]}function yd(i,e,t){let n=Bu(i),r=Math.ceil((e-n.grav.tt)/t);for(let s=0;s<r;++s)n=ku(s+1===r?e:n.grav.tt+t,n.grav);return n}function Dd(i,e){let t,n,r,s=b1(S1,i.tt);if(s){let a=Ld((i.tt-s[0].tt)/es,hi-1),o=s[a],c=s[a+1],l=o.a.mean(c.a),u=ol(i.tt-o.tt,o.r,o.v,l),h=vd(i.tt-o.tt,o.v,l),d=ol(i.tt-c.tt,c.r,c.v,l),p=vd(i.tt-c.tt,c.v,l),m=(i.tt-o.tt)/es;t=u.mul(1-m).add(d.mul(m)),n=h.mul(1-m).add(p.mul(m))}else{let a;i.tt<cr[0][0]?a=yd(cr[0],i.tt,-es):a=yd(cr[Fu-1],i.tt,+es),t=a.grav.r,n=a.grav.v,r=a.bary}return e&&(r||(r=new ss(i.tt)),t=t.sub(r.Sun.r),n=n.sub(r.Sun.v)),new jn(t.x,t.y,t.z,n.x,n.y,n.z,i)}var cx=new hr([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]);function ur(i,e){var t=fi(e);if(i in di)return ea(di[i],t);if(i===Be.Pluto){let a=Dd(t,!0);return new Pt(a.x,a.y,a.z,t)}if(i===Be.Sun)return new Pt(0,0,0,t);if(i===Be.Moon){var n=ea(di.Earth,t),r=is(t);return new Pt(n.x+r.x,n.y+r.y,n.z+r.z,t)}if(i===Be.EMB){let a=ea(di.Earth,t),o=is(t),c=1+Gu;return new Pt(a.x+o.x/c,a.y+o.y/c,a.z+o.z/c,t)}if(i===Be.SSB)return x1(t);let s=Wu(i);if(s){let a=new rl(s.dec,15*s.ra,s.dist);return I1(a,t)}throw`HelioVector: Unknown body "${i}"`}function E1(i,e){let t=e,n=0;for(let r=0;r<10;++r){let s=i(t),a=s.Length()/Sd;if(a>1)throw"Object is too distant for light-travel solver.";let o=e.AddDays(-a);if(n=Math.abs(o.tt-t.tt),n<1e-9)return s;t=o}throw`Light-travel time solver did not converge: dt = ${n}`}var Hu=class{constructor(e,t,n,r){this.observerBody=e,this.targetBody=t,this.aberration=n,this.observerPos=r}Position(e){this.aberration&&(this.observerPos=ur(this.observerBody,e));let t=ur(this.targetBody,e);return new Pt(t.x-this.observerPos.x,t.y-this.observerPos.y,t.z-this.observerPos.z,e)}};function T1(i,e,t,n){Td(n);let r=fi(i);if(Wu(t)){let o=ur(t,r);if(n){let l=A1(e,r),u=new Pt(o.x-l.x,o.y-l.y,o.z-l.z,r),h=Sd/u.Length();return new Pt(u.x+l.vx/h,u.y+l.vy/h,u.z+l.vz/h,r)}let c=ur(e,r);return new Pt(o.x-c.x,o.y-c.y,o.z-c.z,r)}let s;n?s=new Pt(0,0,0,r):s=ur(e,r);let a=new Hu(e,t,n,s);return E1(o=>a.Position(o),r)}function Ud(i,e,t){Td(t);let n=fi(e);switch(i){case Be.Earth:return new Pt(0,0,0,n);case Be.Moon:return is(n);default:let r=T1(n,Be.Earth,i,t);return r.t=n,r}}function w1(i,e){return new jn(i.r.x,i.r.y,i.r.z,i.v.x,i.v.y,i.v.z,e)}function A1(i,e){let t=fi(e);switch(i){case Be.Sun:return new jn(0,0,0,0,0,0,t);case Be.SSB:let n=new ss(t.tt);return new jn(-n.Sun.r.x,-n.Sun.r.y,-n.Sun.r.z,-n.Sun.v.x,-n.Sun.v.y,-n.Sun.v.z,t);case Be.Mercury:case Be.Venus:case Be.Earth:case Be.Mars:case Be.Jupiter:case Be.Saturn:case Be.Uranus:case Be.Neptune:let r=Ou(di[i],t.tt);return w1(r,t);case Be.Pluto:return Dd(t,!0);case Be.Moon:case Be.EMB:let s=Ou(di.Earth,t.tt),a=i==Be.Moon?Pd(t):y1(t);return new jn(a.x+s.r.x,a.y+s.r.y,a.z+s.r.z,a.vx+s.v.x,a.vy+s.v.y,a.vz+s.v.z,t);default:if(Wu(i)){let o=ur(i,t);return new jn(o.x,o.y,o.z,0,0,0,t)}throw`HelioState: Unsupported body "${i}"`}}function C1(i,e,t,n){let r,s=0,a=0,o=0;switch(i){case Be.Mercury:r=-.6,s=4.98,a=-4.88,o=3.02;break;case Be.Venus:e<163.6?(r=-4.47,s=1.03,a=.57,o=.13):(r=.98,s=-1.02);break;case Be.Mars:r=-1.52,s=1.6;break;case Be.Jupiter:r=-9.4,s=.5;break;case Be.Uranus:r=-7.19,s=.25;break;case Be.Neptune:r=-6.87;break;case Be.Pluto:r=-1,s=4;break;default:throw`VisualMagnitude: unsupported body ${i}`}let c=e/100,l=r+c*(s+c*(a+c*o));return l+=5*Math.log10(t*n),l}function R1(i,e,t,n,r){let s=v1(n),a=dn*28.06,o=dn*(169.51+382e-7*r.tt),c=dn*s.elat,l=dn*s.elon,u=Math.asin(Math.sin(c)*Math.cos(a)-Math.cos(c)*Math.sin(a)*Math.sin(l-o)),h=Math.sin(Math.abs(u)),d=-9+.044*i;return d+=h*(-2.6+1.2*h),d+=5*Math.log10(e*t),{mag:d,ring_tilt:ns*u}}function P1(i,e,t){let n=i*dn,r=n*n,s=r*r,a=-12.717+1.49*Math.abs(n)+.0431*s,o=385000.6/ta,c=t/o;return a+=5*Math.log10(e*c),a}var zu=class{constructor(e,t,n,r,s,a,o,c){this.time=e,this.mag=t,this.phase_angle=n,this.helio_dist=r,this.geo_dist=s,this.gc=a,this.hc=o,this.ring_tilt=c,this.phase_fraction=(1+Math.cos(dn*n))/2}};function qu(i,e){if(i===Be.Earth)throw"The illumination of the Earth is not defined.";let t=fi(e),n=ea(di.Earth,t),r,s,a,o;i===Be.Sun?(a=new Pt(-n.x,-n.y,-n.z,t),s=new Pt(0,0,0,t),r=0):(i===Be.Moon?(a=is(t),s=new Pt(n.x+a.x,n.y+a.y,n.z+a.z,t)):(s=ur(i,e),a=new Pt(s.x-n.x,s.y-n.y,s.z-n.z,t)),r=n1(a,s));let c=a.Length(),l=s.Length(),u;if(i===Be.Sun)o=Xf+5*Math.log10(c);else if(i===Be.Moon)o=P1(r,l,c);else if(i===Be.Saturn){let h=R1(r,l,c,a,t);o=h.mag,u=h.ring_tilt}else o=C1(i,r,l,c);return new zu(t,o,r,l,c,a,s,u)}var xd;(function(i){i[i.Pericenter=0]="Pericenter",i[i.Apocenter=1]="Apocenter"})(xd||(xd={}));function I1(i,e){e=fi(e);let t=i.lat*dn,n=i.lon*dn,r=i.dist*Math.cos(t);return new Pt(r*Math.cos(n),r*Math.sin(n),i.dist*Math.sin(t),e)}function Nd(i){let e=L1(i);return new Pu(e.lon/15,e.lat,e.dist,i)}function L1(i){let e=i.x*i.x+i.y*i.y,t=Math.sqrt(e+i.z*i.z),n,r;if(e===0){if(i.z===0)throw"Zero-length vector not allowed.";r=0,n=i.z<0?-90:90}else r=ns*Math.atan2(i.y,i.x),r<0&&(r+=360),n=ns*Math.atan2(i.z,Math.sqrt(e));return new rl(n,r,t)}var _d;(function(i){i.Penumbral="penumbral",i.Partial="partial",i.Annular="annular",i.Total="total"})(_d||(_d={}));var Md;(function(i){i[i.Invalid=0]="Invalid",i[i.Ascending=1]="Ascending",i[i.Descending=-1]="Descending"})(Md||(Md={}));var Fd=`
  float w = clamp(6.5 - m, -1.0, 8.0);
  float dReal = clamp(2.6 + 2.2 * w, 2.0, 24.0);
  float dSch = clamp(1.8 + 1.25 * w, 1.8, 12.0);
  float size = mix(dSch, dReal, realistic) * (1.0 + 0.5 * emph);
  float lum = clamp(0.32 + 0.085 * w, 0.3, 1.0);
  lum = mix(lum, min(1.0, lum * 1.2 + 0.1), emph);
`,kd=`
  float core = exp(-r * r * 7.5);
  float halo = 0.28 * exp(-r * r * 3.2) * (1.0 - smoothstep(0.75, 1.0, r));
  float disk = 1.0 - smoothstep(0.55, 0.85, r);
  float v = mix(disk * mix(0.7, 1.0, lum), (core + halo) * lum, realistic);
`,na=(i,e,t)=>Math.max(e,Math.min(t,i)),Od=(i,e,t)=>{let n=na((t-i)/(e-i),0,1);return n*n*(3-2*n)};function ju(i,e,t=0){let n=na(6.5-i,-1,8),r=na(2.6+2.2*n,2,24),s=na(1.8+1.25*n,1.8,12),a=(e?r:s)*(1+.5*t),o=na(.32+.085*n,.3,1);return t&&(o=Math.min(1,o*1.2+.1)),{size:a,lum:o}}function Bd(i,e,t){return t?(Math.exp(-i*i*7.5)+.28*Math.exp(-i*i*3.2)*(1-Od(.75,1,i)))*e:(1-Od(.55,.85,i))*(.7+.3*e)}function Bi(i,e,t=0){let{size:n}=ju(i,e,t);return e?n*.42:n*.45}var He={matrix:new Ne,horizon:!1,limitMag:99,proj:"plan"};var D1=-.2,Hd=`
  uniform float projScale, aspect, plan;
  vec4 stereo(vec3 eye, out float ct) {
    vec3 d = normalize(eye);
    ct = -d.z;
    vec2 p = d.xy / (1.0 + ct);
    if (plan > 0.5) { if (ct < 0.05) ct = -1.0; else p = d.xy / ct; } // rectilinear: behind / grazing directions are culled
    return vec4(p.x * projScale / aspect, p.y * projScale, 0.5, 1.0);
  }`,zd=75,ul=i=>He.proj==="plan"?1/Math.tan(i*Math.PI/360):1/Math.tan(i*Math.PI/720),Gd=`
  uniform float pano, az0, alt0, halfV;
  vec4 panoProj(vec3 w, out float ok) {
    vec3 d = normalize(w);
    float az = atan(d.x, -d.z), alt = asin(clamp(d.y, -1.0, 1.0));
    float da = az - az0; da = da - 6.28318530718 * floor((da + 3.14159265359) / 6.28318530718);
    ok = abs(da) < 3.08 ? 1.0 : -1.0;
    return vec4(da / (halfV * aspect), (alt - alt0) / halfV, 0.5, 1.0);
  }`,ll=new R;function hl(i){return ll.set(0,0,-1).transformDirection(i.matrixWorld),[Math.atan2(ll.x,-ll.z),Math.asin(Gt.clamp(ll.y,-1,1))]}var Hi=()=>He.proj==="pano",cl=new R;function Xn(i,e,t,n,r=[0,0]){if(He.proj==="pano"){let[o,c]=hl(e),l=e.fov*Math.PI/360,u=Math.hypot(i.x,i.y,i.z)||1,h=Math.atan2(i.x,-i.z)-o;if(h-=2*Math.PI*Math.floor((h+Math.PI)/(2*Math.PI)),Math.abs(h)>3.08)return null;let d=Math.asin(Gt.clamp(i.y/u,-1,1));return r[0]=(1+h/(l*e.aspect))/2*t,r[1]=(1-(d-c)/l)/2*n,r}cl.copy(i).applyMatrix4(e.matrixWorldInverse);let s=-cl.z;if(He.proj==="plan"?s<.05:s<D1)return null;let a=ul(e.fov)/(He.proj==="plan"?s:1+s);return r[0]=(1+cl.x*a/e.aspect)/2*t,r[1]=(1-cl.y*a)/2*n,r}function dl(i,e,t,n,r,s=new R){if(He.proj==="pano"){let[h,d]=hl(t),p=t.fov*Math.PI/360,m=h+(i/n*2-1)*p*t.aspect,y=Gt.clamp(d+(1-e/r*2)*p,-Math.PI/2,Math.PI/2);return s.set(Math.sin(m)*Math.cos(y),Math.sin(y),-Math.cos(m)*Math.cos(y))}let a=ul(t.fov),o=(i/n*2-1)*t.aspect/a,c=(1-e/r*2)/a,l=Math.hypot(o,c),u=He.proj==="plan"?Math.atan(l):2*Math.atan(l);return l<1e-9?s.set(0,0,-1):s.set(Math.sin(u)*o/l,Math.sin(u)*c/l,-Math.cos(u)),s.applyMatrix4(t.matrixWorld).normalize()}function Vd(i,e){let t=new Ko({antialias:!1,alpha:!1,preserveDrawingBuffer:!0});t.setClearColor(0);let n=t.domElement,r=new kr,s=new kr,a=new vn(1,1);a.scissorTest=!0;let o=new Uint8Array(4),c={dpr:{value:1},realistic:{value:1},bands:{value:new St},planets:{value:0},projScale:{value:1},aspect:{value:1},plan:{value:0},horizon:{value:0},limitMag:{value:99},pano:{value:0},az0:{value:0},alt0:{value:0},halfV:{value:1}},l=`
    uniform float dpr, realistic, planets, horizon, limitMag;
    uniform vec4 bands;
    ${Hd}
    ${Gd}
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
      ${Fd}
      gl_PointSize = dpr * size;
      lumValue = lum;
      hue = mix(vec3(1.0), tint, realistic);
      key = idColor;
      #ifdef PICKING
      gl_Position.z = clamp((m + 5.0) / 14.0, 0.0, 1.0) * gl_Position.w; // brighter stars win overlaps
      #endif
      float enabled = photometry.y < 4.0 ? bands[int(photometry.y)] : planets;
      if (ct < -0.2 || enabled < 0.5 || (horizon > 0.5 && world.y < 0.0) || m > limitMag) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    }`,u=`
    uniform float realistic;
    varying vec3 hue, key;
    varying float lumValue;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      float lum = lumValue;
      ${kd}
      if (v < 0.0078) discard;
      #ifdef PICKING
      gl_FragColor = vec4(key, 1.0);
      #else
      gl_FragColor = vec4(hue, v);
      #endif
    }`,h=new Et,d=new Float32Array(i*3),p=new Float32Array(i*2),m=new Float32Array(i*3),y=new Float32Array(i*3),f=new Float32Array(i);for(let w=0;w<i;w++){let O=w+1;y.set([(O&255)/255,(O>>8&255)/255,(O>>16&255)/255],w*3)}let g={position:[d,3],photometry:[p,2],tint:[m,3],idColor:[y,3],emph:[f,1]};for(let[w,[O,G]]of Object.entries(g))h.setAttribute(w,new $t(O,G));let v=new Br(h,new Zt({uniforms:c,vertexShader:l,fragmentShader:u,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ws})),x=new Br(h,new Zt({uniforms:c,vertexShader:l,fragmentShader:u,defines:{PICKING:1},depthFunc:Wr}));v.frustumCulled=x.frustumCulled=!1,v.renderOrder=2;let S=new On,A=new On;S.matrixAutoUpdate=A.matrixAutoUpdate=!1,S.add(v),A.add(x),r.add(S),s.add(A);let C=new Jt(e);C.wrapS=Ir,C.colorSpace=ci,C.minFilter=oi,C.generateMipmaps=!0;let D=new jt(new Ni(2,2),new Zt({uniforms:{panorama:{value:C},exposure:{value:1},mono:{value:0},projScale:c.projScale,aspect:c.aspect,plan:c.plan,camRot:{value:new Ze},frameInv:{value:new Ze},horizon:c.horizon,sunAlt:{value:-90},pano:c.pano,az0:c.az0,alt0:c.alt0,halfV:c.halfV},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 ndc; void main(){ ndc = position.xy; gl_Position = vec4(position.xy, 0.9, 1.0); }",fragmentShader:`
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
      }`}));D.frustumCulled=!1,D.renderOrder=0,r.add(D);let N=new Ne;return e.addEventListener("load",()=>{C.needsUpdate=!0}),e.naturalWidth&&(C.needsUpdate=!0),{canvas:n,name:"WebGL 2",buffers:{positions:d,photometry:p,tint:m,emph:f},commit(w){for(let O of w||Object.keys(g))h.attributes[O].needsUpdate=!0},setFrameRotation(w){N.copy(w)},resize(w,O){t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setSize(w,O,!1),a.setSize(n.width,n.height),c.dpr.value=t.getPixelRatio()},paint(w,O){c.realistic.value=+O.realistic,c.bands.value.fromArray(O.bits),c.planets.value=+O.planets,c.projScale.value=ul(w.fov),c.aspect.value=w.aspect,c.pano.value=He.proj==="pano"?1:0,c.plan.value=He.proj==="plan"?1:0,c.halfV.value=w.fov*Math.PI/360;{let[G,F]=hl(w);c.az0.value=G,c.alt0.value=F}D.material.uniforms.camRot.value.setFromMatrix4(w.matrixWorld),S.matrix.copy(He.matrix),A.matrix.copy(He.matrix),c.horizon.value=He.horizon?1:0,c.limitMag.value=He.limitMag,D.material.uniforms.sunAlt.value=O.sunAlt??-90,D.material.uniforms.frameInv.value.setFromMatrix4(new Ne().multiplyMatrices(He.matrix,N).invert()),D.visible=O.milky&&e.naturalWidth>0&&(O.realistic||O.milkySchema)||He.horizon||(O.sunAlt??-90)>-18,D.material.uniforms.exposure.value=(O.milky&&(O.realistic||O.milkySchema)?O.exposure:0)*(O.realistic?1:.55),D.material.uniforms.mono.value=O.realistic?0:1,t.render(r,w)},pick(w,O,G){let F=n.height-G-1;return a.scissor.set(O,F,1,1),t.setRenderTarget(a),t.render(s,w),t.readRenderTargetPixels(a,O,F,1,1,o),t.setRenderTarget(null),o[0]+(o[1]<<8)+(o[2]<<16)-1}}}function Xu(i,e){let t=document.createElement("canvas"),n=t.getContext("2d",{alpha:!1});if(!n)throw new Error("Canvas 2D unavailable");let r=document.createElement("canvas"),s=r.getContext("2d"),a=document.createElement("canvas"),o=a.getContext("2d"),c={positions:new Float32Array(i*3),photometry:new Float32Array(i*2),tint:new Float32Array(i*3),emph:new Float32Array(i)},l,u,h,d,p,m=new R,y=new R,f=new R,g=new R,v=new Ne,x=new Ne,S=(N,w,O)=>Math.max(w,Math.min(O,N)),A=[0,0];function C(N,w){return Xn(N,w,t.width,t.height,A)}function D(N,w){if(!e.naturalWidth||!(He.horizon||w.milky&&(w.realistic||w.milkySchema)))return;if(!d){let G=document.createElement("canvas");G.width=e.naturalWidth,G.height=e.naturalHeight;let F=G.getContext("2d",{willReadFrequently:!0});F.drawImage(e,0,0),d=F.getImageData(0,0,G.width,G.height)}let O=[w.ra,w.dec,w.fov,w.exposure,w.realistic,t.width,t.height,v.elements.join(),He.matrix.elements.join(),He.horizon,He.proj,Math.round(w.sunAlt??-90)].join("/");if(p!==O){p=O,x.copy(new Ne().multiplyMatrices(He.matrix,v)).invert();let G=h.data,F=w.exposure*(w.realistic?1:.55),ee=w.realistic?[.69,.75,.87]:[.8,.8,.8],X=w.milky&&(w.realistic||w.milkySchema)?1:0,j=Array.from({length:256},(H,Q)=>{let $=(Q/255)**1.7*F*1.6*X;return $=$/(.55+$),255*$*.62}),se=ee.map(H=>j.map(Q=>Q*(.65+.35*H))),ve=0;for(let H=0;H<h.height;H++)for(let Q=0;Q<h.width;Q++){dl((Q+.5)/h.width*t.width,(H+.5)/h.height*t.height,N,t.width,t.height,f);let $=f.y;if(f.applyMatrix4(x),He.horizon&&$<0){let be=Q+H&2?8:0;G[ve++]=22+be,G[ve++]=21+be,G[ve++]=19+be,G[ve++]=255;continue}let ue=.5-Math.atan2(-f.z,f.x)/(2*Math.PI),re=.5-Math.asin(S(f.y,-1,1))/Math.PI,te=S(Math.floor(re*d.height),0,d.height-1),he=(Math.floor(ue*d.width)%d.width+d.width)%d.width,K=4*(te*d.width+he);if(w.realistic){let be=Math.round(.3*d.data[K]+.5*d.data[K+1]+.2*d.data[K+2]);for(let ye=0;ye<3;ye++)G[ve++]=se[ye][be]}else{let be=j[Math.round(.3*d.data[K]+.5*d.data[K+1]+.2*d.data[K+2])]*.8;G[ve++]=be,G[ve++]=be,G[ve++]=be}G[ve++]=255}s.putImageData(h,0,0)}n.drawImage(r,0,0,t.width,t.height)}return{canvas:t,name:"Canvas 2D",buffers:c,commit(){},setFrameRotation(N){v.copy(N),p=null},resize(N,w){t.width=a.width=N,t.height=a.height=w,l=o.createImageData(N,w),u=new Uint32Array(N*w);let O=Math.min(1,340/Math.max(N,w));r.width=Math.max(1,Math.round(N*O)),r.height=Math.max(1,Math.round(w*O)),h=s.createImageData(r.width,r.height),p=null},paint(N,w){let{width:O,height:G}=t;n.fillStyle="#000",n.fillRect(0,0,O,G),D(N,w),N.getWorldDirection(y),u.fill(0);let F=l.data;F.fill(0);let ee=+w.realistic,{positions:X,photometry:j,tint:se,emph:ve}=c;for(let H=0;H<i;H++){let Q=j[H*2+1];if(!(Q===4?w.planets:w.bits[Q])||(g.set(X[H*3],X[H*3+1],X[H*3+2]).applyMatrix4(He.matrix),He.horizon&&g.y<0||j[H*2]>He.limitMag))continue;let $=C(g,N);if(!$)continue;let ue=$[0],re=$[1];if(ue<0||re<0||ue>=O||re>=G)continue;let{size:te,lum:he}=ju(j[H*2],ee,ve[H]),K=te/2,be=Math.min(O-1,Math.floor(ue+K)),ye=Math.min(G-1,Math.floor(re+K));for(let T=Math.max(0,Math.floor(re-K));T<=ye;T++)for(let _=Math.max(0,Math.floor(ue-K));_<=be;_++){let z=Math.hypot(_+.5-ue,T+.5-re)/K;if(z>1)continue;let B=Bd(z,he,ee);if(B<2/255)continue;let M=Math.round(255*B),E=T*O+_,k=E*4;for(let L=0;L<3;L++)F[k+L]=Math.min(255,F[k+L]+M*(ee?se[H*3+L]:1));F[k+3]=255,(!u[E]||j[H*2]<j[(u[E]-1)*2])&&(u[E]=H+1)}}o.putImageData(l,0,0),n.globalCompositeOperation="lighter",n.drawImage(a,0,0),n.globalCompositeOperation="source-over"},pick(N,w,O){return u[O*t.width+w]-1}}}var U1="http://www.w3.org/2000/svg",ft=(i,e={})=>{let t=document.createElementNS(U1,i);for(let[n,r]of Object.entries(e))t.setAttribute(n,r);return t},Wd={plein:"",tirets:"7 5",pointill\u00E9:"1.6 4.2"};function qd(i){let e=ft("defs"),t=ft("filter",{id:"softglow",x:"-20%",y:"-20%",width:"140%",height:"140%"});t.append(ft("feGaussianBlur",{stdDeviation:1.5})),e.append(t);let n=ft("linearGradient",{id:"iris",gradientUnits:"userSpaceOnUse",x1:0,y1:0,x2:900,y2:500});for(let[g,v]of[[0,"#ffffff"],[.3,"#efe8d4"],[.55,"#ffffff"],[.78,"#d8e3ee"],[1,"#ffffff"]])n.append(ft("stop",{offset:g,"stop-color":v}));e.append(n);let r=ft("linearGradient",{id:"ochre",gradientUnits:"userSpaceOnUse",x1:0,y1:0,x2:900,y2:500});for(let[g,v]of[[0,"#d9b57a"],[.5,"#f0dcb0"],[1,"#c9a46a"]])r.append(ft("stop",{offset:g,"stop-color":v}));e.append(r);let s=ft("g",{class:"layers"}),a=ft("g",{class:"marks"});i.append(e,s,a);let o=new R,c=new R,l=new R,u=new R,h=new R,d=performance.now(),p=matchMedia("(prefers-reduced-motion: reduce)").matches;function m(g,v,x,S){return Xn(g,v,x,S,[0,0])}function y(g,v,x,S,A){if(l.set(g[v*3],g[v*3+1],g[v*3+2]).applyMatrix4(He.matrix),!Hi()&&l.dot(u)<=.02||He.horizon&&l.y<0)return null;let C=m(l,x,S,A);return!C||C[0]<-40||C[1]<-40||C[0]>S+40||C[1]>A+40?null:C}function f(g,v,x,S,A,C,D,N){o.set(g[v*3],g[v*3+1],g[v*3+2]),c.set(g[x*3],g[x*3+1],g[x*3+2]);let w=o.angleTo(c);if(w<1e-6||w>Math.PI-1e-4)return"";let O=$=>!(!Hi()&&$.dot(u)<.06||He.horizon&&$.y<0);l.copy(o).applyMatrix4(He.matrix);let G=O(l)?m(l,S,A,C):null;l.copy(c).applyMatrix4(He.matrix);let F=O(l)?m(l,S,A,C):null;if(G&&F&&Math.abs(G[0]-F[0])<A*.5&&w<Math.PI/2){let $=Math.hypot(F[0]-G[0],F[1]-G[1]);if($<=D+N+.5)return"";let ue=(F[0]-G[0])/$,re=(F[1]-G[1])/$;return`M${(G[0]+ue*D).toFixed(1)} ${(G[1]+re*D).toFixed(1)}L${(F[0]-ue*N).toFixed(1)} ${(F[1]-re*N).toFixed(1)}`}let ee=Math.max(2,Math.ceil(w/(Math.PI/120))),X=Math.sin(w),j=[];for(let $=0;$<=ee;$++){let ue=$/ee;if(l.copy(o).multiplyScalar(Math.sin((1-ue)*w)/X).addScaledVector(c,Math.sin(ue*w)/X).applyMatrix4(He.matrix),!Hi()&&l.dot(u)<.06||He.horizon&&l.y<0){j.push(null);continue}j.push(m(l,S,A,C)||null)}let se=($,ue)=>{let re=ue;for(;$.length>=2&&re>0&&$[0]&&$[1];){let te=Math.hypot($[1][0]-$[0][0],$[1][1]-$[0][1]);if(te<=re)$.shift(),re-=te;else{let he=re/te;$[0]=[$[0][0]+($[1][0]-$[0][0])*he,$[0][1]+($[1][1]-$[0][1])*he],re=0}}};j[0]&&se(j,D),j[j.length-1]&&(j.reverse(),se(j,N),j.reverse());let ve="",H=!1,Q=null;for(let $ of j){if(!$){H=!1;continue}H&&Q&&Math.abs($[0]-Q[0])>A*.5&&(H=!1),Q=$,ve+=(H?"L":"M")+$[0].toFixed(1)+" "+$[1].toFixed(1),H=!0}return ve}return{render({camera:g,w:v,h:x,layers:S,positions:A,photometry:C,realistic:D,marker:N=-1,anchor:w=-1,candidate:O=-1,pointer:G=null,drawing:F=!1,names:ee,ghostPositions:X=null,horizon:j=!1,sun:se=null,playheads:ve=[]}){g.getWorldDirection(u),n.setAttribute("x2",v),n.setAttribute("y2",x),r.setAttribute("x2",v),r.setAttribute("y2",x);let H=(performance.now()-d)/1e3;p||n.setAttribute("gradientTransform",`translate(${(Math.sin(H/7)*.25*v).toFixed(1)} 0)`),s.replaceChildren();let Q=re=>Bi(C[re*2],D,1)+2.5;S.forEach((re,te)=>{if(!re.visible||!re.edges.length)return;let he=re.tone==="meso",K=ft("g",{class:"layer"+(re.active?" active":"")+(he?" meso":""),"data-style":re.style});if(X&&re.type==="editorial"){let _="";for(let[z,B]of re.edges)_+=f(X,z,B,g,v,x,2,2);_&&K.append(ft("path",{class:"ghost",d:_}))}let be="";for(let[_,z]of re.edges)be+=f(A,_,z,g,v,x,Q(_),Q(z));if(!be)return;let ye=p?1:.8+.2*Math.sin(H/3.3+te*1.7),T=(re.active?.22:.13)*ye;he?K.append(ft("path",{class:"edge",d:be,"stroke-width":.9,"stroke-dasharray":Wd[re.style]||"",stroke:D?"url(#ochre)":"#d9b57a",opacity:.5})):(K.append(ft("path",{class:"glow",d:be,"stroke-width":5,opacity:T.toFixed(3),filter:"url(#softglow)"})),K.append(ft("path",{class:"edge",d:be,"stroke-width":D?1.1:1.25,"stroke-dasharray":Wd[re.style]||"",stroke:D&&re.iris!==!1?"url(#iris)":"#ffffff",opacity:re.active?.86:D?.64:.78}))),s.append(K)});for(let re of ve){if(l.copy(re.q).applyMatrix4(He.matrix),!Hi()&&l.dot(u)<=.02||He.horizon&&l.y<0)continue;let te=m(l,g,v,x);if(!te)continue;let he=Math.max(.25,Math.min(1,re.level)).toFixed(2);s.append(ft("circle",{class:"playhead halo",cx:te[0].toFixed(1),cy:te[1].toFixed(1),r:(6+9*re.pulse).toFixed(1),opacity:(he*(.25+.5*re.pulse)).toFixed(2)})),s.append(ft("circle",{class:"playhead",cx:te[0].toFixed(1),cy:te[1].toFixed(1),r:(2.4+1.6*re.pulse).toFixed(1),opacity:he}))}for(let re of S){if(!re.visible||!re.label||!re.verts||!re.verts.length)continue;let te=0,he=0,K=-1/0,be=0;for(let _ of re.verts){let z=y(A,_,g,v,x);z&&(te+=z[0],he++,K=Math.max(K,z[1]),be=Math.max(be,Bi(C[_*2],D,1)))}if(!he)continue;let ye=ft("g",{class:"figLabel"+(re.tone==="meso"?" meso":""),transform:`translate(${(te/he).toFixed(1)} ${(K+be+16).toFixed(1)})`}),T=ft("text",{x:0,y:0,"text-anchor":"middle"});T.textContent=re.label,ye.append(T),s.append(ye)}if(a.replaceChildren(),j){let re=he=>!Hi()&&he.dot(u)<=.02?null:Xn(he,g,v,x,[0,0]);for(let[he,K]of[[0,"N"],[90,"E"],[180,"S"],[270,"O"]]){let be=new R(Math.sin(he*Math.PI/180),.012,-Math.cos(he*Math.PI/180)),ye=re(be);if(!ye||ye[0]<-20||ye[0]>v+20||ye[1]<-20||ye[1]>x+20)continue;let T=ft("text",{class:"cardinal",x:ye[0].toFixed(1),y:ye[1].toFixed(1),"text-anchor":"middle"});T.textContent=K,a.append(T)}let te=re(new R(0,1,0));if(te){a.append(ft("circle",{class:"zenith",cx:te[0],cy:te[1],r:5}));let he=ft("text",{class:"cardinal",x:te[0]+10,y:te[1]+4});he.textContent="Z",a.append(he)}if(se&&se.alt>-1.5){let he=re(se.vector);he&&(a.append(ft("circle",{class:"sun",cx:he[0],cy:he[1],r:9})),a.append($(he,"Soleil (sc\xE9nario)","sunTag")))}}function $(re,te,he){let K=ft("g",{class:"tag "+he,transform:`translate(${re[0].toFixed(1)} ${re[1].toFixed(1)})`}),be=ft("text",{x:14,y:-10});return be.textContent=te,K.append(be),K}if(N>=0){let re=y(A,N,g,v,x);re&&a.append(ft("circle",{class:"marker",cx:re[0],cy:re[1],r:(Bi(C[N*2],D,1)+5).toFixed(1)}))}let ue=null;if(w>=0&&(ue=y(A,w,g,v,x),ue&&(a.append(ft("circle",{class:"anchor",cx:ue[0],cy:ue[1],r:(Bi(C[w*2],D,1)+6).toFixed(1)})),a.append($(ue,ee(w),"anchorTag")))),F&&O>=0&&O!==w){let re=y(A,O,g,v,x);re&&(a.append(ft("circle",{class:"candidate",cx:re[0],cy:re[1],r:(Bi(C[O*2],D,1)+4).toFixed(1)})),a.append($(re,ee(O),"candTag"))),ue&&re&&a.append(ft("line",{class:"guide",x1:ue[0],y1:ue[1],x2:re[0],y2:re[1]}))}else F&&ue&&G&&a.append(ft("line",{class:"guide faint",x1:ue[0],y1:ue[1],x2:G[0],y2:G[1]}))}}}function N1(i){if(i.dataset.enhanced)return;i.dataset.enhanced="true";let e=document.createElement("div");e.className="menu";let t=document.createElement("button");t.type="button",t.className="menuBtn",t.setAttribute("aria-haspopup","listbox"),t.setAttribute("aria-expanded","false");let n=document.createElement("span");n.className="menuLabel",t.append(n);let r=document.createElement("ul");r.className="menuList",r.setAttribute("role","listbox"),r.hidden=!0,i.parentNode.insertBefore(e,i),e.append(i,t,r),i.classList.add("menuNative"),t.setAttribute("aria-label",i.getAttribute("aria-label")||"");let s=[];function a(){r.replaceChildren(),s=[];let h=d=>{let p=document.createElement("li");p.setAttribute("role","option"),p.dataset.value=d.value,p.textContent=d.textContent,p.tabIndex=-1,d.disabled&&p.setAttribute("aria-disabled","true"),p.setAttribute("aria-selected",String(d.selected)),p.addEventListener("click",()=>{d.disabled||(i.value=d.value,i.dispatchEvent(new Event("change",{bubbles:!0})),l(),t.focus())}),r.append(p),s.push(p)};for(let d of i.children)if(d.tagName==="OPTGROUP"){let p=document.createElement("li");p.className="menuGroup",p.textContent=d.label,r.append(p);for(let m of d.children)h(m)}else h(d);o()}function o(){let h=i.selectedOptions[0];n.textContent=h?h.textContent:"",t.classList.toggle("placeholder",!!(h&&h.disabled));for(let d of s)d.setAttribute("aria-selected",String(d.dataset.value===i.value&&!(h&&h.disabled&&d.dataset.value==="")));e.hidden=i.hidden,t.disabled=i.disabled}function c(){if(t.disabled)return;a(),r.hidden=!1,t.setAttribute("aria-expanded","true");let h=s.find(d=>d.getAttribute("aria-selected")==="true")||s[0];h&&h.focus(),document.addEventListener("pointerdown",u,!0)}function l(){r.hidden=!0,t.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",u,!0)}function u(h){e.contains(h.target)||l()}return t.addEventListener("click",()=>r.hidden?c():l()),t.addEventListener("keydown",h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),c())}),r.addEventListener("keydown",h=>{let d=s.indexOf(document.activeElement);h.key==="ArrowDown"?(h.preventDefault(),(s[d+1]||s[0]).focus()):h.key==="ArrowUp"?(h.preventDefault(),(s[d-1]||s[s.length-1]).focus()):h.key==="Enter"||h.key===" "?(h.preventDefault(),document.activeElement.click()):(h.key==="Escape"||h.key==="Tab")&&(l(),t.focus())}),i.addEventListener("change",o),i.addEventListener("sync",o),new MutationObserver(()=>{a()}).observe(i,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","disabled","selected"]}),a(),{sync:o,build:a}}function jd(i=document){i.querySelectorAll("select:not([data-enhanced])").forEach(N1)}function zi(i=document){i.querySelectorAll("select[data-enhanced]").forEach(e=>e.dispatchEvent(new Event("sync")))}function Xd({engine:i,camera:e,count:t,buffers:n,state:r,isEnabled:s}){let a=new R,o=new R,c=new R;function l(h,d){let p=i.canvas;return[Math.floor(h*p.width/p.clientWidth),Math.floor(d*p.height/p.clientHeight)]}function u(h,d,p){let{positions:m}=n;if(a.set(m[h*3],m[h*3+1],m[h*3+2]).applyMatrix4(He.matrix),!Hi()&&a.dot(o)<=0||He.horizon&&a.y<0||n.photometry[h*2]>He.limitMag)return null;let y=Xn(a,e,d,p,[0,0]);return!y||y[0]<-.1*d||y[0]>1.1*d||y[1]<-.1*p||y[1]>1.1*p?null:y}return{screenXY(h){return e.getWorldDirection(o),u(h,i.canvas.clientWidth,i.canvas.clientHeight)},pick([h,d],p,{exclude:m=-1,starsOnly:y=!1}={}){let f=i.canvas.clientWidth,g=i.canvas.clientHeight;if(h<0||d<0||h>=f||d>=g)return{index:-1,direct:!1,candidates:[]};e.getWorldDirection(o);let[v,x]=l(h,d),S=i.pick(e,v,x);S>=0&&(!s(S)||S===m||y&&n.photometry[S*2+1]===4)&&(S=-1);let A=[],C=p*p,{photometry:D,emph:N}=n;for(let w=0;w<t;w++){if(!s(w)||w===m||y&&D[w*2+1]===4)continue;let O=u(w,f,g);if(!O)continue;let G=O[0]-h,F=O[1]-d,ee=G*G+F*F;if(ee>C+400)continue;let X=Math.sqrt(ee),j=Bi(D[w*2],r.realistic,N[w]);X>p+j||A.push({index:w,d:X,score:X-.9*j})}if(A.sort((w,O)=>w.score-O.score||w.d-O.d),S>=0){let w=A.findIndex(O=>O.index===S);return w>0?A.unshift(...A.splice(w,1)):w<0&&A.unshift({index:S,d:0,score:-1}),{index:S,direct:!0,candidates:A}}return{index:A.length?A[0].index:-1,direct:!1,candidates:A}}}}var ia=[{key:"ori",title:"Orion",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[84,-1,40],chains:[["HIP 25336","HIP 25930","HIP 24436","HIP 27366","HIP 26727","HIP 27989","HIP 25336"],["HIP 25930","HIP 26311","HIP 26727"],["HIP 25336","HIP 26207","HIP 27989"]],note:"\xC9paules, ceinture, pieds, t\xEAte (Meissa). Figure moderne simplifi\xE9e."},{key:"uma",title:"Grande Ourse \xB7 Grand Chariot",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[183,57,48],chains:[["HIP 67301","HIP 65378","HIP 62956","HIP 59774","HIP 54061","HIP 53910","HIP 58001","HIP 59774"]],note:"Ast\xE9risme du Chariot : sept \xE9toiles. Dubhe et Alkaid ne font pas partie du groupe mobile."},{key:"cas",title:"Cassiop\xE9e",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[14,60,36],chains:[["HIP 746","HIP 3179","HIP 4427","HIP 6686","HIP 8886"]],note:"Le W."},{key:"cyg",title:"Cygne \xB7 Croix du Nord",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[305,42,52],chains:[["HIP 102098","HIP 100453","HIP 95947"],["HIP 97165","HIP 100453","HIP 102488"]],note:"Deneb, Sadr, Albireo ; \u03B4 et \u03B5 Cyg."},{key:"lyr",title:"Lyre",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[283,37,24],chains:[["HIP 91262","HIP 91971","HIP 92420","HIP 93194","HIP 92791","HIP 91971"]],note:"V\xE9ga et le petit parall\xE9logramme."},{key:"aql",title:"Aigle",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[297,7,30],chains:[["HIP 97278","HIP 97649","HIP 98036"]],note:"Alta\xEFr encadr\xE9e par Tarazed et Alshain."},{key:"sco",title:"Scorpion",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[252,-32,44],chains:[["HIP 78820","HIP 78401","HIP 78265"],["HIP 78401","HIP 80112","HIP 80763","HIP 81266","HIP 82396","HIP 82514","HIP 82729","HIP 84143","HIP 86228","HIP 87073","HIP 86670","HIP 85927","HIP 85696"]],note:"Pinces, Antar\xE8s, queue jusqu\u2019\xE0 Shaula."},{key:"leo",title:"Lion",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[160,15,42],chains:[["HIP 49669","HIP 49583","HIP 50583","HIP 50335","HIP 48455","HIP 47908"],["HIP 49669","HIP 54879","HIP 57632","HIP 54872","HIP 50583"]],note:"Faucille et triangle arri\xE8re."},{key:"crux",title:"Croix du Sud",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[187,-60,37],chains:[["HIP 60718","HIP 61084"],["HIP 59747","HIP 62434"]],note:"Deux segments crois\xE9s."},{key:"plei",title:"Pl\xE9iades (ast\xE9risme)",collection:"actuel",status:"amas \xB7 ast\xE9risme",view:[56.75,24.12,12],chains:[["HIP 17499","HIP 17531","HIP 17573","HIP 17702","HIP 17847","HIP 17851"],["HIP 17573","HIP 17608","HIP 17702"]],note:"Amas ouvert li\xE9 : se d\xE9place en bloc, ne se d\xE9forme pas en temps profond."},{key:"ari",title:"B\xE9lier",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[32,20,30],chains:[["HIP 13209","HIP 9884","HIP 8903","HIP 8832"]],note:"Hamal, Sheratan, Mesarthim, Bharani."},{key:"tau",title:"Taureau",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[68,18,40],chains:[["HIP 25428","HIP 20889","HIP 20455","HIP 20205","HIP 18724","HIP 16083"],["HIP 26451","HIP 21421","HIP 20894","HIP 20205"]],note:"Les Hyades en V, les cornes jusqu\u2019\xE0 Elnath et Tianguan."},{key:"gem",title:"G\xE9meaux",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[105,25,36],chains:[["HIP 37826","HIP 36962","HIP 35550","HIP 31681"],["HIP 36850","HIP 34693","HIP 32246","HIP 30343","HIP 29655"],["HIP 35550","HIP 34088","HIP 32362"],["HIP 36850","HIP 37826"]],note:"Castor et Pollux, deux corps parall\xE8les."},{key:"cnc",title:"Cancer",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[130,18,30],chains:[["HIP 44066","HIP 42911","HIP 40526"],["HIP 42911","HIP 42806","HIP 43103"]],note:"Les \xC2nes autour de la Cr\xE8che."},{key:"vir",title:"Vierge",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[195,-4,44],chains:[["HIP 65474","HIP 61941","HIP 60129","HIP 57757"],["HIP 61941","HIP 63090","HIP 63608"],["HIP 65474","HIP 66249","HIP 69701"]],note:"Spica, Porrima, Vindemiatrix."},{key:"lib",title:"Balance",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[228,-15,30],chains:[["HIP 72622","HIP 74785","HIP 76333","HIP 72622"],["HIP 72622","HIP 73714"]],note:"Les deux Zuben."},{key:"sgr",title:"Sagittaire \xB7 Th\xE9i\xE8re",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[283,-27,36],chains:[["HIP 88635","HIP 89931","HIP 90185","HIP 93506","HIP 92041","HIP 89931"],["HIP 92041","HIP 92855","HIP 93864","HIP 93506"],["HIP 90496","HIP 89931"],["HIP 92855","HIP 94141"]],note:"Ast\xE9risme de la Th\xE9i\xE8re."},{key:"cap",title:"Capricorne",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[316,-18,34],chains:[["HIP 100064","HIP 100345","HIP 102485","HIP 102978","HIP 105515","HIP 107556","HIP 106985","HIP 104139","HIP 100064"]],note:"Le triangle du Capricorne."},{key:"aqr",title:"Verseau",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[335,-8,44],chains:[["HIP 102618","HIP 106278","HIP 109074","HIP 110395","HIP 110960","HIP 110672"],["HIP 110960","HIP 111497","HIP 109074"],["HIP 110395","HIP 112961","HIP 113136"]],note:"Le Y de la cruche (Sadachbia, \u03B6, \u03B7, \u03C0)."},{key:"psc",title:"Poissons",zodiac:!0,collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[10,10,52],chains:[["HIP 114971","HIP 115738","HIP 116928","HIP 116771","HIP 115830","HIP 114971"],["HIP 116928","HIP 118268","HIP 3786","HIP 4906","HIP 5737","HIP 7007","HIP 7884","HIP 9487"],["HIP 9487","HIP 8198","HIP 7097"]],note:"Cercle du poisson ouest, cordon jusqu\u2019\xE0 Alrescha, poisson nord."},{key:"aur",title:"Cocher",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[85,42,34],chains:[["HIP 24608","HIP 28360","HIP 28380","HIP 25428","HIP 23015","HIP 23416","HIP 24608"]],note:"Hexagone de Capella ; Elnath partag\xE9e avec le Taureau."},{key:"per",title:"Pers\xE9e",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[52,45,36],chains:[["HIP 13268","HIP 14328","HIP 15863","HIP 17358","HIP 18246","HIP 18614"],["HIP 15863","HIP 14668","HIP 14576","HIP 14354"]],note:"Mirfak et Algol."},{key:"boo",title:"Bouvier",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[218,30,40],chains:[["HIP 69673","HIP 72105","HIP 74666","HIP 73555","HIP 71075","HIP 71053","HIP 69673"],["HIP 69673","HIP 67927"],["HIP 69673","HIP 71795"]],note:"Le cerf-volant d\u2019Arcturus."},{key:"peg",title:"P\xE9gase \xB7 Grand Carr\xE9",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[350,20,44],chains:[["HIP 113963","HIP 113881","HIP 677","HIP 1067","HIP 113963"],["HIP 113963","HIP 112029","HIP 109427","HIP 107315"],["HIP 113881","HIP 112158"]],note:"Carr\xE9 avec Alpheratz (\u03B1 And), cou jusqu\u2019\xE0 Enif."},{key:"and",title:"Androm\xE8de",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[12,36,36],chains:[["HIP 677","HIP 3092","HIP 5447","HIP 9640"]],note:"Alpheratz, Mirach, Almach."},{key:"tri",title:"Triangle",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[31,32,20],chains:[["HIP 8796","HIP 10064","HIP 10670","HIP 8796"]],note:""},{key:"crv",title:"Corbeau",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[187,-18,26],chains:[["HIP 59803","HIP 60965","HIP 61359","HIP 59316","HIP 59803"],["HIP 59316","HIP 59199"]],note:"Quadrilat\xE8re."},{key:"umi",title:"Petite Ourse",collection:"actuel",status:"trac\xE9 \xE9ditorial",view:[220,78,36],chains:[["HIP 11767","HIP 85822","HIP 82080","HIP 77055","HIP 72607","HIP 75097","HIP 79822","HIP 77055"]],note:"Polaris au bout du manche (aujourd\u2019hui seulement : \xE0 36 ka Polaris est loin du p\xF4le)."}],pl=[{key:"bab-sipa",mirror:"ori",title:"MUL.SIPA.ZI.AN.NA \xB7 le Fid\xE8le Berger d\u2019Anu",short:"SIPA.ZI.AN.NA",collection:"mesopotamie",status:"identification textuelle (Orion)",view:[84,-1,40],vertices:["HIP 27989","HIP 25336","HIP 24436","HIP 27366","HIP 26727","HIP 26311","HIP 25930","HIP 26207"],source:"HP89 I i 45 ; r\xE9gion moderne Orion"},{key:"bab-mulmul",mirror:"plei",title:"MUL.MUL \xB7 les \xC9toiles",short:"MUL.MUL",collection:"mesopotamie",status:"identification robuste (Pl\xE9iades)",view:[56.75,24.12,12],vertices:["HIP 17702","HIP 17847","HIP 17851","HIP 17608","HIP 17573","HIP 17499","HIP 17531","HIP 17489","HIP 17579"],source:"HP89 I i 43"},{key:"bab-margidda",mirror:"uma",title:"MUL.MAR.G\xCDD.DA \xB7 le Chariot",short:"MAR.G\xCDD.DA",collection:"mesopotamie",status:"identification robuste (Grande Ourse)",view:[183,57,48],vertices:["HIP 67301","HIP 65378","HIP 62956","HIP 59774","HIP 54061","HIP 53910","HIP 58001"],source:"HP89"},{key:"bab-girtab",mirror:"sco",title:"MUL.G\xCDR.TAB \xB7 le Scorpion",short:"G\xCDR.TAB",collection:"mesopotamie",status:"identification robuste (Scorpion) ; Antar\xE8s = GABA G\xCDR.TAB",view:[252,-32,44],vertices:["HIP 78820","HIP 78401","HIP 78265","HIP 80112","HIP 80763","HIP 81266","HIP 82396","HIP 82514","HIP 82729","HIP 84143","HIP 86228","HIP 87073","HIP 86670","HIP 85927","HIP 85696"],source:"HP89 I ii 29"},{key:"bab-urgula",mirror:"leo",title:"MUL.UR.GU.LA \xB7 le Lion",short:"UR.GU.LA",collection:"mesopotamie",status:"identification robuste (Lion) ; R\xE9gulus = LUGAL",view:[160,15,42],vertices:["HIP 49669","HIP 49583","HIP 50583","HIP 50335","HIP 48455","HIP 47908","HIP 54879","HIP 57632","HIP 54872"],source:"HP89 I i 10"},{key:"bab-mastabba",mirror:"gem",title:"MUL.MA\u0160.TAB.BA.GAL.GAL \xB7 les Grands Jumeaux",short:"MA\u0160.TAB.BA.GAL.GAL",collection:"mesopotamie",status:"identification robuste (Castor, Pollux)",view:[113,28,30],vertices:["HIP 36850","HIP 37826"],source:"HP89 I i 7"},{key:"bab-kaksisa",title:"MUL.KAK.SI.S\xC1 \xB7 la Fl\xE8che",short:"KAK.SI.S\xC1",collection:"mesopotamie",status:"identification robuste (Sirius)",view:[101.3,-16.7,36],vertices:["HIP 32349"],source:"HP89 I ii 5"},{key:"bab-ban",chains:[["HIP 35415","HIP 34444","HIP 33856","HIP 33579"]],title:"MUL.BAN \xB7 l\u2019Arc",short:"BAN",collection:"mesopotamie",status:"identification courante (\u03C4, \u03B4, \u03C3, \u03B5 CMa)",view:[105,-27,30],vertices:["HIP 35415","HIP 34444","HIP 33856","HIP 33579"],source:"HP89 I ii 6"},{key:"bab-iku",mirror:"peg",title:"MUL.IKU \xB7 le Champ",short:"IKU",collection:"mesopotamie",status:"identification robuste (Carr\xE9 de P\xE9gase)",view:[357,20,40],vertices:["HIP 113963","HIP 113881","HIP 1067","HIP 677"],source:"HP89 I i 1\u20132"},{key:"bab-apin",mirror:"tri",chains:[["HIP 10670","HIP 9640"]],title:"MUL.APIN \xB7 la Charrue",short:"APIN",collection:"mesopotamie",status:"identification robuste (Triangle + \u03B3 And)",view:[28,32,26],vertices:["HIP 8796","HIP 10064","HIP 10670","HIP 9640"],source:"HP89 I i 1"},{key:"bab-uz",mirror:"lyr",title:"MUL.\xD9Z \xB7 la Ch\xE8vre",short:"\xD9Z",collection:"mesopotamie",status:"identification robuste (Lyre, V\xE9ga)",view:[283,37,24],vertices:["HIP 91262","HIP 91971","HIP 92420","HIP 93194","HIP 92791"],source:"HP89 I i 23"},{key:"bab-supa",title:"MUL.\u0160U.PA",short:"\u0160U.PA",collection:"mesopotamie",status:"identification robuste (Arcturus)",view:[214,19,36],vertices:["HIP 69673"],source:"HP89 I i 11"},{key:"bab-uga",mirror:"crv",title:"MUL.UGA.MU\u0160EN \xB7 le Corbeau",short:"UGA",collection:"mesopotamie",status:"identification robuste (Corbeau)",view:[187,-18,28],vertices:["HIP 59803","HIP 61359","HIP 60965","HIP 59316","HIP 59199"],source:"HP89"},{key:"bab-ku6",title:"MUL.KU\u2086 \xB7 le Poisson",short:"KU\u2086",collection:"mesopotamie",status:"identification courante (Fomalhaut)",view:[344,-30,36],vertices:["HIP 113368"],source:"HP89 I ii 15"},{key:"bab-nunki",title:"MUL.NUN.KI \xB7 l\u2019\xE9toile d\u2019Eridu",short:"NUN.KI",collection:"mesopotamie",status:"identification courante (Canopus)",view:[96,-52.7,36],vertices:["HIP 30438"],source:"HP89 ; Koch-Westenholz 1995"},{key:"bab-gu4",mirror:"tau",title:"MUL.GU\u2084.AN.NA \xB7 le Taureau du Ciel",short:"GU\u2084.AN.NA",collection:"mesopotamie",status:"identification robuste (Taureau) ; Hyades = is l\xEA",view:[68,18,40],vertices:["HIP 21421","HIP 20889","HIP 20455","HIP 20205","HIP 20894","HIP 25428","HIP 26451"],source:"HP89 I i 44"},{key:"bab-shugi",mirror:"per",title:"MUL.\u0160U.GI \xB7 le Vieillard",short:"\u0160U.GI",collection:"mesopotamie",status:"identification robuste (Pers\xE9e)",view:[52,45,36],vertices:["HIP 15863","HIP 14576","HIP 13268","HIP 14328","HIP 17358","HIP 18246","HIP 18614"],source:"HP89"},{key:"bab-gam",mirror:"aur",title:"MUL.G\xC0M \xB7 le B\xE2ton courbe",short:"G\xC0M",collection:"mesopotamie",status:"identification robuste (Cocher, Capella)",view:[85,42,34],vertices:["HIP 24608","HIP 28360","HIP 28380","HIP 23015","HIP 23416"],source:"HP89"},{key:"bab-allul",mirror:"cnc",title:"MUL.AL.LUL \xB7 le Crabe",short:"AL.LUL",collection:"mesopotamie",status:"identification robuste (Cancer)",view:[130,18,30],vertices:["HIP 44066","HIP 42911","HIP 42806","HIP 40526","HIP 43103"],source:"HP89"},{key:"bab-absin",mirror:"vir",title:"MUL.AB.S\xCDN \xB7 le Sillon",short:"AB.S\xCDN",collection:"mesopotamie",status:"identification robuste (Vierge, Spica)",view:[195,-4,44],vertices:["HIP 65474","HIP 61941","HIP 60129","HIP 57757","HIP 63090","HIP 63608","HIP 66249","HIP 69701"],source:"HP89 I i 20"},{key:"bab-zibanitu",mirror:"lib",title:"MUL.ZI.BA.AN.NA \xB7 la Balance",short:"ZI.BA.AN.NA",collection:"mesopotamie",status:"identification robuste (Balance)",view:[228,-15,30],vertices:["HIP 72622","HIP 74785","HIP 76333","HIP 73714"],source:"HP89"},{key:"bab-pabilsag",mirror:"sgr",title:"MUL.PA.BIL.SAG \xB7 Pabilsag",short:"PA.BIL.SAG",collection:"mesopotamie",status:"identification robuste (Sagittaire)",view:[283,-27,36],vertices:["HIP 88635","HIP 89931","HIP 90185","HIP 93506","HIP 92041","HIP 92855","HIP 93864","HIP 90496","HIP 94141"],source:"HP89"},{key:"bab-suhurmash",mirror:"cap",title:"MUL.SU\u1E2AUR.M\xC1\u0160 \xB7 la Ch\xE8vre-Poisson",short:"SU\u1E2AUR.M\xC1\u0160",collection:"mesopotamie",status:"identification robuste (Capricorne)",view:[316,-18,34],vertices:["HIP 100064","HIP 100345","HIP 102485","HIP 102978","HIP 105515","HIP 107556","HIP 106985","HIP 104139"],source:"HP89"},{key:"bab-gula",mirror:"aqr",title:"MUL.GU.LA \xB7 le Grand",short:"GU.LA",collection:"mesopotamie",status:"identification robuste (Verseau)",view:[335,-8,44],vertices:["HIP 102618","HIP 106278","HIP 109074","HIP 110395","HIP 110960","HIP 110672","HIP 111497","HIP 112961","HIP 113136"],source:"HP89"},{key:"bab-kunmes",mirror:"psc",title:"MUL.KUN.ME\u0160 \xB7 les Queues (Hirondelle + Anun\u012Btu)",short:"KUN.ME\u0160",collection:"mesopotamie",status:"identification courante (Poissons ; SIM.MA\u1E2A au sud-ouest, Anun\u012Btu au nord-est)",view:[10,10,52],vertices:["HIP 114971","HIP 115738","HIP 116928","HIP 116771","HIP 115830","HIP 118268","HIP 3786","HIP 4906","HIP 5737","HIP 7007","HIP 7884","HIP 9487","HIP 8198","HIP 7097"],source:"HP89"},{key:"bab-hunga",mirror:"ari",title:"MUL.L\xDA.\u1E2AUN.G\xC1 \xB7 le Journalier",short:"L\xDA.\u1E2AUN.G\xC1",collection:"mesopotamie",status:"identification robuste (B\xE9lier)",view:[32,20,30],vertices:["HIP 9884","HIP 8903","HIP 8832","HIP 13209"],source:"HP89"},{key:"bab-margidda-anna",mirror:"umi",title:"MUL.MAR.G\xCDD.DA.AN.NA \xB7 le Chariot du Ciel",short:"MAR.G\xCDD.DA.AN.NA",collection:"mesopotamie",status:"identification courante (Petite Ourse)",view:[220,78,36],vertices:["HIP 11767","HIP 85822","HIP 82080","HIP 77055","HIP 72607","HIP 75097","HIP 79822"],source:"HP89"},{key:"bab-eru",mirror:"aql",title:"MUL.TI\u2088.MU\u0160EN \xB7 l\u2019Aigle",short:"TI\u2088.MU\u0160EN",collection:"mesopotamie",status:"identification courante (Aigle, Alta\xEFr)",view:[297,7,30],vertices:["HIP 97649","HIP 97278","HIP 98036"],source:"HP89 I ii 10"},{key:"bab-udkaduha",mirror:"cyg",title:"MUL.UD.KA.DU\u1E2A.A \xB7 la Panth\xE8re",short:"UD.KA.DU\u1E2A.A",collection:"mesopotamie",status:"identification discut\xE9e (Cygne et partie de C\xE9ph\xE9e)",view:[305,42,52],vertices:["HIP 102098","HIP 100453","HIP 95947","HIP 97165","HIP 102488"],source:"HP89 ; Parpola 1993"}],Yu={actuel:"Actuel \xB7 trac\xE9s \xE9ditoriaux",mesopotamie:"M\xE9sopotamie \xB7 MUL.APIN (identifications textuelles)"},ml=["plein","tirets","pointill\xE9"];function Yd({catalogVersion:i,scene:e,layers:t,userNames:n,view:r}){return{schemaVersion:"0.2",app:"paleo-astro-phone v3",exportedAt:new Date().toISOString(),catalogVersion:i,sceneContext:{epochYear:e.year,epochLabel:e.label,convention:e.convention,frame:e.frame,culture:e.culture,view:r,note:e.year!=="now"?"projection r\xE9trospective : figures modernes projet\xE9es sur un ciel calcul\xE9":void 0},layers:t.map(s=>({id:s.id,type:s.type,title:s.title,style:s.style,visible:s.visible,status:s.status,source:s.source,collection:s.collection,label:s.label,vertices:s.vertexIds,edges:s.edgeIds,sound:s.sound||void 0,unresolved:s.unresolved?.length?s.unresolved:void 0})),userNames:n||{}}}function Jd(i){let e;try{e=JSON.parse(i)}catch{throw new Error("Fichier illisible : JSON invalide.")}if(!e||typeof e!="object"||!Array.isArray(e.layers))throw new Error("Fichier .paleo sans calques.");if(String(e.schemaVersion||"").split(".")[0]!=="0")throw new Error("Version de sch\xE9ma non prise en charge : "+e.schemaVersion);return{layers:e.layers.map((r,s)=>({id:String(r.id||"import-"+s),type:r.type==="editorial"?"editorial":"user",title:String(r.title||"Trac\xE9 import\xE9"),style:["plein","tirets","pointill\xE9"].includes(r.style)?r.style:"plein",visible:r.visible!==!1,status:r.status,source:r.source,collection:r.collection,sound:r.sound&&typeof r.sound=="object"?r.sound:void 0,vertexIds:Array.isArray(r.vertices)?r.vertices.map(String):[],edgeIds:Array.isArray(r.edges)?r.edges.filter(a=>Array.isArray(a)&&a.length===2).map(a=>[String(a[0]),String(a[1])]):[]})),sceneContext:e.sceneContext||null,userNames:e.userNames||{},catalogVersion:e.catalogVersion}}function $d(i,e){let t=new Blob([JSON.stringify(i,null,1)],{type:"application/json"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=e,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}var pr=i=>Math.round(i*1e3)/1e3,Zd=i=>i.map(e=>pr(e/100)),Gi=(i,e=12,t=i)=>Array.from({length:t},(n,r)=>pr(r*e/i)),ra=(i,e)=>Array.from({length:e},(t,n)=>pr(n*i)),Kd=(i,e)=>Array.from({length:e-i},(t,n)=>pr(12*Math.log2((i+n)/i))),Qd=(i,e)=>e.map(t=>(t*i%1200+1200)%1200).sort((t,n)=>t-n).map(t=>pr(t/100)),os=(i,e=12)=>[...new Set(i.map(t=>pr((t%e+e)%e)))].sort((t,n)=>t-n);function sa(i,e,t=12){return os([...i,...e],t)}function ep(i,e){let t=Math.max(i.length,e.length),n=[];for(let r=0;r<t;r++){let s=r%2===0?i[r]??e[r]:e[r]??i[r];s!==void 0&&n.push(s)}return os(n)}var Yn="Modes & gammes",gi="Maq\xE2ms \xB7 rep\xE8res microtonaux",Jn="Inde \xB7 \xE9chelles de r\xE9f\xE9rence",fl="Gamelan \xB7 accordages indicatifs",tp="Modes grecs et d\u2019\xE9glise",Nt="Gammes construites",as="Temp\xE9raments et intonations",vi="Hors octave",yi="Gammes \xE9tranges",Vi="Chim\xE8res",aa="Chine \xB7 w\u01D4sh\u0113ng \u4E94\u58F0 (cinq tons)",Ju="Japon",$u="Am\xE9riques",O1="Islande",dr="M\xE9sopotamie \xB7 noms des accordages (reconstruction)",Se=(i,e,t,n,r)=>({name:i,group:e,notes:t,doc:n,...r?{period:r}:{}}),gl=[0,2,4,5,7,9,11],Zu=[0,2,3,5,7,8,10],vl=[0,2,3,5,7,9,10],Ku=[0,1,3,5,7,8,10],yl=[0,3,5,7,10],np=[0,2,4,6,8,10],xl=(i,e)=>i.slice(e).concat(i.slice(0,e).map(t=>t+12)).map(t=>pr(t-i[e])),oa=[0,2,4,7,9],ip=[0,2,4,6,7,9,11],F1=[0,2,4,5,7,9,10],k1=[0,1,3,5,6,8,10],B1=[0,void 0,3,void 0,7,void 0,10],H1=[void 0,2,void 0,5,void 0,8],rp=[0,2,3.5,5,7,9,10.5],sp=[0,1.5,3,5,7,8,10],ap=[0,1,4,5,7,8,10],op=[0,1.12,3.86,4.98,7.02,8.14,10.88],lp=[0,2.4,4.8,7.2,9.6],cp=[0,3,5,6,7,10],Qu=[0,1,3,4,6,7,9,10],Kt={major:Se("Majeur",Yn,gl,"Mode ionien de l\u2019\xE9chelle temp\xE9r\xE9e : tons et demi-tons 2-2-1-2-2-2-1. Base de la musique tonale occidentale depuis le XVIIe si\xE8cle."),minor:Se("Mineur naturel",Yn,Zu,"Mode \xE9olien : la tierce et la sixte abaiss\xE9es donnent la couleur mineure ; pas de sensible, la septi\xE8me reste \xE0 un ton de l\u2019octave."),harmonicMinor:Se("Mineur harmonique",Yn,[0,2,3,5,7,8,11],"Mineur naturel dont la septi\xE8me est hauss\xE9e pour retrouver une sensible ; la seconde augment\xE9e entre sixte et septi\xE8me fait son caract\xE8re."),melodicMinor:Se("Mineur m\xE9lodique",Yn,[0,2,3,5,7,9,11],"Forme ascendante du mineur classique : sixte et septi\xE8me hauss\xE9es, seule la tierce reste mineure. Tr\xE8s utilis\xE9 dans le jazz moderne."),dorian:Se("Dorien",Yn,vl,"Mode de r\xE9 : mineur avec une sixte majeure. Le plus \xAB neutre \xBB des modes mineurs, fr\xE9quent dans le chant gr\xE9gorien et le jazz modal."),mixolydian:Se("Mixolydien",Yn,[0,2,4,5,7,9,10],"Mode de sol : majeur \xE0 septi\xE8me mineure. Couleur des musiques traditionnelles des \xEEles Britanniques et du blues majeur."),lydian:Se("Lydien",Yn,[0,2,4,6,7,9,11],"Mode de fa : majeur \xE0 quarte augment\xE9e. Sa brillance vient du triton entre la fondamentale et le quatri\xE8me degr\xE9."),phrygian:Se("Phrygien",Yn,Ku,"Mode de mi : mineur \xE0 seconde mineure. Le demi-ton initial \xE9voque le flamenco et certaines musiques m\xE9diterran\xE9ennes."),pentatonic:Se("Pentatonique mineure",Yn,yl,"Cinq notes sans demi-ton voisin : 1, \u266D3, 4, 5, \u266D7. Pr\xE9sente dans d\u2019innombrables traditions, du blues aux musiques d\u2019Asie orientale."),whole:Se("Par tons",Yn,np,"Six tons \xE9gaux, sans quinte juste ni sensible ; chaque degr\xE9 peut servir de centre. Debussy et Messiaen (mode 1) en ont fait un embl\xE8me."),rast:Se("Rast",gi,rp,"Maq\xE2m fondamental du Proche-Orient : tierce et septi\xE8me \xAB neutres \xBB, \xE0 trois quarts de ton. Ici en approximation \xE0 quart de ton ; les hauteurs r\xE9elles varient selon les \xE9coles."),bayati:Se("Bayati",gi,sp,"Maq\xE2m \xE0 seconde neutre (trois quarts de ton) sur un corps proche du mineur. Tr\xE8s r\xE9pandu dans le chant arabe et turc (u\u015F\u015Fak)."),hijaz:Se("Hijaz",gi,ap,"Seconde mineure puis seconde augment\xE9e : le t\xE9tracorde hijaz, reconnaissable entre tous. En pratique la tierce est souvent un peu abaiss\xE9e."),sikah:Se("Sikah",gi,[0,1.5,3.5,5,7,8.5,10.5],"Maq\xE2m qui prend pour finale la tierce neutre de rast ; plusieurs degr\xE9s tombent \xE0 trois quarts de ton. Approximation au quart de ton."),saba:Se("Saba",gi,[0,1.5,3,4,6,8,10],"Maq\xE2m \xE0 quarte diminu\xE9e : la quatri\xE8me note est abaiss\xE9e, ce qui resserre le t\xE9tracorde et donne une couleur m\xE9lancolique."),nahawand:Se("Nahawand",gi,[0,2,3,5,7,8,11],"\xC9quivalent proche-oriental du mineur harmonique ; sans microton."),kurd:Se("Kurd",gi,[0,1,3,5,7,8,10],"\xC9quivalent du phrygien dans la nomenclature arabe ; sans microton."),ajam:Se("Ajam",gi,gl,"\xC9quivalent du majeur dans la nomenclature arabe ; sans microton."),nikriz:Se("Nikriz",gi,[0,2,3,6,7,9,10],"T\xE9tracorde nikriz (ton, demi-ton, seconde augment\xE9e) sur un mineur : quarte augment\xE9e caract\xE9ristique."),bilawal:Se("Bilawal",Jn,[0,2.04,3.86,4.98,7.02,8.84,10.88],"Th\xE2t correspondant au majeur, donn\xE9 ici en intonation juste approch\xE9e (tierce 386 \xA2, sixte 884 \xA2). Valeurs indicatives."),yaman:Se("Yaman",Jn,[0,2.04,3.86,5.9,7.02,8.84,10.88],"Th\xE2t kalyan : majeur \xE0 quarte augment\xE9e (tivra ma), jou\xE9 le soir. Intonation juste approch\xE9e."),bhairav:Se("Bhairav",Jn,op,"Th\xE2t du matin : seconde et sixte abaiss\xE9es (komal re, komal dha), tierce et septi\xE8me hautes. Intonation juste approch\xE9e."),bhairavi:Se("Bhairavi",Jn,[0,1.12,3.16,4.98,7.02,8.14,9.96],"Th\xE2t correspondant au phrygien ; en pratique le r\u0101ga admet aussi les degr\xE9s naturels. Intonation juste approch\xE9e."),todi:Se("Todi",Jn,[0,1.12,3.16,5.9,7.02,8.14,10.88],"Th\xE2t aux degr\xE9s 2, 3 et 6 abaiss\xE9s et \xE0 la quarte augment\xE9e : l\u2019un des plus tendus. Intonation juste approch\xE9e."),marwa:Se("Marwa",Jn,[0,1.12,3.86,5.9,7.02,8.84,10.88],"Th\xE2t \xE0 seconde abaiss\xE9e et quarte augment\xE9e ; dans le r\u0101ga la quinte est presque absente. Intonation juste approch\xE9e."),purvi:Se("Purvi",Jn,[0,1.12,3.86,5.9,7.02,8.14,10.88],"Th\xE2t proche de marwa, avec la sixte abaiss\xE9e en plus. Intonation juste approch\xE9e."),kafi:Se("Kafi",Jn,[0,2.04,3.16,4.98,7.02,8.84,9.96],"Th\xE2t correspondant au dorien. Intonation juste approch\xE9e."),khamaj:Se("Khamaj",Jn,[0,2.04,3.86,4.98,7.02,8.84,9.96],"Th\xE2t correspondant au mixolydien. Intonation juste approch\xE9e."),asavari:Se("Asavari",Jn,[0,2.04,3.16,4.98,7.02,8.14,9.96],"Th\xE2t correspondant au mineur naturel. Intonation juste approch\xE9e."),slendroJava:Se("Slendro (Java)",fl,lp,"Cinq degr\xE9s presque \xE9gaux (environ 240 \xA2). Valeurs moyennes : chaque gamelan a son propre accord, et aucun n\u2019est exactement \xE9gal."),pelogJava:Se("Pelog (Java)",fl,[0,1.2,2.7,5.4,6.7,7.85,9.5],"Sept degr\xE9s tr\xE8s in\xE9gaux dont on n\u2019utilise que cinq \xE0 la fois (pathet). Mesures indicatives sur des instruments javanais."),selisir:Se("Pelog Selisir (Bali)",fl,[0,1.2,5.4,6.7,7.85],"S\xE9lection de cinq degr\xE9s du pelog, la plus courante \xE0 Bali (gong kebyar). Valeurs indicatives."),slendroBali:Se("Slendro (Bali)",fl,[0,2.3,4.8,7.2,9.7],"Slendro balinais (gender wayang), un peu plus in\xE9gal que la moyenne javanaise. Valeurs indicatives."),aeolian:Se("\xC9olien",tp,Zu,"Mode de la : identique au mineur naturel. Nomm\xE9 par Glar\xE9an (Dodecachordon, 1547) avec l\u2019ionien pour compl\xE9ter les huit modes d\u2019\xE9glise. Son hypomode (hypo\xE9olien) a les m\xEAmes notes, mais une \xE9tendue centr\xE9e un quarte plus bas."),locrian:Se("Locrien",tp,[0,1,3,5,6,8,10],"Mode de si : seconde mineure et quinte diminu\xE9e, donc aucune quinte juste sur la finale ; les th\xE9oriciens m\xE9di\xE9vaux l\u2019\xE9cartaient pour cette raison. Les hypomodes (hypodorien, hypophrygien, hypolydien, hypomixolydien) ne changent pas les notes, seulement l\u2019\xE9tendue et la note de r\xE9citation."),harmonicMajor:Se("Majeur harmonique",Nt,[0,2,4,5,7,8,11],"Majeur \xE0 sixte abaiss\xE9e : seconde augment\xE9e entre \u266D6 et 7. D\xE9crit par Rimski-Korsakov ; fr\xE9quent chez les romantiques tardifs."),doubleHarmonic:Se("Double harmonique (byzantine)",Nt,[0,1,4,5,7,8,11],"Deux secondes augment\xE9es (\u266D2\u20133 et \u266D6\u20137). Dite aussi \xAB byzantine \xBB ou hijaz kar ; sym\xE9trique autour de la quinte."),hungarianMinor:Se("Mineur hongrois",Nt,[0,2,3,6,7,8,11],"Mineur harmonique \xE0 quarte augment\xE9e : deux secondes augment\xE9es. Liszt l\u2019a associ\xE9 \xE0 la musique tzigane hongroise."),neapolitanMajor:Se("Napolitaine majeure",Nt,[0,1,3,5,7,9,11],"Mineur m\xE9lodique \xE0 seconde abaiss\xE9e : un demi-ton puis cinq tons entiers. Nomm\xE9e d\u2019apr\xE8s l\u2019accord de sixte napolitaine."),neapolitanMinor:Se("Napolitaine mineure",Nt,[0,1,3,5,7,8,11],"Mineur harmonique \xE0 seconde abaiss\xE9e : demi-ton initial et seconde augment\xE9e en haut."),enigmatic:Se("\xC9nigmatique (Verdi)",Nt,[0,1,4,6,8,10,11],"Gamme propos\xE9e par Adolfo Crescentini dans la Gazzetta musicale (1888) ; Verdi l\u2019a harmonis\xE9e dans son Ave Maria (Quattro pezzi sacri). Demi-ton, tierce, puis trois tons."),prometheus:Se("Prom\xE9th\xE9e (Scriabine)",Nt,[0,2,4,6,9,10],"Les notes de l\u2019accord \xAB mystique \xBB de Scriabine (Prom\xE9th\xE9e, 1910) : par tons dont une note est remplac\xE9e par la sixte."),blues:Se("Blues",Nt,cp,"Pentatonique mineure plus la \xAB blue note \xBB (quinte diminu\xE9e) : six notes. La hauteur r\xE9elle des blue notes est fluctuante, entre les degr\xE9s."),bebopDominant:Se("Bebop dominante",Nt,[0,2,4,5,7,9,10,11],"Mixolydien plus la septi\xE8me majeure de passage : huit notes, pour que les croches placent les notes de l\u2019accord sur les temps (Barry Harris)."),diminishedWH:Se("Diminu\xE9e ton\u2013demi-ton",Nt,[0,2,3,5,6,8,9,11],"Octatonique commen\xE7ant par un ton. Mode 2 de Messiaen ; ch\xE8re \xE0 Rimski-Korsakov, Stravinsky, Bart\xF3k. Se r\xE9p\xE8te tous les trois demi-tons."),diminishedHW:Se("Diminu\xE9e demi-ton\u2013ton",Nt,Qu,"Octatonique commen\xE7ant par un demi-ton : la gamme des accords de dominante alt\xE9r\xE9s en jazz. M\xEAme ensemble que ton\u2013demi-ton, d\xE9cal\xE9."),augmented:Se("Augment\xE9e",Nt,[0,3,4,7,8,11],"Hexatonique alternant tierce mineure et demi-ton : deux accords augment\xE9s entrelac\xE9s. Se r\xE9p\xE8te toutes les tierces majeures."),petrushka:Se("Hexatonique \xAB Petrouchka \xBB",Nt,[0,1,4,6,7,10],"Deux accords majeurs \xE0 un triton de distance (do et fa\u266F) : l\u2019\xAB accord de Petrouchka \xBB de Stravinsky (1911), \xE9tal\xE9 en gamme."),messiaen1:Se("Messiaen 1",Nt,np,"Premier mode \xE0 transpositions limit\xE9es : par tons. Deux transpositions seulement (Technique de mon langage musical, 1944)."),messiaen2:Se("Messiaen 2",Nt,Qu,"Deuxi\xE8me mode : demi-ton\u2013ton r\xE9p\xE9t\xE9, trois transpositions. Le plus utilis\xE9 par Messiaen."),messiaen3:Se("Messiaen 3",Nt,[0,2,3,4,6,7,8,10,11],"Troisi\xE8me mode : ton, demi-ton, demi-ton, r\xE9p\xE9t\xE9 trois fois ; neuf notes, quatre transpositions."),messiaen4:Se("Messiaen 4",Nt,[0,1,2,5,6,7,8,11],"Quatri\xE8me mode : demi-ton, demi-ton, tierce mineure, demi-ton, r\xE9p\xE9t\xE9 ; huit notes, six transpositions."),messiaen5:Se("Messiaen 5",Nt,[0,1,5,6,7,11],"Cinqui\xE8me mode : demi-ton, tierce majeure, demi-ton, r\xE9p\xE9t\xE9 ; six notes, six transpositions."),messiaen6:Se("Messiaen 6",Nt,[0,2,4,5,6,8,10,11],"Sixi\xE8me mode : ton, ton, demi-ton, demi-ton, r\xE9p\xE9t\xE9 ; huit notes, six transpositions."),messiaen7:Se("Messiaen 7",Nt,[0,1,2,3,5,6,7,8,9,11],"Septi\xE8me mode : quatre demi-tons puis un ton, r\xE9p\xE9t\xE9 ; dix notes, six transpositions. Le plus chromatique des sept."),pythagorean:Se("Pythagoricien",as,Qd(701.955,[-4,-3,-2,-1,0,1,2,3,4,5,6,7]),"Douze notes par quintes pures (3:2) : tierces majeures larges (408 \xA2), quintes justes sauf la quinte du loup. R\xE9f\xE9rence des trait\xE9s m\xE9di\xE9vaux."),justMajor:Se("Juste majeur (5-limite)",as,Zd([0,203.91,386.31,498.04,701.96,884.36,1088.27]),"Gamme de Zarlino : rapports 9/8, 5/4, 4/3, 3/2, 5/3, 15/8. Tierces pures (386 \xA2), mais deux tailles de ton (204 et 182 \xA2)."),meantone:Se("M\xE9sotonique quart de comma",as,Qd(696.578,[-3,-2,-1,0,1,2,3,4,5,6,7,8]),"Douze notes par quintes r\xE9duites d\u2019un quart de comma syntonique (696,6 \xA2) : tierces majeures pures. Temp\xE9rament des claviers de la Renaissance au XVIIIe si\xE8cle ; cha\xEEne mi\u266D\u2013sol\u266F."),werckmeister3:Se("Werckmeister III",as,Zd([0,90.225,192.18,294.135,390.225,498.045,588.27,696.09,792.18,888.27,996.09,1092.18]),"Temp\xE9rament in\xE9gal d\u2019Andreas Werckmeister (1691) : quatre quintes r\xE9duites d\u2019un quart de comma pythagoricien, les autres pures. Toutes les tonalit\xE9s jouables, chacune avec sa couleur."),harmonics8:Se("S\xE9rie harmonique 8\u219216",as,Kd(8,16),"Harmoniques 8 \xE0 15 ramen\xE9s sur une octave (notes = 1200\xB7log2(k/8) \xA2) : ton 204, tierce 386, 11e harmonique \xE0 551 \xA2, septi\xE8me naturelle 969 \xA2."),harmonics16:Se("S\xE9rie harmonique 16\u219232",as,Kd(16,32),"Harmoniques 16 \xE0 31 : seize degr\xE9s in\xE9gaux, de plus en plus serr\xE9s vers l\u2019aigu. Le monde des cors naturels et des partiels de cloche."),bohlenPierce:Se("Bohlen-Pierce",vi,Gi(13,19.01955),"Treize degr\xE9s \xE9gaux dans la tritave (3:1, 1902 \xA2) au lieu de l\u2019octave : pas de 146 \xA2. Propos\xE9e par Heinz Bohlen (1972) et John Pierce ; sonne naturellement avec des timbres \xE0 harmoniques impairs.",19.01955),carlosAlpha:Se("Alpha (Carlos)",vi,ra(.78,15),"\xC9chelle de Wendy Carlos (1986) : pas de 78 \xA2, sans octave, qui approche tr\xE8s bien tierce, quinte et septi\xE8me naturelle. Quinze degr\xE9s ici (p\xE9riode 11,7 demi-tons).",11.7),carlosBeta:Se("B\xEAta (Carlos)",vi,ra(.638,19),"Pas de 63,8 \xA2 (Wendy Carlos) : 18,8 pas par octave, qui n\u2019est donc jamais atteinte exactement. Dix-neuf degr\xE9s ici (p\xE9riode 12,12 demi-tons).",12.122),carlosGamma:Se("Gamma (Carlos)",vi,ra(.351,34),"Pas de 35,1 \xA2 (Wendy Carlos) : \xE9chelle tr\xE8s fine qui approche les intervalles justes de pr\xE8s. Trente-quatre degr\xE9s (p\xE9riode 11,93 demi-tons).",11.934),edo19:Se("19-EDO (compl\xE8te)",vi,Gi(19),"Dix-neuf degr\xE9s \xE9gaux par octave (63,2 \xA2) : tierces mineures presque pures, di\xE8ses et b\xE9mols distincts. D\xE9fendue d\xE8s le XVIe si\xE8cle (Salinas) ; Yasser, Mandelbaum au XXe."),edo19dia:Se("19-EDO \xB7 diatonique",vi,Gi(19,12).filter((i,e)=>[0,3,6,8,11,14,17].includes(e)),"Majeur pris dans 19-EDO : tons de 3 pas (189 \xA2), demi-tons de 2 pas (126 \xA2). Les m\xEAmes notes, l\xE9g\xE8rement d\xE9plac\xE9es."),edo31:Se("31-EDO (compl\xE8te)",vi,Gi(31),"Trente et un degr\xE9s \xE9gaux (38,7 \xA2) : approximation tr\xE8s fid\xE8le du m\xE9sotonique quart de comma, \xE9tendue \xE0 toutes les tonalit\xE9s (Huygens, Fokker)."),edo31dia:Se("31-EDO \xB7 diatonique",vi,Gi(31,12).filter((i,e)=>[0,5,10,13,18,23,28].includes(e)),"Majeur pris dans 31-EDO : tons de 5 pas (194 \xA2), demi-tons de 3 pas (116 \xA2). Tierces quasi pures."),edo7:Se("7-EDO",vi,Gi(7),"Sept degr\xE9s \xE9gaux (171 \xA2). Des mesures sur certains instruments tha\xEFlandais en approchent, mais l\u2019\xE9galit\xE9 stricte est une id\xE9alisation discut\xE9e ; \xE0 prendre comme rep\xE8re, non comme description."),goldenRatio:Se("Nombre d\u2019or",yi,os(Array.from({length:8},(i,e)=>e*1.6180339887)),"Invention Arch\xE9ophone : on empile \u03C6 \u2248 1,618 demi-ton huit fois, chaque hauteur ramen\xE9e dans l\u2019octave. Les intervalles ne se referment jamais sur eux-m\xEAmes."),fibonacci:Se("Fibonacci",yi,os([0,1,2,4,7,12,20,33,54,88]),"Invention Arch\xE9ophone : intervalles successifs 1, 1, 2, 3, 5, 8, 13, 21, 34 demi-tons, cumul\xE9s puis ramen\xE9s dans l\u2019octave et d\xE9doublonn\xE9s : huit degr\xE9s."),commas:Se("Commas",yi,ra(.235,12),"Invention Arch\xE9ophone : douze degr\xE9s espac\xE9s de 23,5 \xA2 (un comma pythagoricien) ; la \xAB p\xE9riode \xBB n\u2019est que 2,82 demi-tons. Un micro-escalier plus qu\u2019une gamme.",2.82),siren:Se("Sir\xE8ne",yi,ra(.5,24),"Les vingt-quatre quarts de ton de l\u2019octave. Tout trac\xE9 devient un glissando en marches d\u2019escalier."),primes:Se("Premiers",yi,[2,3,5,7,11],"Invention Arch\xE9ophone : les degr\xE9s sont les nombres premiers 2, 3, 5, 7, 11 en demi-tons, sur une p\xE9riode de 13. La fondamentale (1, non premier) est absente : le degr\xE9 0 sonne un ton au-dessus.",13),piDigits:Se("D\xE9cimales de \u03C0",yi,os([0,3,4,8,9,14,23]),"Invention Arch\xE9ophone : 3, 1, 4, 1, 5, 9 cumul\xE9s depuis la fondamentale (3, 4, 8, 9, 14, 23) puis ramen\xE9s dans l\u2019octave : sept degr\xE9s."),spiral:Se("Spirale",yi,os(Array.from({length:10},(i,e)=>e**1.3)),"Invention Arch\xE9ophone : notes = i^1,3 pour i de 0 \xE0 9 ; les trois derni\xE8res d\xE9passent l\u2019octave et y sont repli\xE9es, d\u2019o\xF9 des degr\xE9s tr\xE8s serr\xE9s pr\xE8s du bas."),tides:Se("Mar\xE9es",yi,[0,1.3,2.9,4.4,6.1,7.7,9.2,10.8],"Invention Arch\xE9ophone : huit degr\xE9s aux intervalles irr\xE9guliers (1,3 \xE0 1,7 demi-ton), inspir\xE9s du rythme d\u2019une mar\xE9e semi-diurne qui n\u2019est jamais tout \xE0 fait r\xE9guli\xE8re. Aucune tradition derri\xE8re : une image."),flint:Se("Silex",yi,[0,.4,3.1,3.6,7.2,7.9,11.5],"Invention Arch\xE9ophone : \xAB \xE9clats \xBB group\xE9s par paires serr\xE9es (0 et 0,4 ; 3,1 et 3,6 ; 7,2 et 7,9) puis un degr\xE9 isol\xE9 \xE0 11,5. Des battements courts entre voisins."),dorianHijaz:Se("Dorien \u222A Hijaz",Vi,sa(vl,ap),"Union des degr\xE9s du dorien et de hijaz : neuf notes, o\xF9 \u266D2 et 3 cohabitent avec 2 et \u266D3. Chim\xE8re Arch\xE9ophone."),rastMajor:Se("Rast \u222A Majeur",Vi,sa(rp,gl),"Union de rast et du majeur : la tierce neutre (3,5) c\xF4toie la tierce majeure, la septi\xE8me neutre la sensible. Chim\xE8re Arch\xE9ophone."),bhairavPhrygian:Se("Bhairav \u222A Phrygien",Vi,sa(op,Ku),"Union de bhairav (intonation juste) et du phrygien temp\xE9r\xE9 : les degr\xE9s voisins (1 et 1,12 ; 7 et 7,02\u2026) donnent des battements. Chim\xE8re Arch\xE9ophone."),slendroPenta:Se("Slendro \u222A Pentatonique",Vi,sa(lp,yl.map(i=>i+1)),"Slendro javanais et pentatonique mineure d\xE9cal\xE9e d\u2019un demi-ton : deux pentatoniques entrelac\xE9es, dix degr\xE9s. Chim\xE8re Arch\xE9ophone."),messiaenBlues:Se("Messiaen 2 \u222A Blues",Vi,sa(Qu,cp),"Union de l\u2019octatonique demi-ton\u2013ton et de la gamme blues : neuf notes, il ne manque que 2, 8 et 11. Chim\xE8re Arch\xE9ophone."),chromatic:Se("Tout chromatique",Vi,Gi(12),"Les douze demi-tons : aucune note exclue, le rayon du trac\xE9 devient une hauteur presque continue."),microtonal24:Se("Tout microtonal 24",Vi,Gi(24),"Les vingt-quatre quarts de ton, comme \xAB Sir\xE8ne \xBB, rang\xE9s ici parmi les chim\xE8res Arch\xE9ophone : l\u2019union de toutes les gammes \xE0 quart de ton."),bayatiDorian:Se("Alternance Bayati/Dorien",Vi,ep(vl,sp),"Degr\xE9s pairs du dorien, degr\xE9s impairs de bayati. Les deux modes partagent leurs degr\xE9s pairs : le r\xE9sultat co\xEFncide avec bayati ; la r\xE8gle vaut pour d\u2019autres couples. Chim\xE8re Arch\xE9ophone."),gong:Se("G\u014Dng \u5BAE",aa,oa,"Rotation de la pentatonique anh\xE9mitonique (sans demi-ton) chinoise : les cinq tons g\u014Dng \u5BAE, sh\u0101ng \u5546, ju\xE9 \u89D2, zh\u01D0 \u5FB5, y\u01D4 \u7FBD servent tour \xE0 tour de finale. Finale g\u014Dng : 0, 2, 4, 7, 9. Associ\xE9 traditionnellement, par la cosmologie corr\xE9lative des cinq phases, \xE0 la terre et au centre. Le Guanzi (chapitre \xAB Diyuan \xBB) d\xE9crit une d\xE9rivation des cinq tons par longueurs de corde (ajout et retrait altern\xE9s d\u2019un tiers) ; texte de la p\xE9riode des Royaumes combattants, compilation plus tardive."),shang:Se("Sh\u0101ng \u5546",aa,xl(oa,1),"Rotation de la pentatonique anh\xE9mitonique (sans demi-ton) chinoise : les cinq tons g\u014Dng \u5BAE, sh\u0101ng \u5546, ju\xE9 \u89D2, zh\u01D0 \u5FB5, y\u01D4 \u7FBD servent tour \xE0 tour de finale. Finale sur le 2e degr\xE9 de g\u014Dng. Associ\xE9 traditionnellement au m\xE9tal, \xE0 l\u2019automne et \xE0 l\u2019ouest (cinq phases). Le Guanzi (chapitre \xAB Diyuan \xBB) d\xE9crit une d\xE9rivation des cinq tons par longueurs de corde (ajout et retrait altern\xE9s d\u2019un tiers) ; texte de la p\xE9riode des Royaumes combattants, compilation plus tardive."),jue:Se("Ju\xE9 \u89D2",aa,xl(oa,2),"Rotation de la pentatonique anh\xE9mitonique (sans demi-ton) chinoise : les cinq tons g\u014Dng \u5BAE, sh\u0101ng \u5546, ju\xE9 \u89D2, zh\u01D0 \u5FB5, y\u01D4 \u7FBD servent tour \xE0 tour de finale. Finale sur le 3e degr\xE9 de g\u014Dng. Associ\xE9 traditionnellement au bois, au printemps et \xE0 l\u2019est (cinq phases). Le Guanzi (chapitre \xAB Diyuan \xBB) d\xE9crit une d\xE9rivation des cinq tons par longueurs de corde (ajout et retrait altern\xE9s d\u2019un tiers) ; texte de la p\xE9riode des Royaumes combattants, compilation plus tardive."),zhi:Se("Zh\u01D0 \u5FB5",aa,xl(oa,3),"Rotation de la pentatonique anh\xE9mitonique (sans demi-ton) chinoise : les cinq tons g\u014Dng \u5BAE, sh\u0101ng \u5546, ju\xE9 \u89D2, zh\u01D0 \u5FB5, y\u01D4 \u7FBD servent tour \xE0 tour de finale. Finale sur le 4e degr\xE9 de g\u014Dng. Associ\xE9 traditionnellement au feu, \xE0 l\u2019\xE9t\xE9 et au sud (cinq phases). Le Guanzi (chapitre \xAB Diyuan \xBB) d\xE9crit une d\xE9rivation des cinq tons par longueurs de corde (ajout et retrait altern\xE9s d\u2019un tiers) ; texte de la p\xE9riode des Royaumes combattants, compilation plus tardive."),yu:Se("Y\u01D4 \u7FBD",aa,xl(oa,4),"Rotation de la pentatonique anh\xE9mitonique (sans demi-ton) chinoise : les cinq tons g\u014Dng \u5BAE, sh\u0101ng \u5546, ju\xE9 \u89D2, zh\u01D0 \u5FB5, y\u01D4 \u7FBD servent tour \xE0 tour de finale. Finale sur le 5e degr\xE9 de g\u014Dng. Associ\xE9 traditionnellement \xE0 l\u2019eau, \xE0 l\u2019hiver et au nord (cinq phases). Le Guanzi (chapitre \xAB Diyuan \xBB) d\xE9crit une d\xE9rivation des cinq tons par longueurs de corde (ajout et retrait altern\xE9s d\u2019un tiers) ; texte de la p\xE9riode des Royaumes combattants, compilation plus tardive."),yoOnkai:Se("Y\u014D onkai \u967D\u97F3\u968E \xB7 gamme y\u014D",Ju,[0,2,5,7,9],"Y\u014D onkai \u967D\u97F3\u968E (\xAB gamme y\u014D \xBB, de y\u014D \u967D, le versant lumineux) : pentatonique sans demi-ton, associ\xE9e aux chants populaires min\u2019y\u014D \u6C11\u8B21 (\xAB chants du peuple \xBB). La paire y\u014D / in vient d\u2019une th\xE9orie de la fin du XIXe si\xE8cle (Uehara Rokushir\u014D \u4E0A\u539F\u516D\u56DB\u90CE) ; elle simplifie des pratiques plus vari\xE9es."),inOnkai:Se("In onkai \xB7 Miyako-bushi \u9670\u97F3\u968E\u30FB\u90FD\u7BC0 \xB7 gamme in / mode de la capitale",Ju,[0,1,5,7,8],"In onkai \u9670\u97F3\u968E (\xAB gamme in \xBB, de in \u9670, le versant sombre), appel\xE9e aussi miyako-bushi \u90FD\u7BC0 (\xAB mode de la capitale \xBB) : pentatonique \xE0 demi-tons, li\xE9e \xE0 la musique urbaine de koto \u7B8F (\xAB cithare \xBB) et de shamisen \u4E09\u5473\u7DDA (\xAB luth \xE0 trois cordes \xBB) de l\u2019\xE9poque d\u2019Edo \u6C5F\u6238 (Edo, ancien nom de T\u014Dky\u014D). Le nom miyako-bushi vient de l\u2019analyse en t\xE9tracordes de Koizumi Fumio \u5C0F\u6CC9\u6587\u592B."),insen:Se("Insen \u9670\u65CB \xB7 mode in",Ju,[0,1,5,7,10],"Insen \u9670\u65CB (\xAB mode in \xBB) : variante du in onkai \u9670\u97F3\u968E (\xAB gamme in \xBB) o\xF9 le dernier degr\xE9 est une septi\xE8me mineure au lieu d\u2019une sixte mineure ; certains auteurs y voient la forme ascendante du mode in. Cette forme figure surtout dans des recueils de gammes occidentaux, \xE0 prendre comme rep\xE8re."),nativeFlute:Se("Fl\xFBte am\xE9rindienne \xB7 pentatonique mineure",$u,yl,"Accord des fl\xFBtes \xE0 bloc d\u2019artisanat moderne (dites \xAB fl\xFBtes am\xE9rindiennes \xBB) : pentatonique mineure 1, \u266D3, 4, 5, \u266D7. Les fl\xFBtes historiques n\u2019\xE9taient pas standardis\xE9es : les trous espac\xE9s \xE0 la largeur des doigts donnaient des intervalles propres \xE0 chaque instrument. Aucune gamme historique unique n\u2019est donc propos\xE9e ici."),andes:Se("Andes \xB7 pentatonique",$u,yl,"Pentatonique des Andes, prise sur sa finale mineure (le relatif mineur de la pentatonique majeure) : 1, \u266D3, 4, 5, \u266D7. Fr\xE9quente dans le r\xE9pertoire de la kena (fl\xFBte droite \xE0 encoche) et du siku (fl\xFBte de Pan en deux rang\xE9es). Accords r\xE9els variables selon les instruments et les r\xE9gions."),siku:Se("Siku \xB7 ira / arka",$u,ep(B1,H1),"Chim\xE8re Arch\xE9ophone : le siku andin r\xE9partit les notes d\u2019une gamme sur deux rang\xE9es de tuyaux, ira et arka, souvent tenues par deux musiciens qui alternent leurs notes (technique du hoquet) ; la m\xE9lodie n\u2019existe que dans leur dialogue. Ici, les degr\xE9s impairs viennent d\u2019une rang\xE9e et les pairs de l\u2019autre, recompos\xE9s par alternance en une gamme diatonique mineure. La r\xE9partition et l\u2019accord exacts varient selon les mod\xE8les."),tvisongur:Se("Lydien islandais (tv\xEDs\xF6ngur)",O1,ip,"Lydien (quarte augment\xE9e) employ\xE9 dans le tv\xEDs\xF6ngur, chant islandais \xE0 deux voix ; les voix y avancent largement en quintes parall\xE8les."),isartum:Se("i\u0161artum",dr,gl,"Rotation retenue ici : ionien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes."),kitmum:Se("kitmum",dr,Zu,"Rotation retenue ici : \xE9olien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes."),embubum:Se("emb\u016Bbum",dr,vl,"Rotation retenue ici : dorien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes."),pitum:Se("p\u012Btum",dr,Ku,"Rotation retenue ici : phrygien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes."),nidQablim:Se("n\u012Bd qablim",dr,F1,"Rotation retenue ici : mixolydien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes."),nisTuhrim:Se("n\u012B\u0161 tu\u1E2Brim",dr,k1,"Rotation retenue ici : locrien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes."),qablitum:Se("qabl\u012Btum",dr,ip,"Rotation retenue ici : lydien. Noms d\u2019accordage attest\xE9s sur des tablettes cun\xE9iformes (vers 1800\u20131000 av. n. \xE8.) ; leur \xE9quivalence avec nos modes diatoniques est une reconstruction et varie selon les auteurs (Kilmer, Dumbrill, West). Les associations \xE0 des divinit\xE9s parfois cit\xE9es ne sont pas attest\xE9es sur ces tablettes.")};var at=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function ls(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function e0(){return crypto.getRandomValues(new Uint32Array(1))[0]}var z1=["Do","Do \u266F","R\xE9","Mi \u266D","Mi","Fa","Fa \u266F","Sol","La \u266D","La","Si \u266D","Si"];function t0(i,e=!0){let t=Math.round(i),n=Math.round((i-t)*100);return z1[(t%12+12)%12]+(e?Math.floor(t/12)-1:"")+(Math.abs(n)>1?(n>0?" +":" \u2212")+Math.abs(n)+"c":"")}function up(i){return Number(Kt[i]?.period)>0?Number(Kt[i].period):12}function n0(i,e){let t=Kt[e.scale],n=t.notes,r=Number(t.period)>0?Number(t.period):12;return e.root+Math.floor(i/n.length)*r+n[i%n.length]}function G1(i){return Kt[i.scale].notes.length*i.octaves}function _l(i,e){return Math.round(at(i)*G1(e))}function V1(i,e){return i=Math.round(at(i,1,e)),Array.from({length:e},(t,n)=>n).filter(t=>t*i%e<i)}function i0(i,e){if(!i.length)return .5;if(e<=i[0].t)return i[0].r;let t=0,n=i.length-1;for(;t<n;){let a=Math.floor((t+n)/2);i[a].t<e?t=a+1:n=a}let r=i[t],s=i[Math.max(0,t-1)];return s.r+(r.r-s.r)*at((e-s.t)/Math.max(1e-6,r.t-s.t))}function Ml(i,e,t,n=88,r=!1){let s=[1,2,3,4,6,8,12,16,24,32,48,64].reduce((c,l)=>Math.abs(l-e*n/60)<Math.abs(c-e*n/60)?l:c,1),a=t.resolution==="auto"?[8,12,16,24,32,48,64].reduce((c,l)=>Math.abs(l-s*4)<Math.abs(c-s*4)?l:c,8):Number(t.resolution),o=[];if(r){let c=i.filter(l=>l.t>=0&&l.t<1);t.placement==="euclid"&&(a=Math.max(a,c.length)),o=c.map(l=>({step:l.t*a,degree:_l(l.r,t)}))}else{let c=Array.from({length:a},(l,u)=>_l(i0(i,u/a),t));for(let l=0;l<a;l++)(l===0||c[l]!==c[l-1])&&o.push({step:l,degree:c[l]})}if(t.placement==="euclid"){let c=V1(o.length,a);o=o.map((l,u)=>({...l,step:c[u]}))}return o=o.map((c,l)=>({...c,midi:n0(c.degree,t),length:(l+1<o.length?o[l+1].step:a)-c.step})),{steps:a,beats:s,events:o,raw:i.map(c=>({t:c.t,r:c.r,x:c.x,y:c.y})),duration:e,...r?{pencil:!0}:{}}}function r0(i){return(i||[]).filter(e=>[e?.phase,e?.r].every(Number.isFinite)).map(e=>{let t=(e.phase%1+1)%1,n=at(e.r);return{t,r:n,x:Number.isFinite(e.x)?at(e.x,-1,1):Math.sin(t*Math.PI*2)*n,y:Number.isFinite(e.y)?at(e.y,-1,1):-Math.cos(t*Math.PI*2)*n}}).sort((e,t)=>e.t-t.t)}var Wi=[{name:"Verre vivant",category:"CRISTALLIN",ratios:[1,2.01,3.98,5.23],decay:1.3,attack:.012,filter:8500,grainType:"glass",fm:1.8},{name:"Bois humide",category:"ORGANIQUE",ratios:[1,1.49,2.76,4.11],decay:.58,attack:.007,filter:2400,grainType:"wood",fm:.7},{name:"Brume lente",category:"A\xC9RIEN",ratios:[1,1.003,2,3.005],decay:2.2,attack:.25,filter:1900,grainType:"air",fm:.25},{name:"Pollen \xE9lectrique",category:"V\xC9G\xC9TAL",ratios:[1,2,3.01,6],decay:.45,attack:.014,filter:5e3,grainType:"pollen",fm:3.2},{name:"Corde souple",category:"FIBREUX",ratios:[1,2,3,4.005],decay:1.1,attack:.025,filter:4700,grainType:"string",fm:1.1},{name:"Eau magn\xE9tique",category:"LIQUIDE",ratios:[1,1.998,4.03,7.12],decay:1.65,attack:.014,filter:6500,grainType:"water",fm:2.8},{name:"Pierre tendre",category:"MIN\xC9RAL",ratios:[1,1.41,2.37,3.75],decay:.85,attack:.006,filter:3100,grainType:"stone",fm:1.3},{name:"Peau d\u2019ambre",category:"MEMBRANE",ratios:[1,1.58,2.14,2.92],decay:.7,attack:.008,filter:1700,grainType:"skin",fm:.6},{name:"Nappe de soie",category:"PAD / FIBREUX",ratios:[1,2.002,3.001,4],decay:4,attack:1.1,filter:2800,grainType:"string",fm:.2},{name:"Halo spectral",category:"PAD / HARMONIQUE",ratios:[1,1.501,2.003,3],decay:5,attack:1.6,filter:4500,grainType:"glass",fm:.15},{name:"Nuage de pollen",category:"PAD / GRANULAIRE",ratios:[1,1.004,2,2.996],decay:4.5,attack:.9,filter:3200,grainType:"pollen",fm:.35},{name:"Basse de brume",category:"PAD / A\xC9RIEN",ratios:[1,.5,1.002,2],decay:5.5,attack:2,filter:1400,grainType:"air",fm:.1}];function s0(i=e0(),e){let t=ls(i),n=Math.floor(t()*Wi.length),r=e??n,s=Wi[r];return{seed:i,family:r,name:s.name,category:s.category,ratios:[...s.ratios],grainType:s.grainType,sine:.24+t()*.56,grain:.2+t()*.55,poly:.22+t()*.6,space:.35+t()*.4,attack:s.attack*(.6+t()*.8),decay:s.decay*(.65+t()*.75),filter:s.filter*(.75+t()*.5),fm:s.fm*(.5+t()),drift:1+t()*9,density:3+Math.floor(t()*5),pan:t()*.5-.25,grainSize:.03+t()*.11,resonance:.3+t()*.7}}var Sl=class{constructor(){this.ctx=null,this.buses=new Map,this.buffers=new Map,this.sources=new Set,this.pads=new Map,this.meters=new Map,this.activeVoices=0,this.recording=null,this.capture=null,this.workletReady=null}async init(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("Ce navigateur ne propose pas Web Audio.");this.ctx=new e({latencyHint:"interactive"});let t=this.ctx;this.input=t.createGain(),this.input.gain.value=1.6,this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-12,this.compressor.knee.value=12,this.compressor.ratio.value=4,this.compressor.attack.value=.005,this.compressor.release.value=.18,this.master=t.createGain(),this.master.gain.value=.65*.95,this.input.connect(this.compressor),this.compressor.connect(this.master),this.master.connect(t.destination),this.reverb=t.createConvolver();let n=t.sampleRate*2.8,r=t.createBuffer(2,n,t.sampleRate),s=ls(3841);for(let o=0;o<2;o++){let c=r.getChannelData(o),l=0;for(let u=0;u<n;u++)l=l*.55+(s()*2-1)*.45,c[u]=l*Math.pow(1-u/n,3)*.7}this.reverb.buffer=r;let a=t.createGain();a.gain.value=.62,this.reverb.connect(a),a.connect(this.input),this.analyser=t.createAnalyser(),this.analyser.fftSize=128,this.master.connect(this.analyser)}return this.ctx.state!=="running"&&await this.ctx.resume(),this.ctx}bus(e){if(!this.ctx)return null;let t=this.buses.get(e.id);if(t)return t;let n=this.ctx,r=n.createGain(),s=n.createGain(),a=n.createGain(),o=n.createStereoPanner(),c=n.createAnalyser();return c.fftSize=256,r.connect(c),r.connect(o),o.connect(s),s.connect(this.input),o.connect(a),a.connect(this.reverb),t={gain:r,dry:s,send:a,pan:o,analyser:c},this.buses.set(e.id,t),this.updateBus(e),t}updateBus(e,t=!0){if(!this.ctx)return;let n=this.buses.get(e.id);if(!n)return;let r=this.ctx.currentTime;n.gain.gain.setTargetAtTime(t?e.volume*.63:0,r,.022),n.pan.pan.setTargetAtTime(e.genome.pan||0,r,.05),n.dry.gain.setTargetAtTime(1-e.genome.space*.2,r,.05),n.send.gain.setTargetAtTime(e.genome.space*.8,r,.05)}removeBus(e){this.releasePad(e);let t=this.buses.get(e);if(!t)return;let n=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(n),t.gain.gain.setTargetAtTime(0,n,.01),setTimeout(()=>Object.values(t).forEach(r=>r.disconnect()),350),this.buses.delete(e),this.meters.delete(e)}setMaster(e){this.ctx&&this.master.gain.setTargetAtTime(at(e)*.95,this.ctx.currentTime,.03)}materialBuffer(e){let t=e.seed;if(this.buffers.has(t))return this.buffers.get(t);let n=this.ctx,r=Math.floor(n.sampleRate*1.8),s=n.createBuffer(1,r,n.sampleRate),a=s.getChannelData(0),o=ls(t),c=0,l=0,u=0,h=e.grainType;for(let d=0;d<r;d++){let p=d/n.sampleRate,m=o()*2-1;if(c=c*.975+m*.025,l=l*.65+m*.35,h==="glass")a[d]=(.25*Math.sin(p*2*Math.PI*261.626)+.17*Math.sin(p*2*Math.PI*525)+.11*Math.sin(p*2*Math.PI*1371)+m*.13)*(.55+.45*Math.sin(p*9)**2);else if(h==="wood"){let y=p%.113;a[d]=(Math.sin(y*2*Math.PI*181)*Math.exp(-y*48)+l*.6)*.55}else if(h==="water")u+=2*Math.PI*(261.626+Math.sin(p*8)*160+c*600)/n.sampleRate,a[d]=Math.sin(u)*(.16+Math.pow(Math.sin(p*13),8)*.5)+l*.16;else if(h==="air")a[d]=c*3+l*.25+Math.sin(p*2*Math.PI*261.626)*.12;else if(h==="string")a[d]=(.3*Math.sin(p*2*Math.PI*261.626)+.17*Math.sin(p*2*Math.PI*523.25)+.08*Math.sin(p*2*Math.PI*784.9)+m*.08)*(.7+.3*Math.sin(p*17));else if(h==="pollen")a[d]=(Math.sin(p*2*Math.PI*261.626+Math.sin(p*2*Math.PI*791)*2)*.35+l*.4)*(.5+Math.sin(p*37)**4*.5);else if(h==="stone")a[d]=(l-c)*1.3+Math.sin(p*2*Math.PI*369)*.18+Math.sin(p*2*Math.PI*620)*.12;else{let y=p%.19;a[d]=Math.sin(y*2*Math.PI*(105+160*Math.exp(-y*35)))*Math.exp(-y*19)*.5+c*.7}}return this.buffers.size>40&&this.buffers.delete(this.buffers.keys().next().value),this.buffers.set(t,s),s}track(e){return this.sources.add(e),e.addEventListener("ended",()=>{this.sources.delete(e),e.disconnect()},{once:!0}),e}trigger(e,t,n,r,s=1,a=null){if(!this.ctx||this.ctx.state!=="running"||this.activeVoices>78||this.sources.size>1700)return;let o=this.ctx,c=e.genome,l=Math.max(o.currentTime,n),u=440*2**((t-69)/12),h=this.bus(e),d=e.character==="rhythmic",p=a&&["dha","dhin","ge"].includes(a),m=a&&["ti","ra","ki","ka","kat","ta"].includes(a),y=d?.003:c.attack,f=d?m?.11:p?.65:.3:at(r*.76+c.decay*.35,.16,3.8),g=l+y+f;this.activeVoices++;let v=o.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(at(c.filter*(d?m?1.6:p?.6:1:1),150,16e3),l),v.Q.value=c.resonance??.35;let x=o.createGain();x.gain.setValueAtTime(0,l),x.gain.linearRampToValueAtTime(.3*s,l+y),x.gain.exponentialRampToValueAtTime(1e-4,g),v.connect(x),x.connect(h.gain);let S=ls(c.seed+Math.round(l*371)+t>>>0);if(c.sine>.005){let N=this.track(o.createOscillator()),w=o.createGain();N.type="sine",N.frequency.setValueAtTime(d?u*(p?.7:m?2:1.6):u,l),d&&N.frequency.exponentialRampToValueAtTime(u*(p?.4:m?1.5:1.2),l+.08),N.detune.setValueAtTime((S()-.5)*c.drift,l),w.gain.value=c.sine*.88,N.connect(w),w.connect(v),N.start(l),N.stop(g+.015),N.addEventListener("ended",()=>w.disconnect(),{once:!0})}if(c.poly>.005)for(let N=0;N<3;N++){let w=this.track(o.createOscillator()),O=o.createGain(),G=c.ratios[N];if(w.type="sine",w.frequency.setValueAtTime(u*G,l),w.detune.value=(S()-.5)*c.drift*2,O.gain.value=c.poly*(N===0?.46:.27/(N+1)),w.connect(O),O.connect(v),N===0){let F=this.track(o.createOscillator()),ee=o.createGain();F.frequency.value=u*(d?1.73:1.002+c.family*.11),ee.gain.setValueAtTime(u*c.fm*.25,l),ee.gain.exponentialRampToValueAtTime(.01,g),F.connect(ee),ee.connect(w.frequency),F.start(l),F.stop(g),F.addEventListener("ended",()=>ee.disconnect(),{once:!0})}w.start(l),w.stop(g+.015),w.addEventListener("ended",()=>O.disconnect(),{once:!0})}if(c.grain>.005){let N=this.materialBuffer(c),w=d?3:c.density;for(let O=0;O<w;O++){let G=this.track(o.createBufferSource()),F=o.createGain(),ee=S()*(N.duration-.35),X=c.grainSize*(.6+S()*.8),j=l+O*Math.min(.055,f/w),se=at(u/261.626*(.97+S()*.06),.15,8);G.buffer=N,G.playbackRate.value=se,F.gain.setValueAtTime(0,j),F.gain.linearRampToValueAtTime(c.grain*(d?.38:.3)/Math.sqrt(w),j+X*.22),F.gain.linearRampToValueAtTime(0,j+X),G.connect(F),F.connect(v),G.start(j,ee),G.stop(j+X+.01),G.addEventListener("ended",()=>F.disconnect(),{once:!0})}}let A=this.track(o.createConstantSource()),C=o.createGain();C.gain.value=0,A.connect(C),C.connect(o.destination),A.start(l);let D=Math.max(g,l+c.density*.055+c.grainSize*1.4+.03);A.stop(D+.05),A.addEventListener("ended",()=>{v.disconnect(),x.disconnect(),C.disconnect(),this.activeVoices=Math.max(0,this.activeVoices-1)},{once:!0})}level(e){let t=this.buses.get(e);if(!t)return 0;let n=this.meters.get(e);n||(n=new Float32Array(256),this.meters.set(e,n)),t.analyser.getFloatTimeDomainData(n);let r=0;for(let s of n)r+=s*s;return Math.sqrt(r/n.length)}ensurePad(e){if(this.pads.has(e.id))return this.pads.get(e.id);let t=this.ctx,n=this.bus(e),r=t.createBiquadFilter(),s=t.createGain();r.type="lowpass",r.frequency.value=e.genome.filter,r.Q.value=.5,r.connect(s),s.gain.value=0,s.gain.setTargetAtTime(.7,t.currentTime,.6),s.connect(n.gain);let a=[];for(let c=0;c<12;c++){let l=this.track(t.createOscillator()),u=t.createGain();l.type="sine",l.frequency.value=220,u.gain.value=0,l.connect(u),u.connect(r),l.start(),a.push({osc:l,gain:u})}let o={voices:a,filter:r,amp:s,nextGrain:t.currentTime,counter:0,frame:null};return this.pads.set(e.id,o),o}updatePad(e,t){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx,r=this.ensurePad(e),s=e.genome,a=n.currentTime,o=e.pad?.smooth??3;(!e.pad?.freeze||!r.frame)&&(r.frame=t),t=r.frame,r.filter.frequency.setTargetAtTime(s.filter,a,.18),r.filter.Q.setTargetAtTime(s.resonance??.5,a,.3);for(let h=0;h<r.voices.length;h++){let d=r.voices[h],p=t.pitches[h%4],m=Math.floor(h/4),y=m===0?1:s.ratios[m]||m+1,f=at(440*2**((p-69)/12)*y,22,15e3);d.osc.frequency.setTargetAtTime(f,a,o),d.osc.detune.setTargetAtTime(Math.sin(a*.11+h)*s.drift,a,1);let g=m===0?s.sine*.14:s.poly*.075/(m+1),v=e.texture==="cloud"?.4:1;d.gain.gain.setTargetAtTime(g*v,a,.25)}let c=e.texture==="cloud"?12:6,l=at(.18+s.grainSize*2,.2,.85),u=this.materialBuffer(s);for(r.nextGrain=Math.max(r.nextGrain,a-.015);r.nextGrain<a+.14;){if(s.grain>.005&&this.sources.size<1500){let h=ls(s.seed+r.counter++),d=this.track(n.createBufferSource()),p=n.createGain(),m=r.nextGrain;d.buffer=u,d.playbackRate.value=at(440*2**((t.pitches[Math.floor(h()*t.pitches.length)]-69)/12)/261.626,.18,5),d.loop=!0,p.gain.setValueAtTime(0,m),p.gain.linearRampToValueAtTime(s.grain*(e.texture==="cloud"?.12:.075)/Math.sqrt(c*l),m+l*.5),p.gain.linearRampToValueAtTime(0,m+l),d.connect(p),p.connect(r.filter),d.start(m,h()*(u.duration-.1)),d.stop(m+l+.01),d.addEventListener("ended",()=>p.disconnect(),{once:!0})}r.nextGrain+=1/c}}releasePad(e){let t=this.pads.get(e);if(!t)return;this.pads.delete(e);let n=this.ctx.currentTime;t.amp.gain.setTargetAtTime(0,n,.06);for(let r of t.voices)try{r.osc.stop(n+.35)}catch{}setTimeout(()=>{for(let r of t.voices)r.gain.disconnect();t.filter.disconnect(),t.amp.disconnect()},400)}hush(){if(!this.ctx)return;for(let t of[...this.pads.keys()])this.releasePad(t);let e=this.ctx.currentTime;for(let t of this.sources)try{t.stop(e+.015)}catch{}for(let t of this.buses.values())t.gain.gain.cancelScheduledValues(e),t.gain.gain.setTargetAtTime(0,e,.008);this.activeVoices=0}async startCapture(){let e=this.ctx;if(!e)throw new Error("Le moteur audio n\u2019est pas d\xE9marr\xE9.");if(this.capture)throw new Error("Une capture est d\xE9j\xE0 en cours.");let t=[],n={chunks:t,first:null,node:null,kind:"worklet",stop:null},r=e.createGain();r.gain.value=0,r.connect(e.destination);try{if(!e.audioWorklet)throw new Error("worklet");if(!this.workletReady){let a="class ArcheoCapture extends AudioWorkletProcessor{constructor(){super();this.l=[];this.r=[];this.n=0;this.first=-1;this.port.onmessage=()=>{this.flush();this.port.postMessage({done:true});};}flush(){const L=new Float32Array(this.n),R=new Float32Array(this.n);let o=0;for(let k=0;k<this.l.length;k++){L.set(this.l[k],o);R.set(this.r[k],o);o+=this.l[k].length;}this.port.postMessage({L,R,first:this.first},[L.buffer,R.buffer]);this.l=[];this.r=[];this.n=0;}process(inputs){const i=inputs[0];if(!i||!i.length)return true;const l=i[0],r=i[1]||i[0];if(this.first<0)this.first=currentTime;this.l.push(new Float32Array(l));this.r.push(new Float32Array(r));this.n+=l.length;if(this.n>=8192)this.flush();return true;}}registerProcessor('archeo-capture',ArcheoCapture);";this.workletReady=e.audioWorklet.addModule(URL.createObjectURL(new Blob([a],{type:"text/javascript"})))}await this.workletReady;let s=new AudioWorkletNode(e,"archeo-capture",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});s.port.onmessage=a=>{if(a.data.done){n.flushed?.();return}n.first===null&&a.data.first>=0&&(n.first=a.data.first),a.data.L.length&&t.push([a.data.L,a.data.R])},this.master.connect(s),s.connect(r),n.node=s}catch{this.workletReady=null,n.kind="script";let s=e.createScriptProcessor(4096,2,2);s.onaudioprocess=a=>{n.first===null&&(n.first=a.playbackTime),t.push([new Float32Array(a.inputBuffer.getChannelData(0)),new Float32Array(a.inputBuffer.getChannelData(1))])},this.master.connect(s),s.connect(r),n.node=s}return n.startedAt=e.currentTime,n.stop=async()=>{if(this.capture!==n)return null;this.capture=null;try{this.master.disconnect(n.node)}catch{}n.kind==="worklet"&&await new Promise(l=>{n.flushed=l,setTimeout(l,500),n.node.port.postMessage("flush")});try{n.node.disconnect(),r.disconnect()}catch{}let s=0;for(let[l]of t)s+=l.length;let a=new Float32Array(s),o=new Float32Array(s),c=0;for(let[l,u]of t)a.set(l,c),o.set(u,c),c+=l.length;return{L:a,R:o,sampleRate:e.sampleRate,first:n.first??n.startedAt,kind:n.kind}},this.capture=n,n}startRecording(e){if(!window.MediaRecorder)throw new Error("L\u2019enregistrement audio n\u2019est pas disponible sur ce navigateur.");this.recDestination||(this.recDestination=this.ctx.createMediaStreamDestination(),this.master.connect(this.recDestination));let t=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg;codecs=opus"].find(s=>MediaRecorder.isTypeSupported(s)),n=new MediaRecorder(this.recDestination.stream,t?{mimeType:t}:{}),r=[];n.ondataavailable=s=>{s.data.size&&r.push(s.data)},n.onstop=()=>{e(new Blob(r,{type:n.mimeType}),n.mimeType.includes("mp4")?"m4a":n.mimeType.includes("ogg")?"ogg":"webm"),this.recording=null},n.start(250),this.recording=n}stopRecording(){this.recording?.state==="recording"&&this.recording.stop()}};var o0=[["rayon","distance au centre (r\xE8gle Arch\xE9ophone)"],["eclat","\xE9clat (brillante = grave)"],["couleur","couleur B\u2212V (bleue = aigu\xEB)"]],l0=[["trace","Trac\xE9 \u2014 une note par \xE9toile, dans l\u2019ordre du dessin ; la longueur des ar\xEAtes fait le rythme"],["traceGlisse","Trac\xE9 continu \u2014 toute la ligne, en notes conjointes (outil Trace d\u2019Arch\xE9ophone)"],["crayon","Crayon \u2014 chaque \xE9toile plac\xE9e par son angle autour du centre"],["crayonCiel","Crayon tournant \u2014 angle compt\xE9 depuis le z\xE9nith : la m\xE9lodie tourne avec le ciel"]],a0=Math.PI/180,hp=[-12,0,0,12],W1=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0};function q1(i){return i.type==="editorial"&&i.key?"fig:"+i.key:"trace:"+((i.edgeIds||[]).map(([t,n])=>t+">"+n).join("|")||[...i.vertexIds||[]].sort().join("|"))}function dp(){return{v:2,seed:null,family:null,scale:null,register:null,octaves:2,pitch:"rayon",volume:.7,space:.55,beats:0,passages:!0,pad:!1}}function c0(i){if(!i||typeof i!="object")return null;let e=dp(),t=(s,a,o,c)=>Number.isFinite(+s)&&s!==null&&s!==""?at(+s,o,c):a,n=(s,a,o)=>s==null||!Number.isFinite(+s)?null:at(+s,a,o),r={v:2,seed:i.seed===null||i.seed===void 0||!Number.isFinite(+i.seed)?null:+i.seed>>>0,family:i.family===null||i.family===void 0?null:Math.round(n(i.family,0,Wi.length-1)),scale:Object.hasOwn(Kt,i.scale)?i.scale:null,register:i.register===null||i.register===void 0?null:Math.round(n(i.register,-24,24)),octaves:Math.round(t(i.octaves,e.octaves,1,4)),pitch:o0.some(s=>s[0]===i.pitch)?i.pitch:"rayon",volume:t(i.volume,e.volume,0,1),space:t(i.space,e.space,0,1),beats:Math.round(t(i.beats,0,0,64)),passages:i.passages!==!1,pad:!!i.pad};return i.v===2&&typeof i.on=="boolean"?r.on=i.on:i.on===!0&&(r.on=!0),i.v!==2&&(r.seed=null,r.family=null,r.scale=null,r.beats=0),r}var en=i=>i.sound||(i.sound=dp());function pp({getLayers:i,positions:e,objects:t,getSky:n,onState:r=()=>{}}){let s=new Sl,a={on:!1,tempo:72,volume:.65,reading:"trace",scale:"pentatonic",root:50,follow:!0,max:6},o=new Map,c={id:"pap-preview",genome:s0(1,0),volume:.8,character:"melodic",texture:"notes",pad:{smooth:1,spread:.6,freeze:!1}},l=0,u=null,h=0,d=0,p={triggers:0,passages:0,strums:0},m=new R,y=new R,f=new R,g=new R,v=new R(0,1,0),x=new R,S=H=>new R(e[H*3],e[H*3+1],e[H*3+2]);function A(H){let Q=en(H),$=W1(q1(H)),ue=Q.register??hp[($>>>7)%hp.length];return{s:Q,h:$,seed:Q.seed??$,family:Q.family??$%Wi.length,scale:Q.scale??a.scale,root:at(a.root+ue,24,84),register:ue,octaves:Q.octaves,pitch:Q.pitch}}let C=H=>H.visible&&H.verts?.length&&!H.active&&(a.follow?H.sound?.on!==!1:H.sound?.on===!0),D=H=>({root:H.root,scale:H.scale,octaves:H.octaves,resolution:"auto",placement:"gesture"});function N(H,Q=null){let $=A(H),ue=H.verts||[],re=new R;for(let le of ue)re.add(S(le));if(!ue.length||!re.lengthSq())return{p:$,seq:null,notes:[],centre:re,path:[]};re.normalize();let te=le=>Math.acos(at(S(le).dot(re),-1,1)),he=Math.max(1e-6,...ue.map(te)),K=ue.map(le=>t[le].V),be=Math.min(...K),ye=Math.max(...K),T=le=>{let Ae=t[le];return $.pitch==="eclat"?ye>be?(Ae.V-be)/(ye-be):.5:$.pitch==="couleur"?1-at(((Ae.bv??.6)+.3)/2.1):te(le)/he},_=le=>at(1.15-(t[le].V+1.5)/8,.35,1.1),z=D($),B=H.edges?.length?a.reading:a.reading.startsWith("trace")?"crayon":a.reading,M=ue.map(le=>({i:le,midi:n0(_l(at(T(le)),z),z),accent:_(le)})),E=a.tempo;if(B==="trace"||B==="traceGlisse"){let le=[],Ae=0,U=-1;for(let[ie,Ee]of H.edges){let Xe=S(ie),Pe=S(Ee),Ue=Xe.angleTo(Pe),Oe=Math.max(2,Math.ceil(Ue/a0)),gt=T(ie),ht=T(Ee),V=_(ie),Ge=_(Ee),rt=Math.sin(Ue)||1;for(let we=U===ie?1:0;we<=Oe;we++){let dt=we/Oe,It=Ue>1e-6?Xe.clone().multiplyScalar(Math.sin((1-dt)*Ue)/rt).addScaledVector(Pe,Math.sin(dt*Ue)/rt):Xe.clone(),Lt=$.pitch==="rayon"?Math.acos(at(It.clone().normalize().dot(re),-1,1))/he:gt+(ht-gt)*dt;le.push({s:Ae+dt*Ue,r:at(Lt),a:V+(Ge-V)*dt,q:It.normalize(),star:we===0?ie:we===Oe?Ee:-1})}Ae+=Ue,U=Ee}let Y=Ae/Math.max(1,H.edges.length),ae=Math.max(1e-6,B==="trace"?Ae+Y:Ae),me=H.sound?.beats||at(Math.round(ae/a0/5),4,32),xe;if(B==="trace"){let ie=le.filter(Xe=>Xe.star>=0),Ee=ie.map(Xe=>({phase:Xe.s/ae,r:at(T(Xe.star)),i:Xe.star}));xe=Ml(r0(Ee),me*60/E,z,E,!0),xe.events.forEach((Xe,Pe)=>{let Ue=ie[Pe];Ue&&(Xe.star=Ue.star,Xe.accent=_(Ue.star))})}else{xe=Ml(le.map(Ee=>({t:Ee.s/ae,r:Ee.r})),me*60/E,z,E,!1);let ie=le.map(Ee=>({t:Ee.s/ae,r:Ee.a}));for(let Ee of xe.events)Ee.accent=i0(ie,Ee.step/xe.steps)}let fe=le.map(ie=>({t:ie.s/ae,q:ie.q}));return B==="trace"&&fe.length&&fe.push({t:1,q:fe[fe.length-1].q}),{p:$,seq:xe,notes:M,centre:re,path:fe,reading:B}}let k=B==="crayonCiel"&&Q?Q:null,L=re.clone();k&&L.applyMatrix4(k),f.copy(v).addScaledVector(L,-L.y),f.lengthSq()<1e-8&&f.set(0,0,-1),f.normalize(),g.crossVectors(f,L);let Z=ue.map((le,Ae)=>{let U=S(le);k&&U.applyMatrix4(k);let Y=U.sub(L);return{phase:(Math.atan2(Y.dot(g),Y.dot(f))/(2*Math.PI)%1+1)%1,r:at(T(le)),i:le,a:M[Ae].accent}}),q=H.sound?.beats||at(ue.length*2,4,32),J=r0(Z),Me=Ml(J,q*60/E,z,E,!0),Ce=[...Z].sort((le,Ae)=>le.phase-Ae.phase);return Me.events.forEach((le,Ae)=>{le.accent=Ce[Ae]?.a??.8,le.star=Ce[Ae]?.i}),{p:$,seq:Me,notes:M,centre:re,path:Ce.map(le=>({t:le.phase,q:S(le.i),star:le.i})),reading:B}}let w=(H,Q,$)=>[Q,a.reading,a.tempo,(H.edgeIds||[]).join(";"),H.verts.join(","),$.scale,$.root,$.octaves,$.pitch,H.sound?.beats].join("|");function O(H,Q){let $=s0(H.seed,H.family);return $.space=Q,$}function G(H,Q){let $=o.get(H.id),ue=A(H),re=w(H,Q.stamp,ue);if($||($={strate:{id:"pap-"+H.id,genome:null,volume:0,character:"melodic",texture:"notes",pad:{smooth:1.4,spread:.6,freeze:!1}},sig:"",sched:0,gsig:""},o.set(H.id,$)),$.sig!==re||a.reading==="crayonCiel"){let he=N(H,Q.matrix);Object.assign($,{sig:re,mel:he,prev:$.sig===re?$.prev:null})}let te=ue.seed+":"+ue.family;return $.gsig!==te&&($.strate.genome=O(ue,H.sound.space),$.filter0=$.strate.genome.filter,$.gsig=te),$.strate.genome.space=H.sound.space,$}function F(H){let Q=o.get(H);Q&&(s.ctx&&(s.releasePad(Q.strate.id),s.removeBus(Q.strate.id)),o.delete(H))}function ee(){let H=s.ctx;if(!H||H.state!=="running"||!a.on)return;let Q=n(),$=H.currentTime,ue=u==null?0:Q.tDays-u;u=Q.tDays;let re=!!Q.strobo&&ue!==0||Math.abs(ue)>.45,te=ue<0?-1:1,he=re&&$-d>.12;he&&(d=$),x.crossVectors(Q.gaze,v);let K=x.length();K>.001&&x.multiplyScalar(1/K);let be=[];for(let _ of i()){if(!C(_))continue;let z=new R;for(let B of _.verts)z.add(S(B));z.lengthSq()&&(z.normalize().applyMatrix4(Q.matrix),be.push({layer:_,cen:z,look:.3+.7*(1+z.dot(Q.gaze))/2}))}be.sort((_,z)=>z.look-_.look);let ye=new Set,T=24;for(let{layer:_,cen:z,look:B}of be.slice(0,a.max)){ye.add(_.id);let M=_.sound||en(_),E=G(_,Q),k=E.mel.seq;if(!k||!k.events.length)continue;y.copy(z);let L=Math.asin(at(y.y,-1,1))/a0,Z=Q.observer?Gt.smoothstep(L,-3,6):1;E.strate.volume=M.volume*Z*B/Math.sqrt(Math.max(1,Math.min(be.length,a.max))/2),E.strate.genome.pan=K>.001?at(y.dot(x)*.85,-.9,.9):0,E.strate.genome.filter=E.filter0*(Q.observer?.3+.7*Math.pow(at(L/50),.6):1),s.bus(E.strate),s.updateBus(E.strate,Z>.002),E.vis=Z,E.alt=L,E.look=B;let q=k.beats*60/a.tempo,J=q/k.steps;E.cycle=q;let Me=Math.max(E.sched,$+.02),Ce=$+.14;if(E.sched=Ce,Z>.02){let U=Math.floor((Me-h)/q);for(let Y=U;Y<=U+1&&T>0;Y++)for(let ae of k.events){let me=h+Y*q+ae.step*J;me<Me||me>=Ce||T<=0||(s.trigger(E.strate,ae.midi,me,Math.max(.08,ae.length*J*.95),ae.accent??.8),T--,p.triggers++,E.hit={at:me,t:ae.step/k.steps,star:ae.star})}}let le=E.mel.notes,Ae=new Float32Array(le.length*2);for(let U=0;U<le.length;U++)m.copy(S(le[U].i)).applyMatrix4(Q.matrix),Ae[U*2]=m.y,Ae[U*2+1]=m.x;if(Q.observer&&M.passages&&E.prev&&E.prev.length===Ae.length&&!re&&ue!==0){let U=up(E.mel.p.scale);for(let Y=0;Y<le.length&&T>0;Y++){let ae=E.prev[Y*2],me=E.prev[Y*2+1],xe=Ae[Y*2],fe=Ae[Y*2+1],ie=null,Ee=.6;ae<0&&xe>=0?ie=le[Y].midi:ae>=0&&xe<0?(ie=le[Y].midi-U,Ee=.3):xe>0&&(te>0?me>0&&fe<=0:me<0&&fe>=0)&&(ie=le[Y].midi+U),ie!=null&&(c.genome=E.strate.genome,c.volume=M.volume*B*.9,s.bus(c),s.updateBus(c),s.trigger(c,ie,$+.02,Ee,le[Y].accent),T--,p.passages++)}}if(E.prev=Ae,he&&M.passages&&Z>.02&&([...le].sort((U,Y)=>U.midi-Y.midi).slice(0,8).forEach((U,Y)=>s.trigger(E.strate,U.midi,$+.02+Y*.03,.35,U.accent)),p.strums++),M.pad&&Z>.002){let U=[...le].sort((Y,ae)=>ae.accent-Y.accent).slice(0,4).map(Y=>Y.midi);for(;U.length<4;)U.push(U[0]);E.strate.texture="pad",s.updatePad(E.strate,{pitches:U}),E.padOn=!0}else E.padOn&&(s.releasePad(E.strate.id),E.padOn=!1,E.strate.texture="notes")}for(let _ of[...o.keys()])ye.has(_)||F(_)}async function X(H){if(H)await s.init(),s.setMaster(a.volume),a.on=!0,h=s.ctx.currentTime,u=null,clearInterval(l),l=setInterval(ee,25);else if(a.on=!1,clearInterval(l),l=0,s.ctx){s.hush();for(let Q of[...o.keys()])F(Q)}return r(a),a.on}function j(H){let Q=A(H);c.genome=O(Q,H.sound?.space??.55),c.volume=Math.max(.35,H.sound?.volume??.7),s.bus(c),s.updateBus(c)}function se(H,Q){if(!a.on||!s.ctx)return null;let $={...H,verts:H.verts.includes(Q)?H.verts:[...H.verts,Q]},ue=N($).notes.find(re=>re.i===Q);return ue?(j(H),s.trigger(c,ue.midi,s.ctx.currentTime+.02,.7,ue.accent),ue.midi):null}function ve(H){if(!a.on||!s.ctx||!H.verts?.length)return[];let{seq:Q}=N(H);if(!Q)return[];j(H);let $=Math.min(Q.beats*60/a.tempo,8),ue=$/Q.steps,re=s.ctx.currentTime+.05;for(let te of Q.events)s.trigger(c,te.midi,re+te.step*ue,Math.max(.08,te.length*ue*.95),te.accent??.8);return Q.events.map(te=>te.midi)}return{master:a,engine:s,setOn:X,playStar:se,audition:ve,tick:ee,melody:N,sounds:C,setTempo(H){a.tempo=at(+H||72,20,240),r(a)},setVolume(H){a.volume=at(+H,0,1),s.setMaster(a.volume),r(a)},setReading(H){l0.some(Q=>Q[0]===H)&&(a.reading=H),r(a)},setScale(H){Object.hasOwn(Kt,H)&&(a.scale=H),r(a)},setRoot(H){a.root=at(Math.round(+H)||50,33,72),r(a)},setFollow(H){a.follow=!!H,r(a)},vary(H){en(H).seed=e0()},notesOf(H){let Q=N(H);return Q.seq?Q.seq.events.map($=>$.midi):[]},sounding(){return i().filter(C).length},playheads(){if(!a.on||!s.ctx)return[];let H=s.ctx.currentTime,Q=[];for(let[$,ue]of o){if(!ue.mel?.path?.length||!ue.cycle||!(ue.vis>.02))continue;let re=((H-h)/ue.cycle%1+1)%1,te=ue.mel.path,he;if(ue.mel.reading.startsWith("trace")){let be=1;for(;be<te.length-1&&te[be].t<re;)be++;let ye=te[be-1],T=te[be],_=at((re-ye.t)/Math.max(1e-6,T.t-ye.t));he=ye.q.clone().lerp(T.q,_).normalize()}else{let be=te.length-1;for(let ye=0;ye<te.length;ye++)te[ye].t<=re&&(be=ye);he=te[be].q.clone()}let K=ue.hit&&H-ue.hit.at>=0&&H-ue.hit.at<.25?1-(H-ue.hit.at)/.25:0;Q.push({id:$,q:he,pulse:K,level:ue.vis*(ue.look??1)})}return Q},debug(){return{on:a.on,state:s.ctx?.state||"none",reading:a.reading,voices:[...o.entries()].map(([H,Q])=>({id:H,vis:+(Q.vis??0).toFixed(3),alt:+(Q.alt??0).toFixed(1),level:s.level(Q.strate.id),events:Q.mel?.seq?.events.length||0,notes:Q.mel?.notes.length||0})),stats:{...p},active:s.activeVoices}}}}var j1=[["","auto (d\u2019apr\xE8s la figure)"],["-24","\u22122 octaves"],["-12","\u22121 octave"],["0","registre de l\u2019orchestre"],["12","+1 octave"],["24","+2 octaves"]];function mp({objects:i,byId:e,$:t,onChange:n,view:r,catalogVersion:s,getScene:a,getView:o,notify:c,orchestra:l,nameOf:u=h=>i[h].name}){let h=[],d=null,p=null,m=-1,y=1,f=t("figSearch"),g=t("figList"),v=t("userList"),x=t("editor"),S=t("editorStep"),A=t("editorName"),C=[t("trace"),t("newTrace")],D=U=>{U.edges=[],U.unresolved=[],U.verts=[],U.edgeIds=U.edgeIds||[];for(let[ae,me]of U.edgeIds){let xe=e.get(ae),fe=e.get(me);xe===void 0&&U.unresolved.push(ae),fe===void 0&&U.unresolved.push(me),xe!==void 0&&fe!==void 0&&xe!==fe&&U.edges.push([xe,fe])}let Y=U.memberIds||[];for(let ae of Y){let me=e.get(ae);me===void 0?U.unresolved.push(ae):U.verts.push(me)}for(let[ae,me]of U.edges)U.verts.push(ae,me);U.verts=[...new Set(U.verts)],U.unresolved=[...new Set(U.unresolved)],U.vertexIds=[...new Set([...Y,...U.edgeIds.flat()])]},N=()=>{let U=new Set;for(let Y of h)if(Y.visible)for(let ae of Y.verts)U.add(ae);return U},w=[...ia.map(U=>({...U,edgeIds:U.chains.flatMap(Y=>Y.slice(1).map((ae,me)=>[Y[me],ae])),memberIds:[]})),...pl.map(U=>{let Y=[...U.chains||[],...U.mirror&&ia.find(ae=>ae.key===U.mirror)?.chains||[]];return{...U,edgeIds:Y.flatMap(ae=>ae.slice(1).map((me,xe)=>[ae[xe],me])),memberIds:U.vertices,label:U.short,tone:"meso",edgeStatus:Y.length?"ar\xEAtes : trac\xE9 moderne transpos\xE9, non attest\xE9":""}})],O=t("figCollection");function G(U){T(),n(U)}function F(U){S.textContent=U,t("status").textContent=U}function ee(){p||(p={id:"user-"+Date.now().toString(36)+"-"+y++,type:"user",title:"Trac\xE9 "+y,style:"plein",visible:!0,edgeIds:[],edges:[],verts:[],vertexIds:[],unresolved:[],active:!0,status:"figure personnelle"},p.sound=en(p),Ce(),h.push(p),m=-1,A.value=p.title,x.hidden=!1,document.body.dataset.drawing="true",C.forEach(U=>{U.setAttribute("aria-pressed","true"),U.textContent="Terminer"}),F("1 \xB7 Choisissez la premi\xE8re \xE9toile."),G("draw-start"))}function X(){if(!p)return;p.title=A.value.trim()||p.title,p.active=!1,p.edges.length||h.splice(h.indexOf(p),1);let U=p;p=null,m=-1,U.edges.length&&_(U)&&setTimeout(()=>l?.audition(U),120),x.hidden=!0,document.body.dataset.drawing="false",C.forEach(Y=>{Y.setAttribute("aria-pressed","false"),Y.textContent="Tracer"}),F(U.edges.length?`${U.title} \xB7 ${U.edges.length} ar\xEAte${U.edges.length>1?"s":""} enregistr\xE9e${U.edges.length>1?"s":""}.`:"Trac\xE9 abandonn\xE9 (aucune ar\xEAte)."),G("draw-stop")}function j(){if(!p)return;let U=p.edgeIds.pop();U?(m=e.get(U[0])??-1,D(p),F("Derni\xE8re ar\xEAte retir\xE9e.")):(m=-1,F("Rien \xE0 annuler. Choisissez la premi\xE8re \xE9toile.")),G("draw-undo")}function se(){p&&(m=-1,F("Nouvelle ligne \xB7 choisissez son premier point."),G("draw-lift"))}function ve(U){if(!p)return!1;if(U<0)return F("Aucune \xE9toile sous le pointeur. Rapprochez-vous ou zoomez."),!1;let Y=i[U];if(Y.band===4)return F("Les plan\xE8tes ne font pas partie des trac\xE9s."),!1;if(m===U)return F(u(U)+" est d\xE9j\xE0 le point de d\xE9part."),!1;if(m>=0){let ae=i[m].id,me=Y.id;p.edgeIds.some(([xe,fe])=>xe===ae&&fe===me||xe===me&&fe===ae)||p.edgeIds.push([ae,me]),D(p),F(`${u(m)} \u2192 ${u(U)} \xB7 ${p.edges.length} ar\xEAte${p.edges.length>1?"s":""}. \xC9toile suivante, ou \xAB Nouvelle ligne \xBB.`)}else F(`D\xE9part : ${u(U)}. Choisissez la deuxi\xE8me \xE9toile.`);return m=U,_(p)&&l?.playStar(p,U),G("draw-edge"),!0}function H(U){let Y=w.find(me=>me.key===U),ae=h.find(me=>me.key===U);return ae||(ae={id:"fig-"+U,key:U,type:"editorial",title:Y.title,label:Y.label,tone:Y.tone,zodiac:!!Y.zodiac,style:"plein",visible:!0,edgeIds:Y.edgeIds.slice(),memberIds:Y.memberIds.slice(),collection:Y.collection,status:Y.status,source:Y.source||"Pal\xE9ophone, trac\xE9 \xE9ditorial simplifi\xE9 (2026) ; identifications HYG v4.1 / HIP",note:Y.note},D(ae),h.push(ae),ae)}function Q(U,{center:Y=!1}={}){let ae=w.find(xe=>xe.key===U),me=h.find(xe=>xe.key===U);return me?me.visible=!0:(me={id:"fig-"+U,key:U,type:"editorial",title:ae.title,label:ae.label,tone:ae.tone,zodiac:!!ae.zodiac,style:"plein",visible:!0,edgeIds:ae.edgeIds.slice(),memberIds:ae.memberIds.slice(),collection:ae.collection,status:ae.status,source:ae.source||"Pal\xE9ophone, trac\xE9 \xE9ditorial simplifi\xE9 (2026) ; identifications HYG v4.1 / HIP",note:ae.note},D(me),h.push(me)),Y&&r(...ae.view),G("layer-add"),me}function $(U){U.visible=!U.visible,G("layer-toggle")}function ue(U){U===p&&X();let Y=h.indexOf(U);Y<0||(h.splice(Y,1),G("layer-remove"),c(`\xAB ${U.title} \xBB retir\xE9.`,{label:"Annuler",action:()=>{h.splice(Math.min(Y,h.length),0,U),G("layer-restore")}}))}function re(U){U.style=ml[(ml.indexOf(U.style)+1)%ml.length],G("layer-style")}let te={plein:"\u2501",tirets:"\u254D",pointill\u00E9:"\u2504"};function he({title:U,meta:Y,visible:ae,style:me,onToggle:xe,onStyle:fe,onCenter:ie,onRemove:Ee,onRename:Xe,warn:Pe,noStyle:Ue,sound:Oe}){let gt=document.createElement("li");gt.className="layerRow"+(ae?" on":"");let ht=document.createElement("button");ht.type="button",ht.className="eye",ht.setAttribute("aria-pressed",String(ae)),ht.setAttribute("aria-label",(ae?"Masquer ":"Afficher ")+U),ht.textContent=ae?"\u25CF":"\u25CB",ht.addEventListener("click",xe);let V=document.createElement("div");if(V.className="layerBody",Xe){let we=document.createElement("input");we.className="rename",we.value=U,we.maxLength=60,we.setAttribute("aria-label","Nom du trac\xE9"),we.addEventListener("change",()=>Xe(we.value.trim()||U)),V.append(we)}else{let we=document.createElement("div");we.className="layerTitle",we.textContent=U,V.append(we)}let Ge=document.createElement("div");if(Ge.className="layerMeta",Ge.textContent=Y,V.append(Ge),Pe){let we=document.createElement("div");we.className="layerWarn",we.textContent=Pe,V.append(we)}let rt=document.createElement("div");if(rt.className="layerTools",Oe){let we=document.createElement("button");we.type="button",we.className="soundBtn",we.setAttribute("aria-pressed",String(Oe.on)),we.title=Oe.on?"Son : on \u2014 couper cette formation":"Son : off \u2014 faire jouer cette formation (Arch\xE9ophone)",we.setAttribute("aria-label",(Oe.on?"Couper le son de ":"Faire sonner ")+U),we.textContent="\u266A",we.addEventListener("click",Oe.onSwitch);let dt=document.createElement("button");dt.type="button",dt.className="soundEdBtn",dt.setAttribute("aria-expanded",String(Oe.open)),dt.title="\xC9diteur de son",dt.setAttribute("aria-label","\xC9diteur de son de "+U),dt.textContent="\u270E",dt.addEventListener("click",Oe.onEdit),rt.append(we,dt)}if(!Ue){let we=document.createElement("button");we.type="button",we.className="styleBtn",we.title="Style du trait : "+me,we.setAttribute("aria-label","Style du trait : "+me),we.textContent=te[me],we.addEventListener("click",fe),rt.append(we)}if(ie){let we=document.createElement("button");we.type="button",we.className="centerBtn",we.title="Centrer la vue",we.setAttribute("aria-label","Centrer la vue sur "+U),we.textContent="\u25CE",we.addEventListener("click",ie),rt.append(we)}if(Ee){let we=document.createElement("button");we.type="button",we.className="removeBtn",we.title="Retirer",we.setAttribute("aria-label","Retirer "+U),we.textContent="\xD7",we.addEventListener("click",Ee),rt.append(we)}return gt.append(ht,V,rt),gt}function K(U,Y){for(let ae of w){if(ae.collection!==U)continue;let me=h.find(xe=>xe.key===ae.key);if(Y)if(me)me.visible=!0;else{let xe=H(ae.key);xe.visible=!0}else me&&(me.visible=!1)}G("collection-toggle")}function be(U){let Y=w.filter(me=>me.collection===U);return{on:Y.filter(me=>h.find(xe=>xe.key===me.key&&xe.visible)).length,total:Y.length}}function ye(){let U=t("collToggles");if(U){U.replaceChildren();for(let[Y,ae]of Object.entries(Yu)){let me=be(Y),xe=document.createElement("button");xe.type="button",xe.className="collToggle"+(Y==="mesopotamie"?" meso":"");let fe=me.on===me.total&&me.total>0;xe.setAttribute("aria-pressed",String(fe)),xe.textContent=`${ae.split(" \xB7 ")[0]} \xB7 ${me.on}/${me.total}`,xe.title=fe?"Tout masquer":"Tout afficher",xe.addEventListener("click",()=>K(Y,!fe)),U.append(xe)}}}function T(){ye();let U=(f.value||"").trim().toLowerCase(),Y=O?O.value:"all";g.replaceChildren();let ae=a().year!=="now",me=null;for(let ie of w){if(Y!=="all"&&ie.collection!==Y||U&&!(ie.title+" "+(ie.status||"")).toLowerCase().includes(U))continue;if(Y==="all"&&ie.collection!==me){me=ie.collection;let Ue=document.createElement("li");Ue.className="collHead",Ue.textContent=Yu[ie.collection]||ie.collection,g.append(Ue)}let Ee=h.find(Ue=>Ue.key===ie.key),Xe=!!(Ee&&Ee.visible),Pe=ie.collection==="mesopotamie"?`${ie.memberIds.length} \xE9toile${ie.memberIds.length>1?"s":""}${ie.edgeIds.length?" \xB7 "+ie.edgeStatus:", sans ar\xEAte"}`:`${ie.edgeIds.length} ar\xEAtes`;g.append(he({title:ie.title,visible:Xe,style:Ee?Ee.style:"plein",noStyle:!ie.edgeIds.length,meta:`${ie.zodiac?"zodiaque \xB7 ":""}${ie.status} \xB7 ${Pe}`+(ae&&ie.collection==="actuel"?" \xB7 r\xE9trospectif":""),onToggle:()=>Ee?$(Ee):Q(ie.key),onStyle:()=>re(Ee||Q(ie.key)),onCenter:()=>{Ee||Q(ie.key),r(...ie.view)},sound:{on:!!Ee&&Ee.visible&&_(Ee),open:!!Ee&&d===Ee.id,onSwitch:()=>Ee?z(Ee):z(Q(ie.key),!0),onEdit:()=>B(Ee||Q(ie.key))}})),Ee&&d===Ee.id&&g.append(L(Ee))}v.replaceChildren();let xe=h.filter(ie=>ie.type==="user"||ie.type==="editorial"&&!ie.key);for(let ie of xe)v.append(he({title:ie.title,visible:ie.visible,style:ie.style,meta:(ie===p?"en cours \xB7 ":"")+`${ie.edges.length} ar\xEAte${ie.edges.length>1?"s":""}`+(ie.source?" \xB7 "+ie.source:""),warn:ie.unresolved?.length?`${ie.unresolved.length} \xE9toile(s) non r\xE9solue(s) : ${ie.unresolved.slice(0,3).join(", ")}${ie.unresolved.length>3?"\u2026":""}`:"",onToggle:()=>$(ie),onStyle:()=>re(ie),onRemove:()=>ue(ie),onRename:Ee=>{ie.title=Ee,ie===p&&(A.value=Ee),G("layer-rename")},sound:{on:ie.visible&&_(ie),open:d===ie.id,onSwitch:()=>z(ie),onEdit:()=>B(ie)}})),d===ie.id&&v.append(L(ie));t("userEmpty").hidden=xe.length>0;let fe=h.filter(ie=>ie.visible).length;t("layerCount").textContent=`${fe} / ${h.length}`}function _(U){return l?l.master.follow?U.sound?.on!==!1:U.sound?.on===!0:!1}async function z(U,Y){let ae=en(U);if(ae.on=Y??(U.visible?!_(U):!0),ae.on){U.visible=!0;try{l&&!l.master.on&&await l.setOn(!0)}catch(me){ae.on=!1,c("Son indisponible : "+me.message)}ae.on&&l?.audition(U)}Ce(),G("sound")}function B(U){en(U),d=d===U.id?null:U.id,T()}function M(U){U&&T(),n("sound")}function E(U,Y,ae){let me=new Map;if(ae){let xe=document.createElement("option");xe.value="",xe.textContent=ae,U.append(xe)}for(let[xe,fe]of Object.entries(Kt)){if(!me.has(fe.group)){let Ee=document.createElement("optgroup");Ee.label=fe.group,me.set(fe.group,Ee),U.append(Ee)}let ie=document.createElement("option");ie.value=xe,ie.textContent=fe.name,me.get(fe.group).append(ie)}U.value=Y??""}function k(U,Y){{let ae=document.createElement("option");ae.value="",ae.textContent="auto (d\u2019apr\xE8s la figure)",U.append(ae)}Wi.forEach((ae,me)=>{let xe=document.createElement("option");xe.value=me,xe.textContent=`${ae.name} \xB7 ${ae.category.toLowerCase()}`,U.append(xe)}),U.value=Y==null?"":String(Y)}function L(U){let Y=en(U),ae=document.createElement("li");ae.className="soundEd";let me=(et,vt,lt)=>{let Ct=document.createElement("label");Ct.className="sedField";let Tt=document.createElement("span");return Tt.textContent=et,Ct.append(Tt,vt),lt&&Ct.append(lt),Ct},xe=(et,vt,lt,Ct,Tt,pn)=>{let zt=document.createElement("input");zt.type="range",zt.min=lt,zt.max=Ct,zt.step=Tt,zt.value=Y[vt];let tn=document.createElement("output");return tn.textContent=pn(Y[vt]),zt.addEventListener("input",()=>{Y[vt]=+zt.value,tn.textContent=pn(Y[vt]),M(!1)}),me(et,zt,tn)},fe=(et,vt,lt)=>{let Ct=document.createElement("label");Ct.className="sedCheck",Ct.title=lt;let Tt=document.createElement("input");Tt.type="checkbox",Tt.checked=!!Y[vt],Tt.addEventListener("change",()=>{Y[vt]=Tt.checked,M(!1)});let pn=document.createElement("span");return pn.textContent=et,Ct.append(Tt,pn),Ct},ie=document.createElement("div");ie.className="sedHead";let Ee=_(U),Xe=document.createElement("button");Xe.type="button",Xe.className="small",Xe.setAttribute("aria-pressed",String(Ee)),Xe.textContent=Ee?"\u266A son : on":"\u266A son : off",Xe.addEventListener("click",()=>z(U));let Pe=document.createElement("button");Pe.type="button",Pe.className="small",Pe.textContent="\xC9couter",Pe.title="Jouer une fois la m\xE9lodie de la figure",Pe.addEventListener("click",async()=>{try{l&&!l.master.on&&await l.setOn(!0),l?.audition(U)}catch(et){c("Son indisponible : "+et.message)}});let Ue=document.createElement("button");Ue.type="button",Ue.className="small",Ue.textContent="Varier le timbre",Ue.title="Tirer une autre mati\xE8re (nouvelle graine) ; la m\xE9lodie ne change pas",Ue.addEventListener("click",()=>{l?.vary(U),l?.audition(U),M(!1)});let Oe=document.createElement("button");Oe.type="button",Oe.className="small",Oe.textContent="R\xE9glages d\u2019origine",Oe.title="Revenir \xE0 la m\xE9lodie et au timbre calcul\xE9s d\u2019apr\xE8s la figure",Oe.addEventListener("click",()=>{let et=Y.on;Object.assign(Y,{seed:null,family:null,scale:null,register:null,octaves:2,pitch:"rayon",beats:0,volume:.7,space:.55,passages:!0,pad:!1}),et===void 0&&delete Y.on,l?.audition(U),M(!0)}),ie.append(Xe,Pe,Ue,Oe);let gt=(et,vt,lt,Ct)=>et.addEventListener("change",()=>{Y[lt]=et.value===""?null:Ct(et.value),dt(),l?.audition(U),M(!1)}),ht=document.createElement("select");ht.setAttribute("aria-label","Mati\xE8re"),k(ht,Y.family),gt(ht,Y.family,"family",Number);let V=document.createElement("select");V.setAttribute("aria-label","Gamme"),E(V,Y.scale,"\u2014 gamme de l\u2019orchestre \u2014"),gt(V,Y.scale,"scale",String);let Ge=document.createElement("select");Ge.setAttribute("aria-label","Registre");for(let[et,vt]of j1){let lt=document.createElement("option");lt.value=et,lt.textContent=vt,Ge.append(lt)}Ge.value=Y.register===null||Y.register===void 0?"":String(Y.register),gt(Ge,Y.register,"register",Number);let rt=document.createElement("p");rt.className="muted tiny sedDoc";let we=document.createElement("p");we.className="tiny sedNotes";let dt=()=>{let et=l?.melody(U),vt=et?.p.scale||Y.scale||"pentatonic";if(rt.textContent=`${Kt[vt].name} \u2014 ${Kt[vt].doc||""}`,!et||!et.seq){we.textContent="Aucune \xE9toile r\xE9solue.";return}let lt=et.seq.events,Ct=lt.slice(0,32).map(Tt=>t0(Tt.midi)).join(" ");we.textContent=`M\xE9lodie (${{trace:"trac\xE9",traceGlisse:"trac\xE9 continu",crayon:"crayon",crayonCiel:"crayon tournant"}[et.reading]}, ${et.seq.beats} temps, ${lt.length} notes, ${Wi[et.p.family].name}) : ${Ct}${lt.length>32?" \u2026":""}`},It=document.createElement("select");It.setAttribute("aria-label","Hauteur des notes");for(let[et,vt]of o0){let lt=document.createElement("option");lt.value=et,lt.textContent=vt,It.append(lt)}It.value=Y.pitch,It.addEventListener("change",()=>{Y.pitch=It.value,dt(),l?.audition(U),M(!1)});let Lt=xe("\xC9tendue","octaves",1,4,1,et=>`${et} p\xE9riode${et>1?"s":""}`);Lt.querySelector("input").addEventListener("change",()=>{dt(),l?.audition(U)});let Ln=xe("Cycle","beats",0,32,1,et=>et?`${et} temps`:"d\u2019apr\xE8s le trac\xE9");Ln.querySelector("input").addEventListener("change",()=>{dt()});let yn=document.createElement("div");yn.className="sedChecks",yn.append(fe("passages","passages","Chaque \xE9toile sonne aussi \xE0 son lever, \xE0 sa culmination (une p\xE9riode plus haut) et \xE0 son coucher (une p\xE9riode plus bas). En temps rapide : arp\xE8ges, puis rythme ; en stroboscope : un accord par saut."),fe("nappe","pad","Accord tenu sur les quatre \xE9toiles les plus brillantes (pad Arch\xE9ophone).")),ae.append(ie,we,me("Mati\xE8re",ht),me("Gamme",V),rt,me("Registre",Ge),me("Hauteur \u2190",It),Lt,Ln,yn,xe("Volume","volume",0,1,.01,et=>`${Math.round(et*100)} %`),xe("Espace","space",0,1,.01,et=>`${Math.round(et*100)} %`));let xn=document.createElement("p");return xn.className="muted tiny",xn.textContent="La m\xE9lodie est calcul\xE9e par le s\xE9quenceur d\u2019Arch\xE9ophone \xE0 partir du dessin (lecture choisie dans \xAB Orchestre \xBB) : m\xEAme figure, m\xEAme m\xE9lodie. Convention Pal\xE9ophone : associer des notes aux \xE9toiles n\u2019est attest\xE9 dans aucune des traditions cit\xE9es. Le ciel module le son : muet sous l\u2019horizon, plus sourd pr\xE8s de l\u2019horizon, plein volume quand on regarde la figure, 30 % dos tourn\xE9.",ae.append(xn),dt(),ae}let Z=t("edSound"),q=t("edFamily"),J=t("edScale"),Me=t("edMore");function Ce(){if(!p||!Z)return;let U=en(p),Y=_(p);Z.setAttribute("aria-pressed",String(Y)),Z.textContent=Y?"\u266A son : on":"\u266A son : off",q.value=U.family===null||U.family===void 0?"":String(U.family),J.value=U.scale??"",q.disabled=J.disabled=!Y,q.dispatchEvent(new Event("sync")),J.dispatchEvent(new Event("sync"))}Z&&(k(q,null),E(J,null,"\u2014 gamme de l\u2019orchestre \u2014"),Z.addEventListener("click",()=>{p&&z(p)}),q.addEventListener("change",()=>{p&&(en(p).family=q.value===""?null:+q.value,l?.audition(p),M(!0))}),J.addEventListener("change",()=>{p&&(en(p).scale=J.value||null,l?.audition(p),M(!0))}),Me.addEventListener("click",()=>{p&&(d=p.id,document.body.dataset.drawer="open",T())}));let le=()=>Yd({catalogVersion:s,scene:a(),layers:h.filter(U=>U!==p||U.edges.length),userNames:{},view:o()});function Ae(U,{replace:Y=!1}={}){let ae=Jd(typeof U=="string"?U:JSON.stringify(U));Y&&h.splice(0,h.length);let me=0;for(let xe of ae.layers){if(xe.type==="editorial"&&w.some(fe=>"fig-"+fe.key===xe.id)){let fe=xe.id.slice(4),ie=Q(fe);ie.style=xe.style,ie.visible=xe.visible;let Ee=c0(xe.sound);Ee&&(ie.sound=Ee);continue}h.some(fe=>fe.id===xe.id)&&(xe.id+="-"+Date.now().toString(36));{let fe=c0(xe.sound);fe?xe.sound=fe:delete xe.sound}xe.memberIds=(xe.vertexIds||[]).filter(fe=>!xe.edgeIds.some(([ie,Ee])=>ie===fe||Ee===fe)),D(xe),h.push(xe),me++}return G("import"),{count:ae.layers.length,unresolved:h.reduce((xe,fe)=>xe+(fe.unresolved?.length||0),0)}}return f.addEventListener("input",T),O&&O.addEventListener("change",T),C.forEach(U=>U.addEventListener("click",()=>p?X():ee())),t("finish").addEventListener("click",X),t("undo").addEventListener("click",j),t("newChain").addEventListener("click",se),A.addEventListener("input",()=>{p&&(p.title=A.value.trim()||p.title,T())}),t("exportPaleo").addEventListener("click",()=>{let U=new Date().toISOString().slice(0,16).replace(/[:T]/g,"-");$d(le(),`ciel_${U}.paleo`),c("Fichier .paleo export\xE9.")}),t("importFile").addEventListener("change",async U=>{let Y=U.target.files[0];if(Y){try{let ae=Ae(await Y.text());c(`${ae.count} calque(s) import\xE9(s)`+(ae.unresolved?` \xB7 ${ae.unresolved} \xE9toile(s) \xE0 r\xE9soudre`:""))}catch(ae){c("Import refus\xE9 : "+ae.message)}U.target.value=""}}),T(),{layers:h,get active(){return p},get anchor(){return m},get drawing(){return!!p},members:N,hit:ve,start:ee,stop:X,undo:j,newChain:se,addEditorial:Q,resolveAll(){h.forEach(D),T()},serialise:le,load:Ae,renderPanel:T,setCollection:K,soundSwitch:z,isOn:_,editorialByKey:U=>w.find(Y=>Y.key===U)}}var la=Math.PI/180,fp=la/36e5,X1=365.25*86400/3085677581491367e-2;function mr(i,e){let t=i*la,n=e*la,r=Math.cos(n);return[r*Math.cos(t),r*Math.sin(t),Math.sin(n)]}function bl(i){let e=Math.hypot(i[0],i[1],i[2]);return[(Math.atan2(i[1],i[0])*180/Math.PI%360+360)%360,Math.asin(i[2]/e)*180/Math.PI]}function gp(i,e){let[,t,n,r,,,s,a,o,c]=i,l=e-2e3,u=t*la,h=n*la,d=Math.sin(u),p=Math.cos(u),m=Math.sin(h),y=Math.cos(h),f=[y*p,y*d,m],g=[-d,p,0],v=[-m*p,-m*d,y],x=a*fp,S=o*fp,A={noDist:s==null,noRv:c==null};if(s==null){let F=x*l,ee=S*l,X=[f[0]+g[0]*F+v[0]*ee,f[1]+g[1]*F+v[1]*ee,f[2]+g[2]*F+v[2]*ee],j=Math.hypot(X[0],X[1],X[2]);return{dir:[X[0]/j,X[1]/j,X[2]/j],V:r,dV:0,flags:A}}let C=(c??0)*X1,D=[x*s,S*s],N=[g[0]*D[0]+v[0]*D[1]+f[0]*C,g[1]*D[0]+v[1]*D[1]+f[1]*C,g[2]*D[0]+v[2]*D[1]+f[2]*C],w=[f[0]*s+N[0]*l,f[1]*s+N[1]*l,f[2]*s+N[2]*l],O=Math.hypot(w[0],w[1],w[2]),G=5*Math.log10(O/s);return{dir:[w[0]/O,w[1]/O,w[2]/O],V:r+G,dV:G,flags:A,dist:O}}var ca=Math.PI/648e3,_p=2*Math.PI,vp=[[5851.607687,-.1189,-28913e-8,101e-9],[-1600.8863,1.1689818,-2e-7,-437e-9]],Y1=[[708.15,-5486.751211,-684.66156,667.66673,-5523.863691],[2309,-17.127623,2446.28388,-2354.886252,-549.74745],[1620,-617.517403,399.671049,-428.152441,-310.998056],[492.2,413.44294,-356.652376,376.202861,421.535876],[1183,78.614193,-186.387003,184.778874,-36.776172],[622,-180.732815,-316.80007,335.321713,-145.278396],[882,-87.676083,198.296701,-185.138669,-34.74445],[547,46.140315,101.135679,-120.97283,22.885731]],yp=[[5453.282155,.4252841,-37173e-8,-152e-9],[-73750.93035,-.7675452,-18725e-8,231e-9]],J1=[[256.75,-819.940624,75004.344875,81491.287984,1558.515853],[708.15,-8444.676815,624.033993,787.163481,7774.939698],[274.2,2600.009459,1251.136893,1251.296102,-2219.534038],[241.45,2755.17563,-1102.212834,-1257.950837,-2523.969396],[2309,-167.659835,-2660.66498,-2966.79973,247.850422],[492.2,871.855056,699.291817,639.744522,-846.485643],[396.1,44.769698,153.16722,131.600209,-1393.124055],[288.9,-512.313065,-950.865637,-445.040117,368.526116],[231.1,-819.415595,499.754645,584.522874,749.045012],[1610,-538.071099,-145.18821,-89.756563,444.704518],[620,-189.793622,558.116553,524.42963,235.934465],[157.87,-402.922932,-23.923029,-13.549067,374.049623],[220.3,179.516345,-165.405086,-210.157124,-171.33018],[1200,-9.814756,9.344131,-44.919798,-22.899655]];function Mp(i){let e=84381.406*ca,t=(i-2e3)/100,n=0,r=0,s=_p*t;for(let[u,h,d,p,m]of Y1){let y=s/u,f=Math.sin(y),g=Math.cos(y);n+=g*h+f*p,r+=g*d+f*m}let a=1;for(let u=0;u<4;u++)n+=vp[0][u]*a,r+=vp[1][u]*a,a*=t;n*=ca,r*=ca;let o=1-n*n-r*r;o=o<0?0:Math.sqrt(o);let c=Math.sin(e),l=Math.cos(e);return[n,-r*l-o*c,-r*c+o*l]}function El(i){let e=(i-2e3)/100,t=0,n=0,r=_p*e;for(let[o,c,l,u,h]of J1){let d=r/o,p=Math.sin(d),m=Math.cos(d);t+=m*c+p*u,n+=m*l+p*h}let s=1;for(let o=0;o<4;o++)t+=yp[0][o]*s,n+=yp[1][o]*s,s*=e;t*=ca,n*=ca;let a=1-t*t-n*n;return a=a<0?0:Math.sqrt(a),[t,n,a]}var xp=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],$1=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]};function Tl(i){let e=El(i),t=Mp(i),n=$1(xp(e,t)),r=xp(e,n);return[n,r,e]}function wl(i){let e=El(i),t=Mp(i);return Math.acos(Math.max(-1,Math.min(1,e[0]*t[0]+e[1]*t[1]+e[2]*t[2])))*180/Math.PI}var Al=(i,e)=>[i[0][0]*e[0]+i[0][1]*e[1]+i[0][2]*e[2],i[1][0]*e[0]+i[1][1]*e[1]+i[1][2]*e[2],i[2][0]*e[0]+i[2][1]*e[1]+i[2][2]*e[2]];var xi=[{key:"now",label:"Aujourd\u2019hui",year:"now",culture:"iau",convention:"horloge de l\u2019appareil \xB7 positions J2000",note:"\xC9toiles \xE0 l\u2019\xE9poque 2000.0 (HYG v4.1), plan\xE8tes g\xE9ocentriques du jour. Sph\xE8re de directions, sans lieu ni horizon."},{key:"babylon",label:"Babylonie \xB7 MUL.APIN \xB7 vers 1000 av. n. \xE8.",year:-999,culture:"babylon",convention:"av. n. \xE8. (1000 av. n. \xE8. = ann\xE9e astronomique \u2212999)",note:"Jalon nominal pour le compendium MUL.APIN (composition propos\xE9e vers 1000 av. n. \xE8., t\xE9moin le plus ancien 687). Ciel calcul\xE9 sans lieu : Babylone (32,5\xB0 N) et l\u2019horizon viendront avec la tranche 2."},{key:"sumer",label:"Sumer \xB7 III\u1D49 mill\xE9naire \xB7 rep\xE8re \u22122500",year:-2500,culture:"babylon",convention:"av. n. \xE8. (2501 av. n. \xE8. = ann\xE9e astronomique \u22122500)",note:"Rep\xE8re physique seulement : aucun nom d\u2019\xE9toile sum\xE9rien n\u2019est retenu ici. Les lectures MUL.APIN affich\xE9es sont marqu\xE9es \xAB transpos\xE9 \xBB (corpus post\xE9rieur d\u2019environ 1 500 ans)."},{key:"8ka",label:"J\u014Dmon \xB7 8 ka cal BP",year:-6050,calBP:8e3,culture:"aurignacien",figures:["uma"],convention:"cal BP (1950 \u2212 8000 = \u22126050)",note:"Jalon r\xE9gional : Kakinoshima, sud de Hokkaid\u014D. Mouvements propres 3D (HYG), pr\xE9cession Vondr\xE1k 2011. Visibilit\xE9 indicative."},{key:"17ka",label:"Magdal\xE9nien \xB7 17 ka cal BP",year:-15050,calBP:17e3,culture:"aurignacien",figures:["uma"],convention:"cal BP (1950 \u2212 17000 = \u221215050)",note:"Jalon r\xE9gional de d\xE9monstration (vall\xE9e de la V\xE9z\xE8re). Aucune association \xE0 un niveau ou \xE0 une image."},{key:"24ka",label:"Jalon libre \xB7 24 ka cal BP",year:-22050,calBP:24e3,culture:"aurignacien",figures:["uma"],convention:"cal BP (1950 \u2212 24000 = \u221222050)",note:"Jalon exp\xE9rimental sans \xE9tiquette culturelle."},{key:"36ka",label:"Aurignacien \xB7 36 ka cal BP",year:-34050,calBP:36e3,culture:"aurignacien",figures:["uma"],convention:"cal BP (1950 \u2212 36000 = \u221234050)",note:"Jalon r\xE9gional (environs de Chauvet, fourchette 37\u201333,5 ka pour la premi\xE8re phase de fr\xE9quentation). N\u2019implique aucune lecture de la grotte."}];var _i=[{key:"iau",label:"Aujourd\u2019hui \xB7 noms usuels (UAI)",short:"UAI",note:"Noms propres approuv\xE9s par l\u2019UAI (WGSN) et d\xE9signations de Bayer / Flamsteed, via HYG v4.1. Entr\xE9e de m\xE9diation contemporaine ; aucun nom, trac\xE9 ni commentaire n\u2019est attribu\xE9 \xE0 Hubert Reeves.",epoch:[1900,2100]},{key:"babylon",label:"Babylonie \xB7 MUL.APIN (vers 1000 av. n. \xE8.)",short:"MUL.APIN",note:"Compendium astronomique en akkadien avec logogrammes sum\xE9riens. T\xE9moin le plus ancien : 687 av. n. \xE8. ; composition propos\xE9e vers 1000 av. n. \xE8. (HP89), 1400\u20131100 (de Jong), 1370 \xB1 100 (Schaefer). Identifications courantes d\u2019apr\xE8s HP89 via compilations secondaires : \xE0 relire sur l\u2019\xE9dition avant usage scientifique. \xAB Sumer \xBB n\u2019est pas un raccourci pour ce corpus.",epoch:[-1400,-300]},{key:"aurignacien",label:"Aurignacien \xB7 ind\xE9termin\xE9 (?)",short:"?",note:"Aucun nom d\u2019\xE9toile n\u2019est attest\xE9 pour l\u2019Aurignacien, ni pour aucune culture pal\xE9olithique. Le \xAB ? \xBB d\xE9roule les hypoth\xE8ses publi\xE9es (interpr\xE9tations discut\xE9es, aucune consensuelle) et les lectures transpos\xE9es d\u2019autres cultures, marqu\xE9es comme telles.",epoch:[-41e3,-26e3]}],Z1={Tau:{sum:"MUL.GU\u2084.AN.NA",akk:"Al\xFB",fr:"le Taureau du Ciel",status:"robuste",ref:"HP89 I i 44 ; WP"},Ori:{sum:"MUL.SIPA.ZI.AN.NA",akk:"\u0160itaddaru / \u0160idallu",fr:"le Fid\xE8le Berger d\u2019Anu",status:"robuste",ref:"HP89 I i 45 ; WP"},Per:{sum:"MUL.\u0160U.GI",akk:"\u0160\u012Bbu",fr:"le Vieillard (Enme\u0161arra)",status:"robuste",ref:"HP89 ; WP"},Aur:{sum:"MUL.G\xC0M",akk:"Gamlu",fr:"le B\xE2ton courbe",status:"robuste",ref:"HP89 ; WP"},Gem:{sum:"MUL.MA\u0160.TAB.BA.GAL.GAL",akk:"T\u016B\u2019\u0101m\u016B rab\xFBtu",fr:"les Grands Jumeaux (Lugal-irra et Meslamta-ea)",status:"robuste",ref:"HP89 ; WP"},Cnc:{sum:"MUL.AL.LUL",akk:"Alluttu",fr:"le Crabe",status:"robuste",ref:"HP89 ; WP"},Leo:{sum:"MUL.UR.GU.LA",akk:"Urgul\xFB",fr:"le Lion",status:"robuste",ref:"HP89 ; WP"},Vir:{sum:"MUL.AB.S\xCDN",akk:"\u0160er\u2019u / Absinnu",fr:"le Sillon",status:"robuste",ref:"HP89 ; WP"},Lib:{sum:"MUL.ZI.BA.AN.NA",akk:"Zib\u0101n\u012Btu",fr:"la Balance",status:"robuste",ref:"HP89 ; WP"},Sco:{sum:"MUL.G\xCDR.TAB",akk:"Zuqaq\u012Bpu",fr:"le Scorpion",status:"robuste",ref:"HP89 ; WP"},Sgr:{sum:"MUL.PA.BIL.SAG",akk:"Pabilsag",fr:"Pabilsag (dieu de Larak)",status:"robuste",ref:"HP89 ; WP"},Cap:{sum:"MUL.SU\u1E2AUR.M\xC1\u0160",akk:"Su\u1E2Burm\u0101\u0161u",fr:"la Ch\xE8vre-Poisson",status:"robuste",ref:"HP89 ; WP"},Aqr:{sum:"MUL.GU.LA",akk:"Gula / \xAB le Grand \xBB",fr:"le Grand (Ea)",status:"robuste",ref:"HP89 ; WP"},Psc:{sum:"MUL.KUN.ME\u0160 \xB7 MUL.SIM.MA\u1E2A \xB7 Anun\u012Btu",akk:"Zibb\u0101tu \xB7 \u0160in\u016Bn\u016Btu \xB7 Anun\u012Btu",fr:"les Queues \xB7 l\u2019Hirondelle (sud-ouest) \xB7 Anun\u012Btu (nord-est)",status:"courante",ref:"HP89 ; WP"},Ari:{sum:"MUL.L\xDA.\u1E2AUN.G\xC1",akk:"Agru",fr:"le Journalier (Dumuzi)",status:"robuste",ref:"HP89 ; WP"},Tri:{sum:"MUL.APIN",akk:"Epinnu",fr:"la Charrue (avec \u03B3 And)",status:"robuste",ref:"HP89 I i 1 ; WP"},UMa:{sum:"MUL.MAR.G\xCDD.DA",akk:"Ereqqu",fr:"le Chariot",status:"robuste",ref:"HP89 ; WP"},UMi:{sum:"MUL.MAR.G\xCDD.DA.AN.NA",akk:"Ereqqu \u0161a \u0161am\xEA",fr:"le Chariot du Ciel",status:"courante",ref:"HP89"},Boo:{sum:"MUL.\u0160U.PA",akk:"\u0160\u016Bpa",fr:"\u0160U.PA (Enlil)",status:"robuste",ref:"HP89 I i 11"},Lyr:{sum:"MUL.\xD9Z",akk:"Enzu",fr:"la Ch\xE8vre",status:"robuste",ref:"HP89"},Cyg:{sum:"MUL.UD.KA.DU\u1E2A.A",akk:"Nimru",fr:"le D\xE9mon \xE0 la gueule b\xE9ante / la Panth\xE8re",status:"discut\xE9e",ref:"HP89 ; Parpola 1993 (Cygne et partie de C\xE9ph\xE9e)"},Aql:{sum:"MUL.TI\u2088.MU\u0160EN",akk:"Er\xFB",fr:"l\u2019Aigle",status:"courante",ref:"HP89"},Peg:{sum:"MUL.IKU",akk:"Ik\xFB",fr:"le Champ (le Carr\xE9 de P\xE9gase, avec \u03B1 And)",status:"robuste",ref:"HP89 I i 1\u20132"},And:{sum:"MUL.LU.LIM (?) \xB7 Anun\u012Btu",akk:"Lul\u012Bmu \xB7 Anun\u012Btu",fr:"le Cerf (Androm\xE8de selon Jeremias, Cassiop\xE9e selon Weidner)",status:"discut\xE9e",ref:"HP89 ; WP"},Cas:{sum:"MUL.LU.LIM (?)",akk:"Lul\u012Bmu",fr:"le Cerf (attribution de Weidner ; Androm\xE8de selon d\u2019autres)",status:"discut\xE9e",ref:"HP89 ; Weidner"},CMa:{sum:"MUL.BAN \xB7 MUL.KAK.SI.S\xC1",akk:"Qa\u0161tu \xB7 \u0160uk\u016Bdu",fr:"l\u2019Arc (\u03C4, \u03B4, \u03C3, \u03B5 CMa) \xB7 la Fl\xE8che (Sirius)",status:"robuste",ref:"HP89 I ii 5\u20136"},Crv:{sum:"MUL.UGA.MU\u0160EN",akk:"\u0100ribu",fr:"le Corbeau",status:"robuste",ref:"HP89"},Cen:{sum:"MUL.EN.TE.NA.BAR.\u1E2AUM",akk:"\u1E2Aaba\u1E63\u012Br\u0101nu",fr:"(le Centaure moderne)",status:"courante",ref:"HP89"},Lup:{sum:"MUL.\xD9R.IDIM",akk:"Uridimmu",fr:"le Chien enrag\xE9",status:"courante",ref:"HP89"},Hya:{sum:"MUL.MU\u0160",akk:"Nir\u0101\u1E2Bu / Ba\u0161mu",fr:"le Serpent",status:"courante",ref:"HP89"},PsA:{sum:"MUL.KU\u2086",akk:"N\u016Bnu",fr:"le Poisson",status:"courante",ref:"HP89"},Car:{sum:"MUL.NUN.KI",akk:"Eridu",fr:"l\u2019\xE9toile d\u2019Eridu (Canopus)",status:"courante",ref:"HP89 ; Koch-Westenholz 1995 (Grande liste des \xE9toiles)"},Com:{sum:"MUL.A.EDIN",akk:"Erua",fr:"(\u03B3 Com ?)",status:"discut\xE9e",ref:"compilations secondaires"}},K1={"HIP 32349":{babylon:{sum:"MUL.KAK.SI.S\xC1",akk:"\u0160uk\u016Bdu",fr:"la Fl\xE8che",ident:"Sirius (\u03B1 CMa)",status:"robuste",ref:"HP89 I ii 5 ; HS"},aurignacien:{hyp:[]}},"HIP 69673":{babylon:{sum:"MUL.\u0160U.PA",akk:"\u0160\u016Bpa",fr:"\u0160U.PA, \xAB Enlil qui fixe le destin du pays \xBB",ident:"Arcturus (\u03B1 Boo)",status:"robuste",ref:"HP89 I i 11 ; HS"}},"HIP 91262":{babylon:{sum:"MUL.\xD9Z",akk:"Enzu",fr:"la Ch\xE8vre",ident:"V\xE9ga (\u03B1 Lyr), \xE9toile principale de la Ch\xE8vre",status:"robuste",ref:"HP89 I i 23"}},"HIP 49669":{babylon:{sum:"MUL.LUGAL",akk:"\u0160arru",fr:"le Roi",ident:"R\xE9gulus (\u03B1 Leo)",status:"robuste",ref:"HP89 I i 10"}},"HIP 80763":{babylon:{sum:"MUL.GABA G\xCDR.TAB",akk:"Irat zuqaq\u012Bpi",fr:"la Poitrine du Scorpion",ident:"Antar\xE8s (\u03B1 Sco)",status:"robuste",ref:"HP89 I ii 29 ; Hunger 1992"}},"HIP 65474":{babylon:{sum:"MUL.AB.S\xCDN",akk:"\u0160er\u2019u",fr:"le Sillon (son \xE9pi)",ident:"Spica (\u03B1 Vir)",status:"robuste",ref:"HP89 I i 20"}},"HIP 30438":{babylon:{sum:"MUL.NUN.KI",akk:"Eridu",fr:"l\u2019\xE9toile d\u2019Eridu",ident:"Canopus (\u03B1 Car)",status:"courante",ref:"HP89 ; Koch-Westenholz 1995"}},"HIP 113368":{babylon:{sum:"MUL.KU\u2086",akk:"N\u016Bnu",fr:"le Poisson",ident:"Fomalhaut (\u03B1 PsA)",status:"courante",ref:"HP89 I ii 15"}},"HIP 21421":{babylon:{sum:"MUL.is l\xEA",akk:"Is l\xEA",fr:"la M\xE2choire du Taureau (les Hyades)",ident:"Ald\xE9baran (\u03B1 Tau) et les Hyades",status:"courante",ref:"HP89 I i 44"}},"HIP 24608":{babylon:{sum:"MUL.G\xC0M",akk:"Gamlu",fr:"le B\xE2ton courbe",ident:"Capella (\u03B1 Aur), \xE9toile principale",status:"courante",ref:"HP89"}},"HIP 36850":{babylon:{sum:"MUL.MA\u0160.TAB.BA.GAL.GAL",akk:"T\u016B\u2019\u0101m\u016B rab\xFBtu",fr:"les Grands Jumeaux \u2014 Lugal-irra",ident:"Castor (\u03B1 Gem)",status:"robuste",ref:"HP89 I i 7"}},"HIP 37826":{babylon:{sum:"MUL.MA\u0160.TAB.BA.GAL.GAL",akk:"T\u016B\u2019\u0101m\u016B rab\xFBtu",fr:"les Grands Jumeaux \u2014 Meslamta-ea",ident:"Pollux (\u03B2 Gem)",status:"robuste",ref:"HP89 I i 7"}},"HIP 97649":{babylon:{sum:"MUL.TI\u2088.MU\u0160EN",akk:"Er\xFB",fr:"l\u2019Aigle",ident:"Alta\xEFr (\u03B1 Aql)",status:"courante",ref:"HP89 I ii 10"}},"HIP 17702":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles / la Touffe de poils",ident:"Alcyone, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17847":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"Atlas, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17851":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"Pl\xE9ion\xE9, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17608":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"M\xE9rope, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17573":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"Maia, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17499":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"\xC9lectre, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17531":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"Tayg\xE8te, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 17489":{babylon:{sum:"MUL.MUL",akk:"Zappu",fr:"les \xC9toiles",ident:"C\xE9l\xE6no, Pl\xE9iades",status:"robuste",ref:"HP89 I i 43"},aurignacien:{hyp:["lascaux-pleiades"]}},"HIP 34444":{babylon:{sum:"MUL.BAN",akk:"Qa\u0161tu",fr:"l\u2019Arc",ident:"Wezen (\u03B4 CMa)",status:"courante",ref:"HP89 I ii 6"}},"HIP 33579":{babylon:{sum:"MUL.BAN",akk:"Qa\u0161tu",fr:"l\u2019Arc",ident:"Adhara (\u03B5 CMa)",status:"courante",ref:"HP89 I ii 6"}},"HIP 33856":{babylon:{sum:"MUL.BAN",akk:"Qa\u0161tu",fr:"l\u2019Arc",ident:"\u03C3 CMa",status:"courante",ref:"HP89 I ii 6"}},"HIP 35415":{babylon:{sum:"MUL.BAN",akk:"Qa\u0161tu",fr:"l\u2019Arc",ident:"\u03C4 CMa",status:"courante",ref:"HP89 I ii 6"}},"HIP 113963":{babylon:{sum:"MUL.IKU",akk:"Ik\xFB",fr:"le Champ",ident:"Markab (\u03B1 Peg), coin du Champ",status:"robuste",ref:"HP89 I i 1\u20132"}},"HIP 113881":{babylon:{sum:"MUL.IKU",akk:"Ik\xFB",fr:"le Champ",ident:"Scheat (\u03B2 Peg)",status:"robuste",ref:"HP89 I i 1\u20132"}},"HIP 1067":{babylon:{sum:"MUL.IKU",akk:"Ik\xFB",fr:"le Champ",ident:"Algenib (\u03B3 Peg)",status:"robuste",ref:"HP89 I i 1\u20132"}},"HIP 677":{babylon:{sum:"MUL.IKU",akk:"Ik\xFB",fr:"le Champ",ident:"Alpheratz (\u03B1 And)",status:"robuste",ref:"HP89 I i 1\u20132"}},"HIP 9640":{babylon:{sum:"MUL.APIN",akk:"Epinnu",fr:"la Charrue",ident:"Almach (\u03B3 And), avec le Triangle",status:"robuste",ref:"HP89 I i 1"}},"HIP 8796":{babylon:{sum:"MUL.APIN",akk:"Epinnu",fr:"la Charrue",ident:"\u03B1 Tri",status:"robuste",ref:"HP89 I i 1"}},"HIP 10064":{babylon:{sum:"MUL.APIN",akk:"Epinnu",fr:"la Charrue",ident:"\u03B2 Tri",status:"robuste",ref:"HP89 I i 1"}},"HIP 10670":{babylon:{sum:"MUL.APIN",akk:"Epinnu",fr:"la Charrue",ident:"\u03B3 Tri",status:"robuste",ref:"HP89 I i 1"}},"HIP 59803":{babylon:{sum:"MUL.UGA.MU\u0160EN",akk:"\u0100ribu",fr:"le Corbeau",ident:"Gienah (\u03B3 Crv)",status:"robuste",ref:"HP89"}},"HIP 61359":{babylon:{sum:"MUL.UGA.MU\u0160EN",akk:"\u0100ribu",fr:"le Corbeau",ident:"Kraz (\u03B2 Crv)",status:"robuste",ref:"HP89"}},"HIP 60965":{babylon:{sum:"MUL.UGA.MU\u0160EN",akk:"\u0100ribu",fr:"le Corbeau",ident:"Algorab (\u03B4 Crv)",status:"robuste",ref:"HP89"}},"HIP 59316":{babylon:{sum:"MUL.UGA.MU\u0160EN",akk:"\u0100ribu",fr:"le Corbeau",ident:"Minkar (\u03B5 Crv)",status:"robuste",ref:"HP89"}},"HIP 27989":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 25336":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 24436":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 27366":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 26727":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 26311":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 25930":{aurignacien:{hyp:["geissenkloesterle-orion"]}},"HIP 26207":{aurignacien:{hyp:["geissenkloesterle-orion"]}}},Sp={"geissenkloesterle-orion":{title:"Plaquette en ivoire de Gei\xDFenkl\xF6sterle (Jura souabe) lue comme Orion",period:"Aurignacien, 35\u201332 ka BP (datation du niveau ; ICOMOS ch. 1)",claim:"La figure anthropomorphe (\xAB l\u2019Adorant \xBB) reproduirait la silhouette d\u2019Orion ; les encoches du revers formeraient un calendrier lunaire ou de grossesse.",author:"M. Rappengl\xFCck 2003 (R03)",status:"interpr\xE9tation discut\xE9e, non consensuelle",objections:"Correspondance ouverte : \xE9toiles, \xE9chelle, date et orientation choisies apr\xE8s observation ; aucune contrainte ind\xE9pendante ; le portail ICOMOS\u2013UAI l\u2019enregistre comme proposition (\xAB appears to relate \xBB), sans validation.",test:"Testable seulement comme exp\xE9rience C (brief \xA78) : points relev\xE9s avant appariement, jeu nul tenant compte de la densit\xE9 stellaire."},"lascaux-pleiades":{title:"Six points au-dessus de l\u2019aurochs n\xB0 18 (salle des Taureaux, Lascaux) lus comme les Pl\xE9iades",period:"Magdal\xE9nien (Lascaux : discussion chronologique propre, voir minist\xE8re de la Culture) \u2014 pas l\u2019Aurignacien",claim:"Le groupe de points reproduirait les Pl\xE9iades au-dessus de l\u2019\u0153il du Taureau (Hyades), comme dans le ciel.",author:"M. Rappengl\xFCck 1999 (R99) ; ICOMOS ch. 1 : \xAB best publicised examples of possible representations \xBB",status:"interpr\xE9tation discut\xE9e ; autre p\xE9riode (transpos\xE9e ici)",objections:"Groupes de points fr\xE9quents dans l\u2019art pari\xE9tal ; s\xE9lection a posteriori ; la lecture calendaire associ\xE9e (B23) est contest\xE9e (N24).",test:"M\xEAme protocole : relev\xE9 pr\xE9alable, alternatives comparables, sensibilit\xE9 aux conventions."}};function Cl(i,e,t){let n=K1[i.id]||{};if(e==="iau")return{name:i.name,kind:"individual",status:"nom usuel",detail:`${i.id}${i.con?" \xB7 "+i.con:""}`};if(e==="babylon"){let r=t&&t.year!=="now"&&typeof t.year=="number"&&(t.year<-1400||t.year>-300)?"transpos\xE9":null;if(n.babylon){let a=n.babylon;return{name:a.sum,kind:"individual",status:r||a.status,akk:a.akk,fr:a.fr,ident:a.ident,ref:a.ref}}let s=Z1[i.con];return s?{name:s.sum,kind:"region",status:r||s.status,akk:s.akk,fr:s.fr,ident:`par appartenance \xE0 la r\xE9gion moderne ${i.con} (fronti\xE8res UAI 1928) \u2014 approximation`,ref:s.ref}:{name:"\u2014",kind:"none",status:"non nomm\xE9e",detail:`Aucune lecture MUL.APIN retenue pour ${i.name} (${i.con||"r\xE9gion inconnue"}).`}}return e==="aurignacien"?{name:"?",kind:"none",status:"ind\xE9termin\xE9",hyp:n.aurignacien&&n.aurignacien.hyp||[]}:{name:i.name,kind:"individual",status:""}}var Mi=Math.PI/180,bp=360/365.2422;function u0(i,e,t=270){let n=((t+bp*i)%360+360)%360,r=e*Mi,s=n*Mi,a=Math.atan2(Math.sin(s)*Math.cos(r),Math.cos(s))/Mi,o=Math.asin(Math.sin(s)*Math.sin(r))/Mi,c=((180+360*(i-Math.floor(i)))%360+360)%360;return{lambda:n,ra:(a+360)%360,dec:o,H:c,lst:((a+360)%360+c)%360}}function h0(i,e){let t=i*Mi,n=e*Mi,r=new Ne().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),s=new Ne().makeRotationZ(-n),a=new Ne().set(0,1,0,0,-Math.sin(t),0,Math.cos(t),0,Math.cos(t),0,Math.sin(t),0,0,0,0,1);return new Ne().multiplyMatrices(r,new Ne().multiplyMatrices(a,new Ne().multiplyMatrices(s,r.clone().invert())))}function Rl(i,e,t){let n=e*Mi,r=t*Mi,s=i[0]*Math.cos(r)+i[1]*Math.sin(r);return Math.asin(Math.max(-1,Math.min(1,i[2]*Math.sin(n)+s*Math.cos(n))))/Mi}function Ep(i,e=!1){let t=e?["\xE9quinoxe de printemps austral (\u2248 mars)","solstice d\u2019hiver austral (\u2248 juin)","\xE9quinoxe d\u2019automne austral (\u2248 septembre)","solstice d\u2019\xE9t\xE9 austral (\u2248 d\xE9cembre)"]:["\xE9quinoxe de printemps (\u2248 mars)","solstice d\u2019\xE9t\xE9 (\u2248 juin)","\xE9quinoxe d\u2019automne (\u2248 septembre)","solstice d\u2019hiver (\u2248 d\xE9cembre)"],n=Math.round(i/90)%4,r=i-n*90,s=Math.round(Math.abs(r>180?r-360:r)/bp);return s<4?t[n]:`${t[n]} ${r>0&&r<180?"+":"\u2212"}${s} j`}function Tp(i){return i>0?-99:i>-6?-1+i/-6*2.5:i>-12?1.5+(i+6)/-6*2.5:i>-18?4+(i+12)/-6*3:99}var Si=[{key:"none",label:"Sph\xE8re (sans lieu)",lat:null},{key:"paris",label:"Paris (repli \xE9ditorial)",lat:48.86,lon:2.35,note:"Lieu de repli du brief \xA76, \xE0 remplacer par \xAB Mon lieu \xBB."},{key:"chauvet",label:"Chauvet \xB7 Vallon-Pont-d\u2019Arc",lat:44.39,lon:4.42,note:"Environs de la grotte, dehors, relief g\xE9n\xE9rique."},{key:"lascaux",label:"Lascaux \xB7 Montignac",lat:45.05,lon:1.17,note:"Vall\xE9e de la V\xE9z\xE8re, horizon g\xE9om\xE9trique."},{key:"altamira",label:"Altamira \xB7 Santillana del Mar",lat:43.38,lon:-4.12,note:"Cantabrie."},{key:"sulawesi",label:"Sulawesi \xB7 Maros-Pangkep (Leang Tedongnge)",lat:-4.98,lon:119.63,note:"H\xE9misph\xE8re sud : saisons et p\xF4le invers\xE9s."},{key:"kakinoshima",label:"Kakinoshima \xB7 Hokkaid\u014D",lat:41.93,lon:140.92,note:"Sc\xE9nario J\u014Dmon."},{key:"babylon",label:"Babylone",lat:32.54,lon:44.42,note:"Sc\xE9nario MUL.APIN."},{key:"mine",label:"Mon lieu",lat:null,lon:null,note:"G\xE9olocalisation du navigateur, apr\xE8s autorisation ; jamais transmise."}];var wp=["255,248,236","236,200,140","180,212,236","222,196,236"],Q1=16e4;function Ap(i){let e=i.getContext("2d"),t=[],n=new R,r=[0,0],s=0;function a(o){let c=[],l=0;for(let u=0,h=o.pts.length/4;u<h;u++){let d=o.pts[u*4+3];l|=d&2,(u%2===0||u===h-1)&&(c.push(o.pts[u*4],o.pts[u*4+1],o.pts[u*4+2],d&1|l),l=0)}o.pts=c}return{tracks:t,has:o=>t.some(c=>c.key===o),add(o,c,l){return t.some(u=>u.key===o)?!1:(t.length>=4&&t.shift(),t.push({key:o,label:c,base:l.clone().normalize(),pts:[],tint:wp[s++%wp.length],since:null}),!0)},remove(o){let c=t.findIndex(l=>l.key===o);c>=0&&t.splice(c,1)},setBase(o,c){let l=t.find(u=>u.key===o);l&&(l.base.copy(c).normalize(),l.breakNext=!0)},clear(){for(let o of t)o.pts=[]},reset(){t.length=0},count(){return t.reduce((o,c)=>o+c.pts.length/4,0)},record(o,c,l,u){for(let h of t){n.copy(h.base).applyMatrix4(o);let d=h.pts.length,p=l;h.breakNext&&(p=!0,h.breakNext=!1),!(!p&&d&&n.x*h.pts[d-4]+n.y*h.pts[d-3]+n.z*h.pts[d-2]>.9999978&&(h.pts[d-1]&1)===(c?1:0))&&(h.pts.push(n.x,n.y,n.z,(c?1:0)|(p?2:0)),h.since==null&&(h.since=u),h.pts.length>Q1*4&&a(h))}},draw(o,c){let l=i.clientWidth,u=i.clientHeight,h=Math.min(2,window.devicePixelRatio||1);if((i.width!==Math.round(l*h)||i.height!==Math.round(u*h))&&(i.width=Math.round(l*h),i.height=Math.round(u*h)),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,i.width,i.height),!!t.length){e.setTransform(h,0,0,h,0,0),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";for(let d of t){let p=new Path2D,m=new Path2D,y=new Path2D,f=null,g=!1;for(let x=0,S=d.pts.length/4;x<S;x++){let A=d.pts[x*4+3],C=(A&1)===1,D=(A&2)===2;n.set(d.pts[x*4],d.pts[x*4+1],d.pts[x*4+2]);let N=c&&n.y<0?null:Xn(n,o,l,u,r);if(!N){f=null;continue}let w=N[0],O=N[1];if(D&&(y.moveTo(w+1.8,O),y.arc(w,O,1.8,0,Math.PI*2),f=null),f&&Math.abs(w-f[0])<l*.5&&Math.abs(O-f[1])<u*.5){let G=C&&g?p:m;G.moveTo(f[0],f[1]),G.lineTo(w,O)}f=[w,O],g=C}e.strokeStyle=`rgba(${d.tint},0.16)`,e.lineWidth=1,e.stroke(m),e.strokeStyle=`rgba(${d.tint},0.07)`,e.lineWidth=9,e.stroke(p),e.strokeStyle=`rgba(${d.tint},0.16)`,e.lineWidth=4,e.stroke(p),e.strokeStyle=`rgba(${d.tint},0.85)`,e.lineWidth=1.2,e.stroke(p),e.fillStyle=`rgba(${d.tint},0.75)`,e.fill(y);let v=d.pts.length/4;if(v){n.set(d.pts[v*4-4],d.pts[v*4-3],d.pts[v*4-2]);let x=c&&n.y<0?null:Xn(n,o,l,u,r);x&&(e.globalCompositeOperation="source-over",e.strokeStyle=`rgba(${d.tint},0.95)`,e.lineWidth=1.2,e.beginPath(),e.arc(x[0],x[1],7,0,Math.PI*2),e.stroke(),e.font="600 11px system-ui, sans-serif",e.fillStyle=`rgba(${d.tint},0.95)`,e.strokeStyle="rgba(0,0,0,.8)",e.lineWidth=3,e.strokeText(d.label,x[0]+11,x[1]-9),e.fillText(d.label,x[0]+11,x[1]-9),e.globalCompositeOperation="lighter")}}e.globalCompositeOperation="source-over"}}}}var ce=i=>document.getElementById(i),Ht=Math.PI/180,{stars:eg,texture:tg,manifest:ng}=window.SKY_DATA,ig="HYG v4.1 \xB7 stars.v2 ("+ng.count+" \xE9toiles)",Cp="paleo-astro-phone.v2.session",rg=i=>new R(i[0],i[2],-i[1]),Rp=(i,e)=>new R(Math.cos(e*Ht)*Math.cos(i*Ht),Math.sin(e*Ht),-Math.cos(e*Ht)*Math.sin(i*Ht)),sg=(i,e)=>new R(Math.sin(i*Ht)*Math.cos(e*Ht),Math.sin(e*Ht),-Math.cos(i*Ht)*Math.cos(e*Ht)),Pp=i=>[(Math.atan2(-i.z,i.x)/Ht%360+360)%360,Math.asin(Gt.clamp(i.y,-1,1))/Ht],d0=i=>[(Math.atan2(i.x,-i.z)/Ht%360+360)%360,Math.asin(Gt.clamp(i.y,-1,1))/Ht],$n=[{label:"temps r\xE9el",s:1},{label:"1 min / s",s:60},{label:"10 min / s",s:600},{label:"1 h / s",s:3600},{label:"3 h / s",s:10800},{label:"12 h / s",s:43200},{label:"1 jour / s",s:86400},{label:"3 jours / s",s:259200},{label:"strobo \xB7 1 nuit / s",days:1},{label:"strobo \xB7 1 sem. / s",days:7},{label:"strobo \xB7 1 mois / s",days:30}],Pl=2,Il={plan:"vue droite",pano:"panorama",stereo:"fish-eye"},ag={plan:"pano",pano:"stereo",stereo:"plan"},Ll=259200,og=i=>Math.abs(i)<5?0:Math.sign(i)*Math.pow(10,(Math.abs(i)-5)/95*Math.log10(Ll)),lg=i=>i===0?0:Math.sign(i)*(5+95*Math.log10(Math.max(1,Math.abs(i)))/Math.log10(Ll));function cg(i){let e=Math.abs(i),t=i<0?"\u25C0 ":"";return e===0?"arr\xEAt":e<60?`${t}\xD7 ${e.toFixed(e<10?1:0)}`:e<3600?`${t}${(e/60).toFixed(e<600?1:0)} min / s`:e<86400?`${t}${(e/3600).toFixed(e<36e3?1:0)} h / s`:`${t}${(e/86400).toFixed(1)} j / s`}var ua=33,Ip=i=>i<=2?0:i<=4?1:i<=6?2:3;function ug(i){if(i==null)return[.96,.97,1];let e=Gt.clamp((i+.25)/2,0,1);return[Math.min(1,.83+.34*e),.91+.06*(1-Math.abs(2*e-1)),1-.23*e]}function hg(){let i=new Date,e=eg.map(b=>({id:b[0],name:b[5]||b[0],ra:b[1],dec:b[2],V0:b[3],V:b[3],bv:b[4],dist:b[6],rv:b[9],con:b[10]||"",row:b,band:Ip(b[3]),rgb:ug(b[4]),flags:{}})),t=[[Be.Mercury,"Mercure",[.94,.91,.86]],[Be.Venus,"V\xE9nus",[1,.96,.89]],[Be.Mars,"Mars",[1,.69,.49]],[Be.Jupiter,"Jupiter",[1,.91,.79]],[Be.Saturn,"Saturne",[1,.91,.72]]].map(([b,P,W])=>{let _e=Nd(Ud(b,i,!0));return{id:"planet:"+b,name:P,ra:15*_e.ra,dec:_e.dec,V0:qu(b,i).mag,V:qu(b,i).mag,rgb:W,band:4,planet:!0,flags:{}}});e.push(...t);let n=new Map(e.map((b,P)=>[b.id,P])),r=e.length,s={ra:266.4051,dec:-28.9362,fov:73,realistic:!0,bits:[1,1,1,0],planets:!1,milky:!0,milkySchema:!1,exposure:.6,ghost:!0},a={key:"now",year:"now",label:"Aujourd\u2019hui",convention:"horloge de l\u2019appareil \xB7 positions J2000",frame:"date"},o={site:"none",lat:null,lon:null,tDays:0,speed:Pl,dir:1,rate:600,strobo:0,playing:!1,acc:0,sunAlt:-90,lst:0,proj:"plan",daylight:!1},c=()=>(u()?o.proj:o.proj==="stereo"?"stereo":"plan")==="plan"?zd:104,l=null,u=()=>o.lat!=null,h=(b,P)=>u()?sg(b,P):Rp(b,P),d=new Image,p;try{p=location.hash==="#canvas-2d"?Xu(r,d):Vd(r,d)}catch(b){console.warn("WebGL unavailable, using Canvas 2D",b),p=Xu(r,d)}let{canvas:m,buffers:y}=p;m.tabIndex=0,m.id="skyCanvas",m.setAttribute("aria-label","Sph\xE8re c\xE9leste. Fl\xE8ches : regarder ; + et \u2212 : zoomer ; Entr\xE9e : s\xE9lectionner au centre ; \xC9chap : fermer."),ce("sky").prepend(m),ce("engine").textContent=p.name;let f=new qt(s.fov,1,.05,30);y.ghost=new Float32Array(r*3);let g=qd(ce("overlay")),v=-1,x=-1,S=null,A=!1,C=0,D=0;function N(){let b=performance.now();D++,queueMicrotask(()=>{if(l)for(let ke of l.tracks){let $e=Ve(ke.key);$e&&l.setBase(ke.key,$e)}});let P=a.year==="now",W=P?Tl(i.getFullYear()+i.getMonth()/12):Tl(a.year),_e=a.frame==="date";for(let ke=0;ke<r;ke++){let $e=e[ke],At,xt=$e.V0,rn={};if($e.planet)At=mr($e.ra,$e.dec);else if(P)At=mr($e.ra,$e.dec);else{let Qt=gp($e.row,a.year);At=Qt.dir,xt=Qt.V,rn=Qt.flags}let bn=mr($e.ra,$e.dec);_e&&(At=Al(W,At),bn=Al(W,bn)),y.ghost[ke*3]=bn[0],y.ghost[ke*3+1]=bn[2],y.ghost[ke*3+2]=-bn[1],$e.V=xt,$e.flags=rn,$e.band=$e.planet?4:Ip(xt),$e.dir=At,y.positions[ke*3]=At[0],y.positions[ke*3+1]=At[2],y.positions[ke*3+2]=-At[1],y.photometry[ke*2]=xt,y.photometry[ke*2+1]=$e.band,y.tint[ke*3]=$e.rgb[0],y.tint[ke*3+1]=$e.rgb[1],y.tint[ke*3+2]=$e.rgb[2]}let pe=_e?W:[[1,0,0],[0,1,0],[0,0,1]],We=new Ne().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),Ke=new Ne().set(pe[0][0],pe[0][1],pe[0][2],0,pe[1][0],pe[1][1],pe[1][2],0,pe[2][0],pe[2][1],pe[2][2],0,0,0,0,1);p.setFrameRotation(new Ne().multiplyMatrices(We,new Ne().multiplyMatrices(Ke,We.clone().invert()))),p.commit(["position","photometry","tint"]);let ut=[0,0,0,0];for(let ke of e)ke.planet||ut[ke.band]++;s.bandCounts=ut,w(),console.log(`[scene] ${a.label} built in ${(performance.now()-b).toFixed(0)} ms`)}function w(){let b=K?K.members():new Set;y.emph.fill(0);for(let P of b)y.emph[P]=1;p.commit(["emph"])}function O(){return a.year==="now"?i.getFullYear()+i.getMonth()/12:a.year}function G(){if(!u()){He.matrix.identity(),He.horizon=!1,He.limitMag=99,He.proj=o.proj==="stereo"?"stereo":"plan",s.sunAlt=-90;return}He.proj=o.proj;let b=wl(O()),P=u0(o.tDays,b),W=mr(P.ra,P.dec);o.lst=P.lst,o.sun=P,o.sunAlt=Rl(W,o.lat,P.lst),s.sunAlt=o.daylight?o.sunAlt:-90,He.matrix.copy(h0(o.lat,P.lst)),He.horizon=!0,He.limitMag=o.daylight?Tp(o.sunAlt):99,o.sunVector=rg(W).applyMatrix4(He.matrix)}function F(){f.fov=s.fov,f.lookAt(h(s.ra,s.dec)),f.updateProjectionMatrix(),f.updateMatrixWorld()}function ee(){g.render({camera:f,w:m.clientWidth,h:m.clientHeight,layers:K.layers,positions:y.positions,photometry:y.photometry,realistic:s.realistic,marker:v,anchor:K.drawing?K.anchor:-1,candidate:x,pointer:S,drawing:K.drawing,names:te,ghostPositions:a.year!=="now"&&s.ghost?y.ghost:null,playheads:ye.playheads(),horizon:u(),sun:u()?{alt:o.sunAlt,vector:o.sunVector}:null})}function X(){G(),F(),p.paint(f,s),ee(),l&&l.draw(f,u()),ce("position").textContent=u()?`Az ${s.ra.toFixed(0)}\xB0 \xB7 h ${s.dec.toFixed(1)}\xB0 \xB7 champ ${Math.round(s.fov)}\xB0`:`AD ${(s.ra/15).toFixed(2)} h \xB7 \u03B4 ${s.dec.toFixed(1)}\xB0 \xB7 champ ${Math.round(s.fov)}\xB0`,u()&&it(),ce("field").textContent=Math.round(s.fov)+"\xB0",ce("more").disabled=s.fov<=4,ce("less").disabled=s.fov>=c(),A&&v>=0?Ae(v):S&&!K.drawing&&!A&&le(S)}function j(){C||(C=requestAnimationFrame(()=>{C=0,X()}))}let se=!1,ve=0,H=!1;function Q(b=performance.now()){if(!se&&!o.playing&&!ye.master.on){ve=0,H=!1;return}H=!0;let P=ve?Math.min(.25,(b-ve)/1e3):0;ve=b,o.playing&&u()?($(P),X()):(se||ye.master.on)&&K.layers.some(W=>W.visible&&W.verts?.length)&&(F(),ee()),requestAnimationFrame(Q)}function $(b){let P=o.tDays;if(o.strobo){o.acc+=o.strobo*b;let W=Math.floor(o.acc);W&&(o.tDays+=o.dir*W,o.acc-=W,ue(P,o.tDays,!0))}else o.tDays+=o.rate*b/86400,ue(P,o.tDays,!1);wt()}function ue(b,P,W){if(!l||!l.tracks.length||!u())return;let _e=wl(O()),pe=(Ke,ut)=>{let ke=u0(Ke,_e),$e=Rl(mr(ke.ra,ke.dec),o.lat,ke.lst)<-12;l.record(h0(o.lat,ke.lst),$e,ut,Ke)};if(W){pe(P,!0);return}let We=Math.min(400,Math.max(1,Math.ceil(Math.abs(P-b)*361/.4)));for(let Ke=1;Ke<=We;Ke++)pe(b+(P-b)*Ke/We,!1)}let re=b=>Cl(e[b],a.culture,a);function te(b){let P=e[b];if(P.planet)return P.name;let W=re(b);return W.kind==="none"?a.culture==="aurignacien"?"?":P.name:W.name}let he=b=>{let P=e[b];return P.planet?s.planets&&a.year==="now":!!s.bits[P.band]},K,be=new R,ye=pp({getLayers:()=>K?K.layers:[],positions:y.positions,objects:e,getSky:()=>({matrix:He.matrix,observer:u(),gaze:be.copy(h(s.ra,s.dec)),tDays:u()?o.tDays:0,strobo:o.playing&&o.strobo>0,stamp:D}),onState:b=>T(b)});K=mp({orchestra:ye,objects:e,byId:n,$:ce,catalogVersion:ig,getScene:()=>a,nameOf:te,getView:()=>({ra:s.ra,dec:s.dec,fov:s.fov}),notify:Ot,view:(b,P,W)=>Ee(b,P,W),onChange:b=>{w(),j(),T(ye.master),b.startsWith("draw-start")||ct()}});function T(b){let P=ye.sounding();for(let[W,_e,pe]of[["soundBtn","\u266A Son","\u266A Son"],["soundBtn2","\u266A Son : on","\u266A Son : off"]]){let We=ce(W);We.setAttribute("aria-pressed",String(b.on)),We.textContent=b.on?_e:pe}ce("orchCount").textContent=b.on?`${P} formation${P>1?"s":""} sonore${P>1?"s":""}`:"moteur Arch\xE9ophone \xB7 son coup\xE9",ce("orchTempoValue").textContent=`${Math.round(b.tempo)} bpm`,ce("orchVolumeValue").textContent=`${Math.round(b.volume*100)} %`,ce("orchRootValue").textContent=z(b.root),ce("orchReading").value=b.reading,ce("orchScale").value=b.scale,ce("orchFollow").checked=b.follow,ce("orchRoot").value=b.root,b.on&&!H&&requestAnimationFrame(Q)}async function _(b){let P=b??!ye.master.on;try{await ye.setOn(P)}catch(W){Ot("Son indisponible : "+W.message);return}M=P,P&&!ye.sounding()&&Ot("Son activ\xE9. Affichez une figure (Calques \u2192 Figures) ou \xAB Tracer \xBB une constellation : chacune joue sa m\xE9lodie."),ct()}ce("soundBtn").addEventListener("click",()=>_()),ce("soundBtn2").addEventListener("click",()=>_()),ce("soundAllOff").addEventListener("click",()=>{for(let b of K.layers)en(b).on=!1;K.renderPanel(),T(ye.master),ct()}),ce("soundAllOn").addEventListener("click",()=>{for(let b of K.layers){let P=en(b);ye.master.follow?delete P.on:b.visible&&(P.on=!0)}ye.master.on||_(!0),K.renderPanel(),T(ye.master),ct()});function z(b){return`${["do","do\u266F","r\xE9","mi\u266D","mi","fa","fa\u266F","sol","la\u266D","la","si\u266D","si"][(b%12+12)%12]}${Math.floor(b/12)-1}`}for(let[b,P]of l0){let W=document.createElement("option");W.value=b,W.textContent=P,ce("orchReading").append(W)}{let b=new Map;for(let[P,W]of Object.entries(Kt)){if(!b.has(W.group)){let pe=document.createElement("optgroup");pe.label=W.group,b.set(W.group,pe),ce("orchScale").append(pe)}let _e=document.createElement("option");_e.value=P,_e.textContent=W.name,b.get(W.group).append(_e)}}let B=()=>{K.renderPanel(),T(ye.master),ct()};ce("orchReading").addEventListener("change",b=>{ye.setReading(b.target.value),B()}),ce("orchScale").addEventListener("change",b=>{ye.setScale(b.target.value),B()}),ce("orchRoot").addEventListener("input",b=>{ye.setRoot(+b.target.value),T(ye.master)}),ce("orchRoot").addEventListener("change",()=>B()),ce("orchFollow").addEventListener("change",b=>{ye.setFollow(b.target.checked),B()});let M=!0,E=b=>{if(b.target.closest&&b.target.closest("#soundBtn,#soundBtn2")){k();return}k(),M&&!ye.master.on&&_(!0)},k=()=>{for(let b of["pointerdown","keydown"])window.removeEventListener(b,E,!0)};for(let b of["pointerdown","keydown"])window.addEventListener(b,E,!0);ce("orchTempo").addEventListener("input",b=>{ye.setTempo(+b.target.value),ct()}),ce("orchVolume").addEventListener("input",b=>{ye.setVolume(+b.target.value/100),ct()});let L=Xd({engine:p,camera:f,count:r,buffers:y,state:s,isEnabled:he}),Z=ce("loupe"),q=Z.querySelector("canvas"),J=q.getContext("2d");J.imageSmoothingEnabled=!1;function Me(b,P){let W=Math.floor(q.width/2),_e=b-W,pe=P-W,We=Math.max(0,_e),Ke=Math.max(0,pe),ut=Math.min(m.width,_e+q.width)-We,ke=Math.min(m.height,pe+q.height)-Ke;J.fillStyle="#000",J.fillRect(0,0,q.width,q.height),ut>0&&ke>0&&J.drawImage(m,We,Ke,ut,ke,We-_e,Ke-pe,ut,ke)}function Ce(b,P,W){let _e=m.clientWidth,pe=m.clientHeight;Z.dataset.pinned=String(W),W?(Z.style.left=_e-140+"px",Z.style.top="14px"):(Z.style.left=Math.max(6,Math.min(_e-136,b+22))+"px",Z.style.top=Math.max(6,Math.min(pe-160,P-64))+"px"),Z.dataset.open="true"}function le([b,P]){let W=L.pick([b,P],0);if(W.direct){let[_e,pe]=[Math.floor(b*m.width/m.clientWidth),Math.floor(P*m.height/m.clientHeight)];Me(_e,pe),ce("loupeName").textContent=te(W.index),Ce(b,P,!1)}else Z.dataset.open="false"}function Ae(b){let P=L.screenXY(b);if(!P){Z.dataset.open="false";return}Me(Math.floor(P[0]*m.width/m.clientWidth),Math.floor(P[1]*m.height/m.clientHeight)),ce("loupeName").textContent=te(b),Ce(P[0],P[1],!0)}function U(){A=!1,Z.dataset.open="false",Z.dataset.pinned="false"}ce("closeLoupe").addEventListener("click",()=>{U(),j()});let Y=ce("loreBox"),ae=ce("altSelect");function me(b,P){let W=document.createElement("div");W.className="loreLine";let _e=document.createElement("span");_e.className="loreKey",_e.textContent=b;let pe=document.createElement("span");return pe.textContent=P,W.append(_e,pe),W}function xe(b,P=null){Y.replaceChildren(),ae.replaceChildren();let W=e[b];if(!W){ce("loreCulture").textContent="";return}let _e=_i.find(ke=>ke.key===a.culture)?.label||"";ce("loreCulture").textContent=_e;let pe=P||re(b),We=P?P.culture:a.culture;if(W.planet){Y.append(me("objet","plan\xE8te du syst\xE8me solaire, position g\xE9ocentrique du jour ; hors lectures culturelles dans ce prototype"));return}if(P&&Y.append(me("lecture transpos\xE9e",`${_i.find(ke=>ke.key===We)?.label||We} \u2014 affich\xE9e \xE0 la demande, ne vaut pas attribution`)),We==="iau")Y.append(me("d\xE9signation",`${W.name} \xB7 ${W.id}`+(W.con?` \xB7 r\xE9gion UAI ${W.con}`:""))),W.dist&&Y.append(me("distance",`${W.dist<100?W.dist.toFixed(1):Math.round(W.dist)} pc (${(W.dist*3.2616).toFixed(0)} al) \u2014 parallaxe Hipparcos via HYG`)),W.bv!=null&&Y.append(me("couleur",`B\u2212V ${W.bv.toFixed(2)} (indicatif)`)),Y.append(me("statut","nom usuel (UAI / WGSN) ou d\xE9signation de Bayer\u2013Flamsteed ; aucune attribution \xE0 Hubert Reeves"));else if(We==="babylon")pe.kind==="none"?Y.append(me("MUL.APIN",pe.detail)):(Y.append(me("sum\xE9rien",pe.name)),pe.akk&&Y.append(me("akkadien",pe.akk)),pe.fr&&Y.append(me("traduction",pe.fr)),pe.ident&&Y.append(me("identification",pe.ident)),Y.append(me("statut",pe.status+(pe.kind==="region"?" \xB7 lecture de r\xE9gion":""))),pe.ref&&Y.append(me("source",pe.ref))),!P&&pe.status==="transpos\xE9"&&Y.append(me("attention","sc\xE8ne hors de la fen\xEAtre d\u2019attestation du corpus (\u2248 1400\u2013300 av. n. \xE8.) : lecture transpos\xE9e"));else if(We==="aurignacien"){Y.append(me("attribution","aucun nom attest\xE9 \u2014 ind\xE9termin\xE9"));for(let ke of pe.hyp||[]){let $e=Sp[ke];if(!$e)continue;let At=document.createElement("details");At.className="hyp";let xt=document.createElement("summary");xt.textContent="Hypoth\xE8se publi\xE9e \xB7 "+$e.title,At.append(xt);for(let[rn,bn]of[["p\xE9riode",$e.period],["proposition",$e.claim],["auteur",$e.author],["statut",$e.status],["objections",$e.objections],["test possible",$e.test]])At.append(me(rn,bn));Y.append(At)}}let Ke=(ke,$e)=>{let At=document.createElement("option");At.value=ke,At.textContent=$e,ae.append(At)};Ke("",a.culture==="aurignacien"?"? \u2014 autres lectures\u2026":"Autres lectures\u2026");for(let ke of _i){if(ke.key===a.culture)continue;let $e=Cl(W,ke.key,a),At=$e.kind==="none"?ke.key==="aurignacien"?"?":"\u2014":$e.name;Ke("culture:"+ke.key,`${ke.short} : ${At} (transpos\xE9)`)}let ut=K.layers.filter(ke=>ke.visible&&ke.verts.includes(b)).map(ke=>ke.title);ut.length&&Ke("figures","Figures affich\xE9es utilisant cet astre : "+ut.join(" ; ")),ae.hidden=ae.options.length<=1}ae.addEventListener("change",b=>{let P=b.target.value;if(!(v<0||!P)){if(P.startsWith("culture:")){let W=P.slice(8),_e=Cl(e[v],W,a);xe(v,{..._e,culture:W,status:"transpos\xE9"})}b.target.selectedIndex=0}});function fe(b){v=b;let P=e[b],W=a.year!=="now";if(!P){ce("selName").textContent="\u2014",ce("selMeta").textContent="Touchez un astre, ou centrez-le et appuyez sur Entr\xE9e.",ce("selFlags").textContent="",ce("loreCulture").textContent="",Y.replaceChildren(),ae.hidden=!0,ce("status").textContent="Aucun astre s\xE9lectionn\xE9.";return}let[_e,pe]=bl(P.dir);ce("selName").textContent=te(b),ce("selMeta").textContent=`${P.planet?"plan\xE8te":P.name+" \xB7 "+P.id} \xB7 V ${P.V.toFixed(2)}${W&&!P.planet?" (mod\xE9lis\xE9e)":""} \xB7 AD ${(_e/15).toFixed(3)} h \xB7 \u03B4 ${pe.toFixed(3)}\xB0 (${a.frame==="date"?"\xE9quateur de date":"J2000"})`;let We=[];W&&P.flags.noDist&&We.push("sans distance : d\xE9placement tangentiel seulement"),W&&!P.flags.noDist&&P.flags.noRv&&We.push("sans vitesse radiale : perspective incompl\xE8te"),W&&!P.planet&&We.push(`V aujourd\u2019hui ${P.V0.toFixed(2)}`),ce("selFlags").textContent=We.join(" \xB7 "),xe(b),ce("status").textContent=`${te(b)} \xB7 V ${P.V.toFixed(2)}`}function ie(b,P,W=s.fov){let _e=u()&&o.proj==="pano"?Math.max(-5,90-Math.min(W,104)/2):89.8;s.ra=(b%360+360)%360,s.dec=Gt.clamp(P,u()?-12:-89.8,_e),s.fov=Gt.clamp(W,4,c()),j(),ct()}function Ee(b,P,W){if(a.frame==="date"&&a.year!=="now"){let _e=Al(Tl(a.year),mr(b,P)),[pe,We]=bl(_e);Xe(pe,We,W)}else Xe(b,P,W)}function Xe(b,P,W){if(!u()){ie(b,P,W);return}G();let[_e,pe]=d0(Rp(b,P).applyMatrix4(He.matrix));ie(_e,Math.max(pe,-2),W),pe<0&&Ot(`Sous l\u2019horizon \xE0 cette heure (h ${pe.toFixed(0)}\xB0) : faites d\xE9filer la nuit, ou changez de saison.`)}let Pe=new R;function Ue(b,P){return dl(b,P,f,m.clientWidth,m.clientHeight,Pe),u()?d0(Pe):Pp(Pe)}let Oe=()=>u()?-1:1;function gt(b,P,W){let _e=P==null?null:Ue(P,W),pe=s.fov;if(s.fov=Gt.clamp(s.fov*b,4,c()),_e){F();let We=Ue(P,W),Ke=_e[0]-We[0];Ke>180&&(Ke-=360),Ke<-180&&(Ke+=360),s.ra=(s.ra+Ke*Math.min(1,Math.cos(s.dec*Ht)/Math.max(.22,Math.cos(s.dec*Ht)))+360)%360,s.dec=Gt.clamp(s.dec+(_e[1]-We[1]),-89.8,89.8)}s.fov!==pe&&(U(),j(),ct())}let ht=b=>{let P=m.getBoundingClientRect();return[b.clientX-P.left,b.clientY-P.top]};function V(b,P){if(X(),K.drawing){let _e=L.pick(b,P,{exclude:-1,starsOnly:!0});K.hit(_e.index),j();return}let W=L.pick(b,P);fe(W.index),W.index>=0?(A=!0,Ae(W.index),W.direct||(ce("status").textContent+=" \xB7 astre le plus visible \xE0 proximit\xE9")):U(),j()}let Ge=null,rt=null,we=new Map,dt=0;m.addEventListener("pointerdown",b=>{if(b.button===0){if(m.setPointerCapture?.(b.pointerId),b.pointerType==="touch"&&(we.set(b.pointerId,ht(b)),we.size>=2)){let[P,W]=we.values();rt={d:Math.max(1,Math.hypot(P[0]-W[0],P[1]-W[1])),fov:s.fov},Ge=null;return}Ge={id:b.pointerId,x:b.clientX,y:b.clientY,ra:s.ra,dec:s.dec,moved:!1,type:b.pointerType}}}),m.addEventListener("pointermove",b=>{if(we.has(b.pointerId)&&we.set(b.pointerId,ht(b)),rt&&we.size>=2){let[P,W]=we.values(),_e=Math.max(1,Math.hypot(P[0]-W[0],P[1]-W[1]));s.fov=Gt.clamp(rt.fov*rt.d/_e,4,c()),j();return}if(Ge&&Ge.id===b.pointerId){let P=b.clientX-Ge.x,W=b.clientY-Ge.y;if(Math.hypot(P,W)>4&&(Ge.moved=!0),Ge.moved){let _e=s.fov/Math.max(1,m.clientHeight);U(),ie(Ge.ra+Oe()*P*_e/Math.max(.22,Math.cos(Ge.dec*Ht)),Ge.dec+W*_e)}return}b.pointerType==="mouse"&&(S=ht(b),K.drawing&&(x=L.pick(S,12,{starsOnly:!0}).index),j())});function It(b,P){let W=we.has(b.pointerId);if(we.delete(b.pointerId),we.size<2&&(rt=null),!Ge||Ge.id!==b.pointerId)return;let _e=Ge;Ge=null,P&&!_e.moved&&(_e.type==="touch"&&(dt=performance.now()),V(ht(b),_e.type==="touch"?24:10))}m.addEventListener("pointerup",b=>It(b,!0)),m.addEventListener("pointercancel",b=>It(b,!1)),m.addEventListener("lostpointercapture",b=>{Ge&&Ge.id===b.pointerId&&!Ge.moved||It(b,!1)}),m.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&(S=null,x=-1,A||(Z.dataset.open="false"),j())}),m.addEventListener("wheel",b=>{b.preventDefault();let P=b.deltaMode===0?b.deltaY:b.deltaY*24,[W,_e]=ht(b);gt(Math.exp(Gt.clamp(P/400,-.42,.42)),W,_e)},{passive:!1}),m.addEventListener("keydown",b=>{let W={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[b.key];if(!(u()&&b.code.startsWith("Numpad")&&cs(b))){if(W)ie(s.ra+Oe()*W[0]*s.fov/60,s.dec+W[1]*s.fov/60);else if(b.key==="+"||b.key==="="||b.code==="NumpadAdd")gt(.8);else if(b.key==="-"||b.code==="NumpadSubtract")gt(1.25);else if(u()&&b.code==="Space")ge();else if(u()&&(b.key==="n"||b.key==="N"))oe(1);else if(u()&&(b.key==="p"||b.key==="P"))oe(-1);else if(!(u()&&cs(b)))if(b.key==="Enter")V([m.clientWidth/2,m.clientHeight/2],12);else if(b.key==="Escape")K.drawing?K.stop():(U(),fe(-1)),j();else return}b.preventDefault()});function Lt(){ce("schema").setAttribute("aria-pressed",String(!s.realistic)),ce("photo").setAttribute("aria-pressed",String(s.realistic)),ce("diffuse").hidden=!s.realistic,ce("exposureValue").textContent=`${ce("exposure").value} %`,document.querySelectorAll("input[data-band]").forEach((b,P)=>{b.checked=!!s.bits[P],b.parentElement.querySelector("small").textContent=`${["V \u2264 2","2 < V \u2264 4","4 < V \u2264 6","6 < V \u2264 7,5"][P]} \xB7 ${(s.bandCounts?.[P]||0).toLocaleString("fr-FR")}`}),ce("count").textContent=(s.bandCounts||[]).reduce((b,P,W)=>b+P*s.bits[W],0).toLocaleString("fr-FR")+" \xE9toiles affich\xE9es",ce("planetsRow").hidden=a.year!=="now",v>=0&&!he(v)&&(fe(-1),U()),j(),ct()}ce("schema").addEventListener("click",()=>{s.realistic=!1,Lt()}),ce("photo").addEventListener("click",()=>{s.realistic=!0,Lt()}),document.querySelectorAll("input[data-band]").forEach(b=>b.addEventListener("change",()=>{s.bits[+b.dataset.band]=+b.checked,Lt()})),ce("allStars").addEventListener("change",b=>{s.bits=b.target.checked?[1,1,1,s.bits[3]]:[0,0,0,0],Lt()}),ce("milky").addEventListener("change",b=>{s.milky=b.target.checked,j()}),ce("ghost").addEventListener("change",b=>{s.ghost=b.target.checked,j(),ct()}),ce("planets").addEventListener("change",b=>{s.planets=b.target.checked,Lt()}),ce("exposure").addEventListener("input",b=>{s.exposure=+b.target.value/100,Lt()}),ce("less").addEventListener("click",()=>gt(1/.75)),ce("more").addEventListener("click",()=>gt(.75));let Ln=ce("target"),yn=document.createElement("optgroup");yn.label="Plan\xE8tes (aujourd\u2019hui)",t.forEach(b=>{let P=document.createElement("option");P.value=b.id,P.textContent=b.name,yn.append(P)}),Ln.append(yn),Ln.addEventListener("change",b=>{let P=b.target.value;if(P.startsWith("planet:")){if(a.year!=="now"){Ot("Les plan\xE8tes ne sont calcul\xE9es que pour le ciel d\u2019aujourd\u2019hui.");return}s.planets=ce("planets").checked=!0,Lt();let W=n.get(P),[_e,pe]=bl(e[W].dir);Xe(_e,pe,44)}else{let[W,_e,pe]=P.split(",").map(Number);Ee(W,_e,pe)}b.target.selectedIndex=0});let xn=ce("scene");xi.forEach(b=>{let P=document.createElement("option");P.value=b.key,P.textContent=b.label,xn.append(P)});function et(){let b=a.year!=="now",P=_i.find(_e=>_e.key===a.culture)?.short||"",W=u()?` \xB7 depuis ${Si.find(_e=>_e.key===o.site)?.label||"le sol"} (horizon g\xE9om\xE9trique, temps solaire moyen local)`:" \xB7 sans lieu ni horizon";ce("figCaption").textContent=b?`Fig. \u2014 Ciel calcul\xE9 \xB7 ${a.label} (ann\xE9e ${a.year}) \xB7 ${a.frame==="date"?"\xE9quateur de date":"rep\xE8re J2000"}${W} \xB7 lectures : ${P} \xB7 figures modernes en projection r\xE9trospective`:`Fig. \u2014 Ciel contemporain \xB7 ${u()?"\xE9quateur de date":"sph\xE8re \xE9quatoriale J2000"}${W} \xB7 lectures : ${P}`}function vt(b,{userChoice:P=!1}={}){let W=xi.find(We=>We.key===b)||xi[0];Object.assign(a,{key:W.key,year:W.year,label:W.label,convention:W.convention}),xn.value=W.key,N();let _e=W.year!=="now";document.body.dataset.retro=String(_e);let pe=_i.find(We=>We.key===a.culture)?.short||"";if(et(),ce("sceneNote").textContent=W.note+(_e?` \xB7 obliquit\xE9 ${wl(W.year).toFixed(2)}\xB0 \xB7 p\xF4le de date \xE0 ${(Math.acos(Math.min(1,El(W.year)[2]))/Ht).toFixed(1)}\xB0 du p\xF4le actuel`:""),v>=0&&fe(v),ce("ghostRow").hidden=!_e,P&&W.figures){let We=null;for(let Ke of W.figures){let ut=K.addEditorial(Ke);We||(We=ut)}if(We&&We.key){let Ke=K.editorialByKey(We.key);if(Ke){let[ut,ke,$e]=Ke.view;Ee(ut,ke,$e)}}Ot(`${We?We.title:"Figure"} projet\xE9e \xE0 ${W.label} \u2014 en pointill\xE9, sa forme d\u2019aujourd\u2019hui dans le m\xEAme rep\xE8re.`)}K.renderPanel(),Lt(),zi()}xn.addEventListener("change",b=>{let P=xi.find(W=>W.key===b.target.value);P&&P.culture&&Tt(P.culture,!1),vt(b.target.value,{userChoice:!0})});let lt=ce("culture"),Ct=ce("culture2");_i.forEach(b=>{for(let P of[lt,Ct]){let W=document.createElement("option");W.value=b.key,W.textContent=b.label,P.append(W)}});function Tt(b,P=!0){a.culture=_i.some(_e=>_e.key===b)?b:"iau",lt.value=a.culture,Ct.value=a.culture;let W=_i.find(_e=>_e.key===a.culture);ce("cultureNote").textContent=W.note,document.body.dataset.culture=a.culture,zi(),P&&(v>=0&&fe(v),K.renderPanel(),j(),ct())}lt.addEventListener("change",b=>Tt(b.target.value)),Ct.addEventListener("change",b=>Tt(b.target.value)),document.querySelectorAll("input[name=frame]").forEach(b=>b.addEventListener("change",P=>{a.frame=P.target.value,vt(a.key)}));let pn=ce("site"),zt=ce("site2");Si.forEach(b=>{for(let P of[pn,zt]){let W=document.createElement("option");W.value=b.key,W.textContent=b.label,P.append(W)}});function tn(b,P,W,{keepView:_e=!0}={}){let pe=_e?h(s.ra,s.dec):null,We=u(),Ke=He.matrix.clone();if(o.site=b.key,o.lat=P,o.lon=W,pn.value=zt.value=b.key,u()&&a.frame!=="date"&&(a.frame="date",document.querySelector("input[name=frame][value=date]").checked=!0,N()),document.querySelector("input[name=frame][value=j2000]").disabled=u(),document.body.dataset.observer=String(u()),ce("timeBar").hidden=ce("pad").hidden=ce("observerControls").hidden=!u(),ce("siteNote").textContent=u()?`${b.note||""} \u03C6 ${P.toFixed(2)}\xB0, \u03BB ${W.toFixed(2)}\xB0 \xB7 horizon g\xE9om\xE9trique (relief ignor\xE9) \xB7 ${P<0?"h\xE9misph\xE8re sud":"h\xE9misph\xE8re nord"}`:b.note||"La sph\xE8re montre toutes les directions, sans horizon : choisissez un lieu pour voir ce qui se l\xE8ve et ce qui reste cach\xE9.",et(),ce("footMode").textContent=u()?`DEPUIS LE SOL \xB7 ${b.label.toUpperCase()}`:"SPH\xC8RE DE DIRECTIONS \xB7 360\xB0",G(),pe){if(u()&&!We){let[ut,ke]=d0(pe.applyMatrix4(He.matrix));s.ra=ut,s.dec=Math.max(ke,5)}else if(!u()&&We){let[ut,ke]=Pp(pe.applyMatrix4(Ke.invert()));s.ra=ut,s.dec=ke}}else u()&&(s.dec<5||!Number.isFinite(s.dec))&&(s.dec=25);u()||(o.playing=!1,ce("play").setAttribute("aria-pressed","false"),ce("play").textContent="\u25B6"),wt(),zi(),v>=0&&fe(v),j(),ct()}function _n(b,{userChoice:P=!1}={}){let W=Si.find(_e=>_e.key===b)||Si[0];if(W.key==="mine"){if(!navigator.geolocation){Ot("G\xE9olocalisation indisponible dans ce navigateur."),_n("none");return}ce("siteNote").textContent="Demande de position au navigateur\u2026",navigator.geolocation.getCurrentPosition(_e=>{tn(W,Math.round(_e.coords.latitude*100)/100,Math.round(_e.coords.longitude*100)/100),Ot("Position arrondie \xE0 0,01\xB0 \u2014 conserv\xE9e dans ce navigateur seulement.")},()=>{Ot("Position refus\xE9e ou indisponible : lieu de repli, Paris."),_n("paris")},{timeout:8e3,maximumAge:6e5});return}tn(W,W.lat,W.lon),P&&u()&&(Mn(1),o.playing||ge(!0),Ot(`${W.label} : le temps d\xE9file (${$n[o.speed].label}). Pav\xE9 num\xE9rique : 1/2 lecture/pause \xB7 4/5 arri\xE8re/avant \xB7 7/8 plus vite/moins vite \xB7 3/6/9 r\xE9initialiser \xB7 0 lieu suivant.`))}pn.addEventListener("change",b=>_n(b.target.value,{userChoice:!0})),zt.addEventListener("change",b=>_n(b.target.value,{userChoice:!0}));function cs(b){switch(b.code.startsWith("Numpad")?b.code.slice(6):b.key.length===1?b.key:""){case"1":ge(!0);break;case"2":ge(!1);break;case"3":ge(!1),pt(0,0),Ot("Arr\xEAt \xB7 retour au minuit du solstice d\u2019hiver.");break;case"4":Mn(-1),ge(!0);break;case"5":Mn(1),ge(!0);break;case"6":Mn(1);break;case"7":bi(us()+1);break;case"8":bi(us()-1);break;case"9":bi(Pl);break;case"0":ne(1);break;case"Decimal":case".":case",":de(1);break;default:return!1}return!0}function Mn(b){o.dir=b,o.rate=b*(Math.abs(o.rate)||$n[o.speed].s||3600),ce("rewind").setAttribute("aria-pressed",String(b<0)),ce("forward").setAttribute("aria-pressed",String(b>0)),I()}function bi(b){o.speed=Math.max(0,Math.min($n.length-1,b)),o.acc=0;let P=$n[o.speed];P.days?o.strobo=P.days:(o.strobo=0,o.rate=o.dir*P.s),I(),ct()}function us(){if(o.strobo)return o.speed;let b=Math.abs(o.rate),P=0;return $n.forEach((W,_e)=>{W.s&&Math.abs(Math.log(W.s/Math.max(1,b)))<Math.abs(Math.log(($n[P].s||1)/Math.max(1,b)))&&(P=_e)}),P}function ha(b){o.strobo=0,o.rate=Math.max(-Ll,Math.min(Ll,b)),b!==0&&(o.dir=Math.sign(b)),o.speed=us(),ce("rewind").setAttribute("aria-pressed",String(o.dir<0)),ce("forward").setAttribute("aria-pressed",String(o.dir>0)),I(!0),b!==0&&!o.playing&&ge(!0)}function I(b=!1){ce("speedLabel").textContent=o.strobo?(o.dir<0?"\u25C0 ":"")+$n[o.speed].label:cg(o.rate),ce("slower").disabled=o.speed===0,ce("faster").disabled=o.speed===$n.length-1,b||(ce("rate").value=o.strobo?o.dir*100:lg(o.rate))}function ne(b){let P=Si.filter(_e=>_e.key!=="mine").map(_e=>_e.key),W=P.indexOf(o.site);_n(P[(W+b+P.length)%P.length],{userChoice:!0})}function de(b){let P=xi.findIndex(_e=>_e.key===a.key),W=xi[(P+b+xi.length)%xi.length];W.culture&&Tt(W.culture,!1),vt(W.key,{userChoice:!0})}function ge(b){o.playing=b??!o.playing,ce("play").setAttribute("aria-pressed",String(o.playing)),ce("play").textContent=o.playing?"\u275A\u275A":"\u25B6",ve=0,o.playing?H||requestAnimationFrame(Q):ct()}function oe(b){o.tDays+=b,o.acc=0,ue(o.tDays-b,o.tDays,!0),wt(),j(),ct()}ce("play").addEventListener("click",()=>ge()),ce("nextNight").addEventListener("click",()=>oe(1)),ce("prevNight").addEventListener("click",()=>oe(-1)),ce("faster").addEventListener("click",()=>bi(o.speed+1)),ce("slower").addEventListener("click",()=>bi(o.speed-1)),ce("rewind").addEventListener("click",()=>{Mn(-1),ge(!0)}),ce("forward").addEventListener("click",()=>{Mn(1),ge(!0)}),ce("padToggle").addEventListener("click",()=>{let b=document.body.dataset.pad!=="on";document.body.dataset.pad=b?"on":"off",ce("padToggle").setAttribute("aria-pressed",String(b))}),ce("rate").addEventListener("input",b=>ha(og(+b.target.value))),ce("rate").addEventListener("change",()=>ct());function Te(b){o.proj=Il[b]?b:"plan",ce("projBtn").textContent=Il[o.proj],ce("projBtn").title="Projection : vue droite (comme un appareil photo, lignes droites, champ \u2264 75\xB0) \u2192 panorama (horizon droit, champ large) \u2192 fish-eye (st\xE9r\xE9ographique)",G(),ie(s.ra,s.dec),j(),ct()}ce("projBtn").addEventListener("click",()=>Te(ag[o.proj]||"plan"));function Le(b){o.daylight=b,ce("dayBtn").setAttribute("aria-pressed",String(b)),ce("dayBtn").textContent=b?"jour : on":"jour : off",j(),ct()}ce("dayBtn").addEventListener("click",()=>Le(!o.daylight)),l=Ap(ce("trails"));let De=ce("trackSel"),Fe=[...ia,...pl].filter(b=>b.key);function ze(){De.replaceChildren();let b=(P,W)=>{let _e=document.createElement("option");_e.value=P,_e.textContent=W,De.append(_e)};b("",l.tracks.length?`Suivis : ${l.tracks.map(P=>P.label).join(" \xB7 ")}`:"Suivre (pose longue)\u2026"),b("sel","\u25CE astre s\xE9lectionn\xE9");for(let P of Fe)b("fig:"+P.key,(l.has("fig:"+P.key)?"\u2713 ":"")+(P.short||P.title));De.value=""}function je(b){return(b.vertices||[...new Set((b.chains||[]).flat())]).map(W=>n.get(W)).filter(W=>W!=null)}function Ve(b){let P=new R,W=y.positions;if(b.startsWith("star:")){let pe=+b.slice(5);return P.set(W[pe*3],W[pe*3+1],W[pe*3+2])}let _e=Fe.find(pe=>"fig:"+pe.key===b);if(!_e)return null;for(let pe of je(_e))P.add(new R(W[pe*3],W[pe*3+1],W[pe*3+2]));return P.lengthSq()?P.normalize():null}function Qe(b,P){let W=Ve(b);if(W){if(l.has(b)){l.remove(b),Ot(`Suivi arr\xEAt\xE9 : ${P}.`),ze(),zi(),j();return}if(l.add(b,P,W),ue(o.tDays,o.tDays,!0),b.startsWith("fig:")){let _e=Fe.find(pe=>"fig:"+pe.key===b);K.layers.some(pe=>pe.key===_e.key&&pe.visible)||K.addEditorial(_e.key),Ee(..._e.view.slice(0,2),Math.max(s.fov,80))}o.playing||ge(!0),Ot(`Suivi : ${P}. La trace brille la nuit (Soleil sous \u221212\xB0) et reste p\xE2le le jour : le cercle quotidien est le m\xEAme chaque jour, ce sont les arcs nocturnes qui tournent avec les saisons. Mode \xAB strobo \xBB : un point par nuit.`),ze(),zi(),j()}}De.addEventListener("change",b=>{let P=b.target.value;if(P)if(P==="sel"){if(v<0){Ot("S\xE9lectionnez d\u2019abord une \xE9toile (clic), puis \xAB astre s\xE9lectionn\xE9 \xBB."),ze(),zi();return}Qe("star:"+v,te(v))}else{let W=Fe.find(_e=>"fig:"+_e.key===P);Qe(P,W.short||W.title)}}),ce("trackClear").addEventListener("click",()=>{l.clear(),ue(o.tDays,o.tDays,!0),j()}),ce("trackStop").addEventListener("click",()=>{l.reset(),ze(),zi(),j()}),ze();let yt=ce("dayOfYear"),_t=ce("hourOfNight");function wt(){let b=Math.floor(o.tDays+.5),P=Math.round((o.tDays-b)*1440);yt.value=(b%365+365)%365,_t.value=Math.max(-720,Math.min(720,P)),I()}function pt(b,P){let W=o.tDays;o.tDays=b+P/1440,o.acc=0,ue(W,o.tDays,!0),j(),ct()}yt.addEventListener("input",()=>pt(+yt.value,+_t.value)),_t.addEventListener("input",()=>pt(Math.floor(o.tDays+.5),+_t.value));function it(){let b=o.sun;if(!b)return;let P=Math.round((o.tDays-Math.floor(o.tDays))*1440)%1440,W=String(Math.floor(P/60)).padStart(2,"0"),_e=String(P%60).padStart(2,"0"),pe=o.sunAlt,We=pe>0?"jour":pe>-6?"cr\xE9puscule civil":pe>-12?"cr\xE9puscule nautique":pe>-18?"cr\xE9puscule astronomique":"nuit noire",Ke=Ep(b.lambda,o.lat<0);ce("clock").innerHTML=`<b>${W} h ${_e}</b> TSML \xB7 ${Ke}${l&&l.tracks.length?` \xB7 pose : ${Math.max(0,o.tDays-Math.min(...l.tracks.map(ke=>ke.since??o.tDays))).toFixed(1)} j`:""}`;let ut=ce("dayGauge");ut.querySelector("i").style.left=`${((pe+90)/180*100).toFixed(1)}%`,ut.querySelector(".glyph").textContent=pe>0?"\u2600":pe>-18?"\u25D0":"\u263E",ut.querySelector(".gText").textContent=`Soleil ${pe>=0?"+":"\u2212"}${Math.abs(pe).toFixed(0)}\xB0 \xB7 ${We}`,ce("dayValue").textContent=`J+${(Math.floor(o.tDays+.5)%365+365)%365} \xB7 ${Ke}`,ce("hourValue").textContent=`${W} h ${_e}`}let Mt=0;function Dt(b){let P=s.fov/14;if(b==="zenith"){ie(s.ra,89.8);return}let W={up:[0,P],down:[0,-P],left:[-P,0],right:[P,0]}[b];ie(s.ra+Oe()*W[0],s.dec+W[1])}for(let b of ce("pad").querySelectorAll("button")){let P=_e=>{_e.preventDefault(),b.setPointerCapture?.(_e.pointerId),Dt(b.dataset.pad),clearInterval(Mt),b.dataset.pad!=="zenith"&&(Mt=setInterval(()=>Dt(b.dataset.pad),90))},W=()=>clearInterval(Mt);b.addEventListener("pointerdown",P),b.addEventListener("pointerup",W),b.addEventListener("pointercancel",W),b.addEventListener("lostpointercapture",W)}ce("drawerToggle").addEventListener("click",()=>{let b=document.body.dataset.drawer!=="open";document.body.dataset.drawer=b?"open":"closed",ce("drawerToggle").setAttribute("aria-expanded",String(b))}),ce("drawerClose").addEventListener("click",()=>{document.body.dataset.drawer="closed",ce("drawerToggle").setAttribute("aria-expanded","false")});let Ye=ce("newBadge"),Je=setTimeout(()=>Ye.classList.add("late"),9e3),nn=setTimeout(()=>{Ye.classList.contains("opened")||(Ye.hidden=!0)},15e3);Ye.addEventListener("click",()=>{clearTimeout(Je),clearTimeout(nn),Ye.classList.add("opened"),ce("about").hidden=!ce("about").hidden}),ce("aboutClose").addEventListener("click",()=>{ce("about").hidden=!0});let fr=0;function Ot(b,P){let W=ce("toast");W.replaceChildren();let _e=document.createElement("span");if(_e.textContent=b,W.append(_e),P){let pe=document.createElement("button");pe.type="button",pe.textContent=P.label,pe.addEventListener("click",()=>{P.action(),W.hidden=!0}),W.append(pe)}W.hidden=!1,clearTimeout(fr),fr=setTimeout(()=>{W.hidden=!0},P?7e3:3500)}let Sn=0;function ct(){clearTimeout(Sn),Sn=setTimeout(()=>{try{localStorage.setItem(Cp,JSON.stringify({paleo:K.serialise(),state:{ra:s.ra,dec:s.dec,fov:s.fov,realistic:s.realistic,bits:s.bits,milky:s.milky,exposure:s.exposure,ghost:s.ghost},scene:{key:a.key,frame:a.frame,culture:a.culture},obs:{site:o.site,lat:o.lat,lon:o.lon,tDays:o.tDays,speed:o.speed,rate:o.rate,proj:o.proj,daylight:o.daylight},orchestra:{tempo:ye.master.tempo,volume:ye.master.volume,reading:ye.master.reading,scale:ye.master.scale,root:ye.master.root,follow:ye.master.follow,wanted:M},v:ua}))}catch{}},400)}function Ei(){try{let b=localStorage.getItem(Cp);if(!b)return!1;let P=JSON.parse(b);if(Object.assign(s,P.state||{}),(!Array.isArray(s.bits)||s.bits.length!==4)&&(s.bits=[1,1,1,0]),ce("exposure").value=Math.round(s.exposure*100),ce("ghost").checked=s.ghost!==!1,P.scene?(a.frame=P.scene.frame||"date",document.querySelector(`input[name=frame][value=${a.frame}]`).checked=!0,Tt(P.scene.culture||"iau",!1),vt(P.scene.key)):(Tt("iau",!1),vt("now")),P.paleo&&K.load(P.paleo,{replace:!0}),P.orchestra&&(ye.setTempo(P.orchestra.tempo),ye.master.volume=Math.max(0,Math.min(1,+P.orchestra.volume||.65)),ce("orchTempo").value=ye.master.tempo,ce("orchVolume").value=Math.round(ye.master.volume*100),P.orchestra.reading&&ye.setReading(P.orchestra.reading),P.orchestra.scale&&ye.setScale(P.orchestra.scale),P.orchestra.root&&ye.setRoot(P.orchestra.root),typeof P.orchestra.follow=="boolean"&&ye.setFollow(P.orchestra.follow),P.orchestra.wanted===!1&&(M=!1)),(!P.v||P.v<28)&&(P.obs={site:"chauvet",tDays:-.25,speed:Pl}),P.obs&&P.obs.proj&&P.v>=ua&&(o.proj=Il[P.obs.proj]?P.obs.proj:"plan"),P.obs&&P.obs.daylight&&(o.daylight=!0),P.obs&&Number.isFinite(P.obs.rate)&&P.v>=ua&&(o.rate=P.obs.rate),P.obs&&P.obs.site&&P.obs.site!=="none"){o.tDays=+P.obs.tDays||0,o.speed=P.v>=ua&&$n[P.obs.speed]?P.obs.speed:Pl;let W=Si.find(_e=>_e.key===P.obs.site);W&&W.key==="mine"&&P.obs.lat!=null?tn(W,P.obs.lat,P.obs.lon,{keepView:!1}):W&&W.lat!=null&&tn(W,W.lat,W.lon,{keepView:!1})}return P.v>=ua||(s.fov=Math.min(s.fov,60)),!0}catch(b){return console.warn("restore failed",b),!1}}function mn(){let b=Math.max(1,ce("sky").clientWidth),P=Math.max(1,ce("sky").clientHeight);p.resize(b,P),f.aspect=b/P,j()}if(new ResizeObserver(mn).observe(ce("sky")),d.addEventListener("load",j),d.addEventListener("error",()=>{ce("sceneNote").textContent+=" \xB7 fond diffus indisponible"}),d.src=tg,ce("epoch").textContent=i.toLocaleString("fr-FR")+" \xB7 plan\xE8tes g\xE9ocentriques J2000",!Ei()){Tt("iau",!1),vt("now"),o.tDays=-.25;let b=Si.find(P=>P.key==="chauvet");tn(b,b.lat,b.lon,{keepView:!1}),s.ra=180,s.dec=25,s.fov=60}s.fov=Math.min(s.fov,c()),ce("projBtn").textContent=Il[o.proj],u()?(Mn(1),setTimeout(()=>ge(!0),300)):tn(Si[0],null,null,{keepView:!1}),mn(),Lt(),fe(-1),T(ye.master),jd(),document.body.dataset.ready="true";let gr=matchMedia("(prefers-reduced-motion: reduce)").matches;gr||(se=!0,Q()),document.addEventListener("visibilitychange",()=>{se=!document.hidden&&!gr,(se||o.playing)&&!H&&requestAnimationFrame(Q)}),window.PAP={orchestra:ye,toggleSound:_,state:s,scene:a,obs:o,objects:e,formations:K,setScene:vt,setCulture:Tt,setSite:_n,setClock:pt,togglePlay:ge,stepNight:oe,setSpeed:bi,setDirection:Mn,SPEEDS:$n,setRate:ha,setProjection:Te,setDaylight:Le,startTrack:Qe,tracks:()=>l.tracks.map(b=>({key:b.key,n:b.pts.length/4,night:b.pts.filter((P,W)=>W%4===3&&P&1).length})),view:ie,select:fe,engine:p.name,FRAME:He,altitudeOf:b=>{let P=e.find(W=>W.name===b);return!P||!u()?null:(G(),Rl(P.dir,o.lat,o.lst))},screenXY:b=>{let P=e.findIndex(W=>W.name===b);return P>=0?L.screenXY(P):null}}}try{hg()}catch(i){let e=ce("error");e.hidden=!1,e.textContent="Le navigateur ne peut pas ouvrir le ciel. "+(i?.message||""),console.error(i)}})();
