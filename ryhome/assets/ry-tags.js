/* ============================================================================
   Home v3.44 — 링크 이름 태그 렌더러 (홈 공통)
   ----------------------------------------------------------------------------
   데이터 표기 규칙
   - 보라 태그(ry-tag-purple): 이름 뒤 " - 특징"
   - 초록 태그(ry-tag-green) : (네X) → 네X
   - 파랑 태그(ry-tag-blue)  : AI 에이전트 제공사 (네이버)·(메타)·(클로드)·(오픈AI)·(구글)·(카카오)
   - 연갈색 태그(ry-tag-brown) : PressReader P / 연핑크 태그(ry-tag-pink) : 모아진 M (뉴스·포럼의 각 행에서 별도 <a> 링크 태그로 붙임)
   사용법: window.RY_TAG_HTML(name) → HTML 문자열
           window.RY_TAG_PARTS(name) → {main, blue[], green[], feature, icons}
   ========================================================================== */
(function(){
  'use strict';
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var PROVIDER_RE = /\((네이버|메타|클로드|오픈AI|구글|카카오)\)/g;
  var ICON_RE = /(\s*(?:🥒|🍫|🆔|🙋‍♀️)+)\s*$/u;

  function parts(name){
    var s = String(name == null ? '' : name).trim();
    var icons = '';
    var im = s.match(ICON_RE);
    if(im){ icons = im[1].replace(/\s+/g, ' ').trim(); s = s.slice(0, im.index).trim(); }
    var blue = [], green = [];
    s = s.replace(PROVIDER_RE, function(m, p){ blue.push(p); return ' '; });
    s = s.replace(/\(네X\)/g, function(){ green.push('네X'); return ' '; });
    var feature = '';
    var fm = s.match(/^(.*?)\s+-\s+(.+)$/);
    if(fm){ s = fm[1]; feature = fm[2]; }
    var main = s.replace(/\s+/g, ' ').trim();
    return {main: main, blue: blue, green: green, feature: feature.trim(), icons: icons};
  }

  function tag(cls, text){ return '<span class="ry-tag ' + cls + '">' + esc(text) + '</span>'; }

  function featureTags(feature){
    return String(feature||'').split(/\s+·\s+/).filter(Boolean).map(function(x){
      var cls = /^(진보|중도|보수)$/.test(x) ? 'ry-tag-ideology' : 'ry-tag-purple';
      return tag(cls, x);
    }).join('');
  }
  function html(name){
    var t = parts(name);
    var out = esc(t.main);
    t.blue.forEach(function(x){ out += tag('ry-tag-blue', x); });
    t.green.forEach(function(x){ out += tag('ry-tag-green', x); });
    if(t.feature) out += featureTags(t.feature);
    if(t.icons) out += ' ' + esc(t.icons);
    return out;
  }

  window.RY_TAG_PARTS = parts;
  window.RY_TAG_HTML = html;
})();
