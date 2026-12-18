/* Home v3.38: 홈·뉴스·포럼 공통 3줄 뉴스 전광판 (밝은 낮모드 톤)
   - Google 뉴스 국제(WORLD)·경제(BUSINESS)·기술(TECHNOLOGY) RSS를 번갈아 섞어 중복 제거
   - 한 화면에 헤드라인 3개를 3줄로 동시에 표시, 5초(기존 10초의 2배 속도)마다 다음 3건으로 전환
   - 좌우 버튼·하단 점 클릭 시 즉시 이동하며 자동 전환 타이머를 다시 시작 */
(function(){
  var view = document.getElementById('billboardView');
  if(!view) return;
  var sub = document.getElementById('billboardSub');
  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  var XML_LINK = /trends\.google\.com\/trending\/rss|[?&]rss(_url)?=|\.(xml|rss)(\?|#|$)|\.rss$/i;
  function openUrl(u, q){
    var s2 = String(u || '');
    if(!s2 || XML_LINK.test(s2)) return 'https://www.google.com/search?q=' + encodeURIComponent(String(q || ''));
    return s2;
  }
  var NEWS_URL = 'https://news.google.com/?hl=ko&gl=KR&ceid=KR:ko';
  var FEEDS = [
    {tag:'🌍 국제', url:'https://news.google.com/rss/headlines/section/topic/WORLD?hl=ko&gl=KR&ceid=KR:ko'},
    {tag:'💹 경제', url:'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=ko&gl=KR&ceid=KR:ko'},
    {tag:'🤖 기술', url:'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=ko&gl=KR&ceid=KR:ko'}
  ];
  /* 국내 정치·정쟁 키워드 차단 (국제 피드는 외국 정상·외국 의회 기사를 살리도록 국내 정치만 차단) */
  var DOMESTIC_POL = /국회|여야|민주당|국민의힘|조국혁신당|개혁신당|정의당|진보당|공천|대통령실|정쟁|특검|국정감사|국정조사|탄핵소추|헌법재판소|헌재|대법원장|총선|대선|지지율|당대표|원내대표|청문회|시의원|구청장|교육감|이재명|윤석열|한동훈|이준석|조국|권성동|장동혁|정청래|박찬대|김문수|안철수|오세훈|홍준표|유승민|이낙연|송언석|추경호|나경원|한준호|서영교|김영진|曺|李|尹/;
  var GENERAL_POL = /국회|여야|민주당|국민의힘|조국혁신당|개혁신당|정의당|진보당|공천|대통령실|정쟁|특검|국정감사|국정조사|탄핵|헌법재판소|헌재|대법원장|총선|대선|지지율|당대표|원내대표|장관|차관|청문회|의원|시의원|구청장|교육감|이재명|윤석열|한동훈|이준석|조국|권성동|장동혁|정청래|박찬대|김문수|안철수|오세훈|홍준표|유승민|이낙연|송언석|추경호|나경원|한준호|서영교|김영진|曺|李|尹/;
  function cleanTitle(t){ return String(t || '').replace(/\s+-\s+[^-]+$/, '').trim(); }
  function normKey(t){ return String(t).replace(/\[[^\]]*\]|\([^)]*\)|“|”|"|'|‘|’|·|…|\s+/g, '').slice(0, 22); }
  function fetchFeed(f, i){
    return fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(f.url) + '&count=20')
      .then(function(r){ return r.json(); })
      .then(function(j){
        if(!j || j.status !== 'ok' || !j.items) return [];
        var out = [];
        j.items.forEach(function(it){
          var t = cleanTitle(it.title);
          if(!t || t.length < 4) return;
          if((i === 0 ? DOMESTIC_POL : GENERAL_POL).test(t)) return;
          out.push({t: t, u: openUrl(it.link, t), tag: f.tag});
        });
        return out;
      })
      .catch(function(){ return []; });
  }

  var PER_PAGE = 3, ROTATE_MS = 5000;
  var items = [], pages = [], idx = 0, timer = null, dots = null;

  function buildPages(){
    pages = [];
    for(var i = 0; i < items.length; i += PER_PAGE) pages.push(items.slice(i, i + PER_PAGE));
  }
  function rowHtml(it){
    return '<a class="billboard-item" href="' + String(it.u).replace(/"/g, '&quot;') + '" target="_blank" rel="noopener noreferrer" title="' + esc(it.t) + '">'
      + '<span class="bb-tag">' + esc(it.tag || '📰 뉴스') + '</span>'
      + '<span class="bb-text">' + esc(it.t) + '</span></a>';
  }
  function paint(){
    if(!pages.length){
      view.innerHTML = '<span class="billboard-empty">주요 뉴스를 불러오는 중…</span>';
      return;
    }
    idx = ((idx % pages.length) + pages.length) % pages.length;
    var page = pages[idx] || [];
    view.innerHTML = '<div class="bb-news-list">' + page.map(rowHtml).join('') + '</div>'
      + '<button type="button" class="billboard-arrow" data-dir="-1" aria-label="이전 뉴스 3건">‹</button>'
      + '<button type="button" class="billboard-arrow" data-dir="1" aria-label="다음 뉴스 3건">›</button>';
    if(!dots){
      dots = document.createElement('div');
      dots.className = 'billboard-dots';
      dots.id = 'billboardDots';
      view.parentNode.insertBefore(dots, view.nextSibling);
    }
    dots.innerHTML = pages.map(function(_, i){
      return '<button type="button" class="billboard-dot' + (i === idx ? ' is-active' : '') + '" data-i="' + i + '" aria-label="' + (i + 1) + '번째 뉴스 묶음"></button>';
    }).join('');
  }
  function stopTimer(){ if(timer){ clearInterval(timer); timer = null; } }
  function startTimer(){ stopTimer(); timer = setInterval(function(){ idx++; paint(); }, ROTATE_MS); }
  function step(delta){ idx += delta; paint(); startTimer(); }
  function goTo(i){ idx = i; paint(); startTimer(); }

  view.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('button[data-dir]');
    if(a){ step(Number(a.getAttribute('data-dir')) || 0); }
  });
  document.addEventListener('click', function(e){
    var d = e.target.closest && e.target.closest('.billboard-dot');
    if(d && d.closest('.billboard') && d.closest('.billboard').querySelector('#billboardView')){
      goTo(Number(d.getAttribute('data-i')) || 0);
    }
  });
  view.addEventListener('mouseenter', stopTimer);
  view.addEventListener('mouseleave', function(){ if(pages.length) startTimer(); });
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) stopTimer();
    else if(pages.length) startTimer();
  });

  function start(){ buildPages(); paint(); startTimer(); }

  Promise.all(FEEDS.map(fetchFeed)).then(function(lists){
    var merged = [], seen = {}, maxLen = 0;
    lists.forEach(function(l){ if(l.length > maxLen) maxLen = l.length; });
    for(var k = 0; k < maxLen; k++){
      for(var fi = 0; fi < lists.length; fi++){
        var it = lists[fi][k];
        if(!it) continue;
        var key = normKey(it.t);
        if(!key || seen[key]) continue;
        seen[key] = 1;
        merged.push(it);
      }
    }
    /* 3줄 묶음이 항상 꽉 차도록 3의 배수로 자른다 */
    merged = merged.slice(0, Math.floor(Math.min(18, merged.length) / PER_PAGE) * PER_PAGE);
    if(merged.length < PER_PAGE) throw new Error('empty');
    items = merged;
    if(sub) sub.innerHTML = '주요 뉴스 · <a href="' + NEWS_URL + '" target="_blank" rel="noopener noreferrer">Google 뉴스</a>';
  }).catch(function(){
    items = [
      {t:'KBS 뉴스',u:'https://news.kbs.co.kr',tag:'📰 뉴스'},
      {t:'연합뉴스',u:'https://www.yna.co.kr',tag:'📰 뉴스'},
      {t:'한겨레',u:'https://www.hani.co.kr',tag:'📰 뉴스'},
      {t:'매일경제',u:'https://www.mk.co.kr',tag:'📰 뉴스'},
      {t:'조선일보',u:'https://www.chosun.com',tag:'📰 뉴스'},
      {t:'중앙일보',u:'https://www.joongang.co.kr',tag:'📰 뉴스'}
    ];
    if(sub) sub.textContent = '주요 뉴스';
  }).then(start);
})();
