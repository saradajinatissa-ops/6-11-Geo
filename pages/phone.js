/* ෆෝන් තිර: රූපය තිරයේම රැඳේ, යට කොටස පමණක් අනුචලනය වේ. */
(function () {
  var L = 'html.lesson ', X = 'html.ex ';
  var css = document.createElement('style');
  css.textContent =
  '@media (max-width:931px){' +
    'html.lesson,html.lesson body,html.ex,html.ex body{height:100%;overflow:hidden;box-sizing:border-box}' +
    'html.lesson body,html.ex body{padding:3px!important;margin:0}' +
    L+'#scaler,'+L+'#box,'+X+'#scaler,'+X+'#box{width:100%!important;height:100%!important;transform:none!important}' +
    L+'#box,'+X+'#box{display:flex;flex-direction:column;border-radius:8px}' +
    L+'#top,'+X+'#top{flex:none;height:auto!important;min-height:46px;padding:3px 8px!important;gap:6px!important}' +
    L+'#top h1,'+X+'#top h1{font-size:16px!important;line-height:1.35}' +
    L+'#top p{font-size:12px!important;line-height:1.3}' +
    /* පාඩම් */
    L+'#main{flex:1;min-height:0;height:auto!important;display:flex;flex-direction:column}' +
    L+'#zoomWrap{flex:none;width:100%;overflow:hidden;background:var(--paper)}' +
    L+'#paper{display:block;margin:0 auto;width:min(100%,calc(54vh * 700 / 594))!important;height:auto!important}' +
    L+'#zoomWrap.big #paper{width:170%!important;margin:0;max-width:none}' +
    L+'#tray{flex:1;min-height:0;width:100%!important;overflow-y:auto!important;padding:8px 10px!important;-webkit-overflow-scrolling:touch}' +
    L+'#say{font-size:16.5px!important;line-height:1.65!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible;margin-bottom:8px}' +
    L+'#tray button{min-height:44px;font-size:15.5px}' +
    L+'#tray .hint{font-size:14px}' +
    '#zoomBar{flex:none;display:flex;gap:6px;justify-content:center;padding:5px;background:#eef1ee;border-block:1px solid #b8c3be}' +
    '#zoomBar button{min-height:36px;min-width:44px;padding:0 12px;border:0;border-radius:18px;background:#f3c935;color:#2a2205;font:600 15px system-ui,sans-serif;box-shadow:0 3px 0 #9a7508}' +
    '#zoomBar button[hidden]{display:none}' +
    /* අභ්‍යාස */
    X+'#wrap{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;height:100%;position:relative}' +
    X+'#main{flex:1;min-height:0;height:auto!important;display:flex;flex-direction:column}' +
    X+'#left{flex:none;width:100%!important;display:flex;flex-direction:column}' +
    X+'#fig{width:100%!important;height:36vh!important}' +
    X+'#given{position:static!important;padding:6px 12px!important;font-size:16px!important;line-height:1.55!important;max-height:16vh;overflow-y:auto}' +
    X+'#right{flex:1;min-height:0;overflow-y:auto;padding:10px 12px!important}' +
    X+'#right select,'+X+'#right input{font-size:17px!important;min-height:40px;max-width:100%}' +
    X+'#right button{min-height:44px;font-size:16px}' +
  '}' +
  '@media (max-width:931px){'+X+'#nav{position:sticky;bottom:-10px;background:var(--panel);padding:8px 0 10px;margin-bottom:-10px}}' +
  '@media (max-width:931px) and (orientation:landscape){' +
    L+'#top,'+X+'#top{min-height:38px}' + L+'#top p{display:none}' +
    L+'#main{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}' +
    L+'#zoomWrap{grid-column:1;grid-row:1;width:calc((100vh - 100px) * 700 / 594);max-width:62vw;max-height:none}' +
    L+'#paper{width:100%!important}' +
    L+'#zoomWrap.big #paper{width:170%!important}' +
    L+'#zoomBar{grid-column:1;grid-row:2}' +
    L+'#tray{grid-column:2;grid-row:1 / 3;min-height:0}' +
    X+'#main{flex-direction:row}' +
    X+'#left{width:50%!important}' +
    X+'#fig{height:auto!important;flex:1;min-height:0}' +
    X+'#given{max-height:35vh}' +
  '}' +
  '@media (min-width:932px){#zoomBar{display:none}}';
  function start() {
    document.head.appendChild(css);
    var paper = document.getElementById('paper'), de = document.documentElement;
    if (document.getElementById('fig')) { de.classList.add('ex'); return; }
    if (!paper) return;
    de.classList.add('lesson');
    var wrap = document.createElement('div'); wrap.id = 'zoomWrap';
    paper.parentNode.insertBefore(wrap, paper); wrap.appendChild(paper);
    var bar = document.createElement('div'); bar.id = 'zoomBar';
    wrap.parentNode.insertBefore(bar, wrap.nextSibling);
    function add(text, label, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.setAttribute('aria-label', label); b.addEventListener('click', fn); bar.appendChild(b); return b;
    }
    var arrows = [];
    var zoom = add('🔍 ලොකු කරන්න', 'ලොකු කරන්න', function () {
      var big = !wrap.classList.contains('big');
      wrap.style.height = big ? wrap.offsetHeight + 'px' : '';
      wrap.classList.toggle('big', big);
      zoom.textContent = big ? '↩ කුඩා' : '🔍 ලොකු කරන්න';
      arrows.forEach(function (a) { a.hidden = !big; });
      wrap.scrollLeft = big ? (wrap.scrollWidth - wrap.clientWidth) / 2 : 0;
      wrap.scrollTop = big ? (wrap.scrollHeight - wrap.clientHeight) / 2 : 0;
    });
    [['◀', 'වමට', -1, 0], ['▲', 'ඉහළට', 0, -1], ['▼', 'පහළට', 0, 1], ['▶', 'දකුණට', 1, 0]].forEach(function (d) {
      var a = add(d[0], d[1], function () { wrap.scrollLeft += d[2] * wrap.clientWidth * 0.3; wrap.scrollTop += d[3] * wrap.clientHeight * 0.3; });
      a.hidden = true; arrows.push(a);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
