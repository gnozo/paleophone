// Custom drop-down menus on top of native <select> elements: the native popup cannot be themed (white/blue on
// Windows), so the select stays in the DOM (value, change events, tests, screen readers) and a themed listbox is drawn.
export function enhanceSelect(select) {
  if (select.dataset.enhanced) return;
  select.dataset.enhanced = 'true';
  const wrap = document.createElement('div'); wrap.className = 'menu';
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'menuBtn'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
  const label = document.createElement('span'); label.className = 'menuLabel'; btn.append(label);
  const list = document.createElement('ul'); list.className = 'menuList'; list.setAttribute('role', 'listbox'); list.hidden = true;
  select.parentNode.insertBefore(wrap, select); wrap.append(select, btn, list);
  select.classList.add('menuNative');
  btn.setAttribute('aria-label', select.getAttribute('aria-label') || '');
  let items = [];
  function build() {
    list.replaceChildren(); items = [];
    const add = (opt) => {
      const li = document.createElement('li'); li.setAttribute('role', 'option'); li.dataset.value = opt.value; li.textContent = opt.textContent; li.tabIndex = -1;
      if (opt.disabled) li.setAttribute('aria-disabled', 'true');
      li.setAttribute('aria-selected', String(opt.selected));
      li.addEventListener('click', () => { if (opt.disabled) return; select.value = opt.value; select.dispatchEvent(new Event('change', { bubbles: true })); close(); btn.focus(); });
      list.append(li); items.push(li);
    };
    for (const node of select.children) {
      if (node.tagName === 'OPTGROUP') { const h = document.createElement('li'); h.className = 'menuGroup'; h.textContent = node.label; list.append(h); for (const o of node.children) add(o); }
      else add(node);
    }
    sync();
  }
  function sync() {
    const o = select.selectedOptions[0];
    label.textContent = o ? o.textContent : '';
    btn.classList.toggle('placeholder', !!(o && o.disabled));
    for (const li of items) li.setAttribute('aria-selected', String(li.dataset.value === select.value && !(o && o.disabled && li.dataset.value === '')));
    wrap.hidden = select.hidden; btn.disabled = select.disabled;
  }
  function open() { if (btn.disabled) return; build(); list.hidden = false; btn.setAttribute('aria-expanded', 'true'); const sel = items.find(li => li.getAttribute('aria-selected') === 'true') || items[0]; sel && sel.focus(); document.addEventListener('pointerdown', onOutside, true); }
  function close() { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', onOutside, true); }
  function onOutside(e) { if (!wrap.contains(e.target)) close(); }
  btn.addEventListener('click', () => list.hidden ? open() : close());
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
  list.addEventListener('keydown', e => {
    const k = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (items[k + 1] || items[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (items[k - 1] || items[items.length - 1]).focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.activeElement.click(); }
    else if (e.key === 'Escape' || e.key === 'Tab') { close(); btn.focus(); }
  });
  select.addEventListener('change', sync);
  select.addEventListener('sync', sync);
  new MutationObserver(() => { build(); }).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'disabled', 'selected'] });
  build();
  return { sync, build };
}
export function enhanceAll(root = document) { root.querySelectorAll('select:not([data-enhanced])').forEach(enhanceSelect); }
/** Re-read values after programmatic changes (select.value = …). */
export function syncAll(root = document) { root.querySelectorAll('select[data-enhanced]').forEach(s => s.dispatchEvent(new Event('sync'))); }
