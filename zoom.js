// Click a picture to see it big. Click again, or press Esc, to close it.
(function () {
  var css = document.createElement('style');
  css.textContent = 'main img{cursor:zoom-in}main img:focus-visible{outline:3px solid #e0262b}' +
    '#zoom{position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.93);display:flex;align-items:center;justify-content:center;cursor:zoom-out}' +
    '#zoom img{display:block;border:1px solid #2c2424}' +
    '#zoom button{position:absolute;top:12px;right:16px;font:bold 26px sans-serif;color:#fff;background:#e0262b;border:0;width:44px;height:44px;cursor:pointer}';
  document.head.appendChild(css);
  var box = null, from = null;
  function fit() {
    if (!box) return; var i = box.querySelector('img'); if (!i.naturalWidth) return;
    // as big as the window allows, but not so big that it turns to mush
    var k = Math.min(innerWidth * .97 / i.naturalWidth, innerHeight * .96 / i.naturalHeight, 1.75);
    i.style.width = Math.round(i.naturalWidth * k) + 'px';
  }
  function close() { if (!box) return; box.remove(); box = null; document.body.style.overflow = ''; if (from) from.focus({ preventScroll: true }); }
  function open(img) {
    close(); from = img; box = document.createElement('div'); box.id = 'zoom'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', img.alt || 'Picture');
    var big = new Image(); big.alt = img.alt; big.onload = fit; big.src = img.src;
    var x = document.createElement('button'); x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Close');
    box.append(big, x); box.onclick = close; document.body.append(box); document.body.style.overflow = 'hidden'; x.focus(); fit();
  }
  document.querySelectorAll('main img').forEach(function (img) {
    if (img.closest('a')) return;
    img.tabIndex = 0; img.title = 'Click to make it bigger';
    img.onclick = function () { open(img); };
    img.onkeydown = function (e) { if (e.key === 'Enter') open(img); };
  });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  addEventListener('resize', fit);
})();
