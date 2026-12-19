/* Home v3.38: 상단 타이틀부 실시간 정보 (한 줄 통합) + 전광판 아래 독립 경제지표 박스 —
   1) 상단 한 줄(헤더): 오늘 날짜(양력·음력·공휴일·절기) | 접속지역(위치 권한/GPS·IP·기본 부산 기장군) | 날씨·기온(🌡️)·풍속·미세먼지
   2) 전광판 아래 별도 박스(#ryLiveFinanceBox > #ryLiveFinance): 맨 앞 VIX(변동성지수, 소수 2자리) + 주요 지수(S&P 500·나스닥·코스피·코스닥, 정수 + 상승 빨강·하락 파랑),
      환율(🇺🇸·🇯🇵·🇨🇳·🇪🇺 국기 + 정수 + 원 + 등락률·색상), 금 1돈(3.75g) 원화 환산(정수), 필라델피아 반도체지수(SOX), WTI 원유
      — v3.33: 각 칩을 네이버 금융 해당 상세 페이지 링크(새 탭)로 렌더링
      — v3.34: 금 이모지 🪙→🟨, 금 옆에 반도체(SOX) 지표 추가, 날짜 클릭→month2k.com, 날씨 클릭→weather.naver.com,
              화면 좌우 스와이프로 허브→뉴스→포럼→허브 순환
      — v3.35: 일출·일몰 표시 제거, 환율 4종 전일 대비 등락률 + 값 색상, 금 🟨→'금 1돈', 반도체 옆 WTI 원유 칩 추가,
              좌우 스와이프를 손가락 따라가기 → 슬라이드 아웃 → 다음 페이지 슬라이드 인(부드러운 전환)으로 개선
      — v3.36: 상단 날짜·위치·날씨를 한 줄(📅 … | 📍 … | ⛅ …)로 통합, 경제지표 11개 칩은 상단 헤더에서 빼
              전광판 카드 바로 아래 독립 박스(.ry-finance-box / #ryLiveFinanceBox)로 분리(표시 형식·등락 색상·링크·호버 유지)
      — v3.38: 경제지표 줄 맨 앞에 VIX 추가(TradingView TVC:VIX 실시간, 값·등락률 상승 빨강·하락 파랑,
              클릭 시 네이버 증권 VIX 변동성지수 상세 stock.naver.com/worldstock/index/.VIX/price 새 탭)
      — v3.48: 경제지표 간단히/펼치기 토글(기본 간단히=코스피까지, 펼치기=나머지+미 국채),
              WTI 뒤에 미국 10년물(미 10년물)·2년물(미 2년물) 국채 금리 추가
              (TradingView TVC:US10Y·TVC:US02Y, 금리 % + 전일 대비 %p 등락, 클릭 시 네이버 증권 채권 상세)
      — v3.49: 경제지표 간단히/펼치기 선택 상태를 단말기 localStorage(ry_finance_expanded='1'/'0')에 유지,
              페이지 로드 시 저장값 복원(최초 미설정 단말기는 기본 간단히=코스피까지)
      — v3.50: 간단히 보기를 화면 너비에 맞춰 항상 2줄이 꽉 차게 자동 계산 — 14개 칩을 모두 배치한 상태에서
              줄 위치(offsetTop)를 측정해 1~2번째 줄 칩만 표시하고 3번째 줄부터 숨김(390px 4개, 430px 5개, 와이드 2줄 가득),
              resize·orientationchange·폰트 로드·시세 갱신 시 재계산, 펼치기는 기존처럼 14개 전체
      — v3.54: '📈 경제지표' 제목줄 삭제, 토글 버튼을 마지막 지표 오른쪽 인라인 끝자리로 이동 — 작은 글씨
              '간단히 ▼'(펼침 시 '접기 ▲'), renderFinance 재렌더 때도 버튼이 맨 끝에 유지되도록 재부착
      — v3.55: 토글 버튼을 경제지표 박스 바깥 우측 아래(.ry-finance-foot)로 이동 — 접힘 '펼치기 ▼' · 펼침 '접기 ▲'
              (박스 바깥이라 renderFinance 재렌더에도 버튼이 지워지지 않아 재부착 불필요) */
(function(){
  /* v3.37: 3개 페이지 공통 좌우 스와이프 내비게이션 (범위 고정 + 교차 문서 슬라이드) */
  initSwipeNav();

  var dateEl = document.getElementById('ryLiveDate');
  var locEl = document.getElementById('ryLiveRegion');
  var envEl = document.getElementById('ryLiveEnv');
  var finEl = document.getElementById('ryLiveFinance');
  if(!dateEl && !envEl && !finEl) return;

  var WEEK = ['일','월','화','수','목','금','토'];
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* 한국 공휴일 (2026~2027, 대체공휴일·선거일 포함 / 2026년 개정 관공서 공휴일 규정) */
  var HOLIDAYS = {
    '2026-01-01':'신정',
    '2026-02-16':'설날 연휴', '2026-02-17':'설날', '2026-02-18':'설날 연휴',
    '2026-03-01':'삼일절', '2026-03-02':'삼일절 대체공휴일',
    '2026-05-01':'노동절', '2026-05-05':'어린이날',
    '2026-05-24':'부처님오신날', '2026-05-25':'부처님오신날 대체공휴일',
    '2026-06-03':'전국동시지방선거일', '2026-06-06':'현충일', '2026-07-17':'제헌절',
    '2026-08-15':'광복절', '2026-08-17':'광복절 대체공휴일',
    '2026-09-24':'추석 연휴', '2026-09-25':'추석', '2026-09-26':'추석 연휴',
    '2026-10-03':'개천절', '2026-10-05':'개천절 대체공휴일', '2026-10-09':'한글날',
    '2026-12-25':'성탄절',
    '2027-01-01':'신정',
    '2027-02-06':'설날 연휴', '2027-02-07':'설날', '2027-02-08':'설날 연휴', '2027-02-09':'설날 대체공휴일',
    '2027-03-01':'삼일절',
    '2027-05-01':'노동절', '2027-05-03':'노동절 대체공휴일', '2027-05-05':'어린이날', '2027-05-13':'부처님오신날',
    '2027-06-06':'현충일', '2027-07-17':'제헌절', '2027-07-19':'제헌절 대체공휴일',
    '2027-08-15':'광복절', '2027-08-16':'광복절 대체공휴일',
    '2027-09-14':'추석 연휴', '2027-09-15':'추석', '2027-09-16':'추석 연휴',
    '2027-10-03':'개천절', '2027-10-04':'개천절 대체공휴일', '2027-10-09':'한글날', '2027-10-11':'한글날 대체공휴일',
    '2027-12-25':'성탄절', '2027-12-27':'성탄절 대체공휴일'
  };

  /* 24절기 (한국천문연구원 월력요항, 2026~2027) */
  var TERMS = {
    '2026-01-05':'소한', '2026-01-20':'대한', '2026-02-04':'입춘', '2026-02-19':'우수',
    '2026-03-05':'경칩', '2026-03-20':'춘분', '2026-04-05':'청명', '2026-04-20':'곡우',
    '2026-05-05':'입하', '2026-05-21':'소만', '2026-06-06':'망종', '2026-06-21':'하지',
    '2026-07-07':'소서', '2026-07-23':'대서', '2026-08-07':'입추', '2026-08-23':'처서',
    '2026-09-07':'백로', '2026-09-23':'추분', '2026-10-08':'한로', '2026-10-23':'상강',
    '2026-11-07':'입동', '2026-11-22':'소설', '2026-12-07':'대설', '2026-12-22':'동지',
    '2027-01-05':'소한', '2027-01-20':'대한', '2027-02-04':'입춘', '2027-02-19':'우수',
    '2027-03-06':'경칩', '2027-03-21':'춘분', '2027-04-05':'청명', '2027-04-20':'곡우',
    '2027-05-06':'입하', '2027-05-21':'소만', '2027-06-06':'망종', '2027-06-21':'하지',
    '2027-07-07':'소서', '2027-07-23':'대서', '2027-08-08':'입추', '2027-08-23':'처서',
    '2027-09-08':'백로', '2027-09-23':'추분', '2027-10-08':'한로', '2027-10-24':'상강',
    '2027-11-08':'입동', '2027-11-22':'소설', '2027-12-07':'대설', '2027-12-22':'동지'
  };

  /* 양력 → 음력 (브라우저 Intl 중국력 달력) */
  function lunarText(d){
    try{
      if(typeof Intl === 'undefined' || !Intl.DateTimeFormat) return '';
      var parts = new Intl.DateTimeFormat('ko-KR-u-ca-chinese', {month:'numeric', day:'numeric'}).formatToParts(d);
      var m = '', day = '';
      for(var i = 0; i < parts.length; i++){
        if(parts[i].type === 'month') m = parts[i].value;
        if(parts[i].type === 'day') day = parts[i].value;
      }
      m = String(parseInt(m, 10)); day = String(parseInt(day, 10));
      if(m && m !== 'NaN' && day && day !== 'NaN') return '음력 ' + m + '.' + day;
    }catch(e){}
    return '';
  }

  /* 1) 오늘 날짜: 양력(요일) · 음력 · 공휴일/절기 — v3.34: 클릭하면 month2k.com(만년달력) 새 탭 */
  var DATE_LINK = 'https://www.month2k.com/';
  function renderDate(){
    if(!dateEl) return;
    var d = new Date();
    var y = d.getFullYear(), mo = d.getMonth() + 1, da = d.getDate();
    var key = y + '-' + pad(mo) + '-' + pad(da);
    var line = mo + '.' + da + '(' + WEEK[d.getDay()] + ')';
    var lunar = lunarText(d);
    if(lunar) line += ' · ' + lunar;
    var special = [];
    if(HOLIDAYS[key]) special.push(HOLIDAYS[key]);
    if(TERMS[key]) special.push(TERMS[key]);
    if(special.length) line += ' · ' + special.join('·');
    dateEl.innerHTML = '<a class="ry-live-link" href="' + DATE_LINK + '" target="_blank" rel="noopener noreferrer" title="눌러서 month2k 만년달력 열기">📅 ' + esc(line) + '</a>';
  }
  renderDate();
  /* 날짜가 바뀌면 갱신 */
  var lastDateKey = new Date().toDateString();
  setInterval(function(){
    var nowKey = new Date().toDateString();
    if(nowKey !== lastDateKey){ lastDateKey = nowKey; renderDate(); }
  }, 60000);

  function fetchJson(url, ms, init){
    return new Promise(function(resolve, reject){
      var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var done = false;
      var timer = setTimeout(function(){
        if(done) return; done = true;
        if(ctl) try{ ctl.abort(); }catch(e){}
        reject(new Error('timeout'));
      }, ms || 6000);
      var opts = {};
      if(init){
        for(var k in init){ if(Object.prototype.hasOwnProperty.call(init, k)) opts[k] = init[k]; }
      }
      if(ctl) opts.signal = ctl.signal;
      fetch(url, opts).then(function(r){
        if(!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function(j){
        if(done) return; done = true; clearTimeout(timer); resolve(j);
      }).catch(function(e){
        if(done) return; done = true; clearTimeout(timer); reject(e);
      });
    });
  }

  /* =========================================================
     1번째 줄: 접속지역 · 날씨 · 기온 · 풍속 · 미세먼지  (v3.35: 일출·일몰 제외)
     ========================================================= */
  if(envEl){
    var DEFAULT_LOC = {name:'기장군', lat:35.2556, lon:129.2172};
    var GEO_CACHE_KEY = 'ry-live-geo-v1';

    var KR_REGION = {
      'Seoul':'서울', 'Busan':'부산', 'Incheon':'인천', 'Daegu':'대구', 'Daejeon':'대전', 'Gwangju':'광주',
      'Ulsan':'울산', 'Sejong':'세종', 'Gyeonggi-do':'경기도', 'Gangwon-do':'강원', 'Gangwon':'강원',
      'Chungcheongbuk-do':'충북', 'Chungcheongnam-do':'충남', 'Jeollabuk-do':'전북', 'Jeollanam-do':'전남',
      'Gyeongsangbuk-do':'경북', 'Gyeongsangnam-do':'경남', 'Jeju-do':'제주', 'Jeju':'제주'
    };
    var KR_CITY = {
      'Seoul':'서울', 'Busan':'부산', 'Incheon':'인천', 'Daegu':'대구', 'Daejeon':'대전', 'Gwangju':'광주',
      'Ulsan':'울산', 'Sejong':'세종', 'Suwon-si':'수원시', 'Goyang-si':'고양시', 'Yongin-si':'용인시',
      'Seongnam-si':'성남시', 'Bucheon-si':'부천시', 'Ansan-si':'안산시', 'Anyang-si':'안양시',
      'Changwon-si':'창원시', 'Gimhae-si':'김해시', 'Yangsan-si':'양산시', 'Ulsan-si':'울산',
      'Gijang-gun':'기장군', 'Gijang':'기장군', 'Haeundae-gu':'해운대구', 'Suyeong-gu':'수영구',
      'Nam-gu':'남구', 'Dongnae-gu':'동래구', 'Busanjin-gu':'부산진구', 'Sasang-gu':'사상구',
      'Yeongdo-gu':'영도구', 'Buk-gu':'북구', 'Geumjeong-gu':'금정구', 'Gangseo-gu':'강서구'
    };
    function gname(city, region){
      var r = KR_REGION[region] || region || '';
      var c = KR_CITY[city] || city || '';
      if(c && r && c !== r) return r + ' ' + c;
      return c || r || '';
    }
    function formatRegion(j){
      if(!j) return '';
      if((j.country_code || '').toUpperCase() === 'KR'){
        return gname(j.city || '', j.region || '') || '대한민국';
      }
      var city = j.city || '', region = j.region || '', country = j.country || '';
      if(city && country) return city + ', ' + country;
      return city || region || country || '';
    }

    /* BigDataCloud 역지오코딩(한국어) → 시군구(행정레벨 6) 이름 */
    function reverseKrName(lat, lon){
      var url = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + encodeURIComponent(lat) +
        '&longitude=' + encodeURIComponent(lon) + '&localityLanguage=ko';
      return fetchJson(url, 5000).then(function(j){
        if(!j || (j.countryCode || '').toUpperCase() !== 'KR') return '';
        var admin = (j.localityInfo && j.localityInfo.administrative) || [];
        var lv6 = '';
        for(var i = 0; i < admin.length; i++){
          if(admin[i] && admin[i].adminLevel === 6 && admin[i].name){ lv6 = admin[i].name; break; }
        }
        if(lv6) return lv6;
        if(j.locality) return j.locality;
        if(j.city) return String(j.city).replace(/(특별시|광역시|특별자치시|특별자치도)$/, '');
        return '';
      }).catch(function(){ return ''; });
    }

    var WMO = {
      0:['☀️','맑음'], 1:['🌤️','대체로 맑음'], 2:['⛅','구름 조금'], 3:['☁️','흐림'],
      45:['🌫️','안개'], 48:['🌫️','짙은 안개'],
      51:['🌦️','약한 이슬비'], 53:['🌦️','이슬비'], 55:['🌧️','짙은 이슬비'],
      56:['🌧️','어는 이슬비'], 57:['🌧️','어는 이슬비'],
      61:['🌦️','약한 비'], 63:['🌧️','비'], 65:['🌧️','강한 비'], 66:['🌧️','어는 비'], 67:['🌧️','어는 비'],
      71:['🌨️','약한 눈'], 73:['🌨️','눈'], 75:['❄️','강한 눈'], 77:['🌨️','눈발'],
      80:['🌦️','약한 소나기'], 81:['🌧️','소나기'], 82:['⛈️','강한 소나기'],
      85:['🌨️','눈 소나기'], 86:['❄️','강한 눈 소나기'],
      95:['⛈️','천둥번개'], 96:['⛈️','우박 동반 뇌우'], 99:['⛈️','강한 우박 뇌우']
    };

    /* 한국 환경부 미세먼지 등급 기준 (PM10·PM2.5 중 나쁜 쪽) */
    function dustGrade(pm10, pm25){
      function g10(v){ if(v == null || !isFinite(v)) return -1; if(v <= 30) return 0; if(v <= 80) return 1; if(v <= 150) return 2; return 3; }
      function g25(v){ if(v == null || !isFinite(v)) return -1; if(v <= 15) return 0; if(v <= 35) return 1; if(v <= 75) return 2; return 3; }
      var g = Math.max(g10(pm10), g25(pm25));
      return ['좋음','보통','나쁨','매우나쁨'][g] || '';
    }

    var state = {region:'', weather:'', temp:'', wind:'', dust:'', failed:false, pm10:null, pm25:null, loc:null};
    var envSeq = 0;

    function paintLoc(){
      if(locEl) locEl.innerHTML = '📍 ' + esc(state.region || '위치 확인 중…');
    }

    function paintEnv(){
      paintLoc();
      var wp = [];
      if(state.weather) wp.push(esc(state.weather));
      if(state.temp) wp.push(esc(state.temp));
      if(state.wind) wp.push(esc(state.wind));
      if(state.dust) wp.push(esc(state.dust));
      /* v3.34: 날씨 부분 클릭 → 네이버 날씨(새 탭) */
      var wtext = wp.length ? wp.join(' · ') : (state.failed ? '날씨 정보 없음' : '⛅ 날씨 확인 중…');
      envEl.innerHTML = '<a class="ry-live-link ry-live-weather" href="https://weather.naver.com/" target="_blank" rel="noopener noreferrer" title="눌러서 네이버 날씨 열기">' + wtext + '</a>';

      var tips = [];
      if(state.pm10 != null) tips.push('PM10 ' + Math.round(state.pm10) + '㎍/㎥');
      if(state.pm25 != null) tips.push('PM2.5 ' + Math.round(state.pm25) + '㎍/㎥');
      if(tips.length) envEl.title = '미세먼지 ' + tips.join(' · ');
      else envEl.removeAttribute('title');
    }
    paintEnv();

    function loadWeather(loc){
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + encodeURIComponent(loc.lat.toFixed(4)) +
        '&longitude=' + encodeURIComponent(loc.lon.toFixed(4)) +
        '&current=temperature_2m,weather_code,wind_speed_10m&wind_speed_unit=ms' +
        '&timezone=auto';
      return fetchJson(url, 7000);
    }

    function loadAir(loc){
      var url = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + encodeURIComponent(loc.lat.toFixed(4)) +
        '&longitude=' + encodeURIComponent(loc.lon.toFixed(4)) +
        '&current=pm10,pm2_5&timezone=auto';
      return fetchJson(url, 7000);
    }

    function updateEnvData(loc){
      var seq = ++envSeq;
      state.failed = false;

      loadWeather(loc).then(function(w){
        if(seq !== envSeq) return;
        try{
          if(w && w.current){
            if(w.current.temperature_2m != null){
              var code = Number(w.current.weather_code);
              var wm = WMO[code] || ['🌡️','날씨'];
              var t = (Math.round(Number(w.current.temperature_2m) * 10) / 10).toFixed(1);
              state.weather = wm[0] + ' ' + wm[1];
              state.temp = '🌡️ ' + t + '℃';
            }
            if(w.current.wind_speed_10m != null && isFinite(Number(w.current.wind_speed_10m))){
              state.wind = '💨 ' + (Math.round(Number(w.current.wind_speed_10m) * 10) / 10).toFixed(1) + 'm/s';
            }
          }
        }catch(e){}
        if(!state.weather) state.failed = true;
        paintEnv();
      }).catch(function(){
        if(seq !== envSeq) return;
        state.failed = true;
        state.weather = ''; state.temp = ''; state.wind = '';
        paintEnv();
      });

      loadAir(loc).then(function(a){
        if(seq !== envSeq) return;
        try{
          var c = (a && a.current) || {};
          var pm10 = (c.pm10 != null) ? Number(c.pm10) : null;
          var pm25 = (c.pm2_5 != null) ? Number(c.pm2_5) : null;
          state.pm10 = pm10; state.pm25 = pm25;
          var grade = dustGrade(pm10, pm25);
          state.dust = grade ? ('😷 미세먼지 ' + grade) : '';
        }catch(e){ state.dust = ''; }
        paintEnv();
      }).catch(function(){
        if(seq !== envSeq) return;
        state.dust = ''; state.pm10 = null; state.pm25 = null;
        paintEnv();
      });
    }

    function readGeoCache(){
      try{
        var raw = localStorage.getItem(GEO_CACHE_KEY);
        if(!raw) return null;
        var g = JSON.parse(raw);
        if(!g || typeof g.lat !== 'number' || typeof g.lon !== 'number') return null;
        if(!isFinite(g.lat) || !isFinite(g.lon)) return null;
        if(g.ts && (Date.now() - g.ts) > 12 * 3600 * 1000) return null;
        return {name: g.name || '현재 위치', lat: g.lat, lon: g.lon};
      }catch(e){ return null; }
    }
    function saveGeoCache(loc){
      try{ localStorage.setItem(GEO_CACHE_KEY, JSON.stringify({lat:loc.lat, lon:loc.lon, name:loc.name, ts:Date.now()})); }catch(e){}
    }
    function geoPermission(){
      return new Promise(function(resolve){
        try{
          if(!navigator.permissions || !navigator.permissions.query){ resolve('unknown'); return; }
          navigator.permissions.query({name:'geolocation'}).then(function(p){ resolve(p.state); }).catch(function(){ resolve('unknown'); });
        }catch(e){ resolve('unknown'); }
      });
    }
    function getGeoPosition(ms){
      return new Promise(function(resolve, reject){
        if(!navigator.geolocation){ reject(new Error('no geolocation')); return; }
        navigator.geolocation.getCurrentPosition(function(pos){
          resolve({lat: pos.coords.latitude, lon: pos.coords.longitude});
        }, function(err){ reject(err || new Error('geo error')); }, {enableHighAccuracy:false, timeout: ms || 8000, maximumAge: 600000});
      });
    }
    /* IP 기반 위치: 해외 접속은 해당 지역을 쓰고, 국내(KR) IP는 통신사 라우팅으로 서울 등에
       잘못 잡히는 일이 있어 공시 기본값인 부산 기장군(35.2556, 129.2172)으로 둔다.
       실제 현재 위치는 GPS 권한(이미 허용된 경우 자동, 📍 클릭 시 권한 요청)으로 갱신한다. */
    function locFromIp(j){
      if(!j || j.latitude == null || j.longitude == null) return null;
      var lat = Number(j.latitude), lon = Number(j.longitude);
      if(!isFinite(lat) || !isFinite(lon)) return null;
      if((j.country_code || '').toUpperCase() === 'KR'){
        return {name: DEFAULT_LOC.name, lat: DEFAULT_LOC.lat, lon: DEFAULT_LOC.lon, ipKr: true};
      }
      return {name: formatRegion(j) || DEFAULT_LOC.name, lat: lat, lon: lon};
    }
    function loadIpLoc(){
      return fetchJson('https://ipwho.is/', 5000).then(function(j){
        if(j && j.success !== false){
          var loc = locFromIp(j);
          if(loc) return loc;
        }
        throw new Error('ipwho');
      }).catch(function(){
        return fetchJson('https://get.geojs.io/v1/ip/geo.json', 5000).then(function(j){
          var loc = locFromIp(j);
          if(loc) return loc;
          throw new Error('geojs');
        });
      }).catch(function(){ return null; });
    }

    function setLocation(loc){
      state.loc = loc;
      state.region = loc.name;
      paintEnv();
      updateEnvData(loc);
    }

    var geoBusy = false;
    function askGeo(){
      if(geoBusy) return;
      geoBusy = true;
      getGeoPosition(9000).then(function(p){
        return reverseKrName(p.lat, p.lon).then(function(n){
          var loc = {name: n || '현재 위치', lat: p.lat, lon: p.lon};
          var changed = !state.loc || Math.abs(state.loc.lat - loc.lat) > 0.01 || Math.abs(state.loc.lon - loc.lon) > 0.01 || state.loc.name !== loc.name;
          saveGeoCache(loc);
          state.loc = loc; state.region = loc.name; paintEnv();
          if(changed) updateEnvData(loc);
        });
      }).catch(function(){
        /* 권한 거부·실패 시 현재 IP/기본 위치를 유지 */
      }).then(function(){ geoBusy = false; });
    }

    if(locEl){
      locEl.addEventListener('click', function(){ askGeo(); });
      locEl.addEventListener('keydown', function(e){
        if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); askGeo(); }
      });
    }

    var cachedGeo = readGeoCache();
    var ipLocPromise = loadIpLoc();

    geoPermission().then(function(perm){
      if(perm === 'granted'){
        if(cachedGeo){
          setLocation(cachedGeo);
          askGeo();
        }else{
          getGeoPosition(8000).then(function(p){
            return reverseKrName(p.lat, p.lon).then(function(n){
              var loc = {name: n || '현재 위치', lat: p.lat, lon: p.lon};
              saveGeoCache(loc);
              setLocation(loc);
            });
          }).catch(function(){
            return ipLocPromise.then(function(ip){ setLocation(ip || DEFAULT_LOC); });
          });
        }
      }else{
        /* prompt 상태에서는 페이지 열자마자 권한 팝업을 띄우지 않는다. 위치(📍)를 누르면 GPS 권한을 요청. */
        if(cachedGeo) setLocation(cachedGeo);
        else ipLocPromise.then(function(ip){ setLocation(ip || DEFAULT_LOC); });
      }
    });

    /* 날씨·미세먼지 10분마다 갱신 */
    setInterval(function(){ if(state.loc) updateEnvData(state.loc); }, 10 * 60 * 1000);
  }

  /* =========================================================
     v3.36: 전광판 아래 독립 박스 — 주요 지수 · 환율 · 금값 (11개 칩)
     ========================================================= */
  if(finEl){
    var FIN = {};
    /* v3.33: 각 칩 클릭 시 네이버 금융 해당 상세 페이지(새 탭)로 이동 */
    var NAVER_FIN = 'https://finance.naver.com';
    var FIN_ROWS = [
      /* v3.38: 맨 앞에 VIX 실시간 변동성지수 — TradingView TVC:VIX, 클릭 시 네이버 증권 VIX 상세 */
      {key:'vix', name:'VIX', digits:2, chg:true, valChg:true, title:'CBOE 변동성지수(VIX)', url:'https://stock.naver.com/worldstock/index/.VIX/price'},
      {key:'spx', name:'S&P 500', digits:0, chg:true, valChg:true, title:'미국 S&P 500 지수', url:NAVER_FIN + '/world/sise.naver?symbol=SPI@SPX'},
      {key:'ixic', name:'나스닥', digits:0, chg:true, valChg:true, title:'미국 나스닥 종합지수', url:NAVER_FIN + '/world/sise.naver?symbol=NAS@IXIC'},
      {key:'kospi', name:'코스피', digits:0, chg:true, valChg:true, title:'한국 코스피 지수', url:NAVER_FIN + '/sise/sise_index.naver?code=KOSPI'},
      /* v3.48: 여기(코스피)까지가 기본 '간단히' 표시 — 아래 extra 항목은 '펼치기' 시 표시 */
      {key:'kosdaq', name:'코스닥', digits:0, chg:true, valChg:true, extra:true, title:'한국 코스닥 지수', url:NAVER_FIN + '/sise/sise_index.naver?code=KOSDAQ'},
      {key:'usd', name:'🇺🇸', digits:0, suffix:'원', chg:true, valChg:true, extra:true, title:'달러(USD) 원화 환율 — 1달러당 원화', url:NAVER_FIN + '/marketindex/exchangeDetail.naver?marketindexCd=FX_USDKRW'},
      {key:'jpy100', name:'🇯🇵', digits:0, suffix:'원', chg:true, valChg:true, extra:true, title:'엔(JPY) 원화 환율 — 100엔당 원화', url:NAVER_FIN + '/marketindex/exchangeDetail.naver?marketindexCd=FX_JPYKRW'},
      {key:'cny', name:'🇨🇳', digits:0, suffix:'원', chg:true, valChg:true, extra:true, title:'위안(CNY) 원화 환율 — 1위안당 원화', url:NAVER_FIN + '/marketindex/exchangeDetail.naver?marketindexCd=FX_CNYKRW'},
      {key:'eur', name:'🇪🇺', digits:0, suffix:'원', chg:true, valChg:true, extra:true, title:'유로(EUR) 원화 환율 — 1유로당 원화', url:NAVER_FIN + '/marketindex/exchangeDetail.naver?marketindexCd=FX_EURKRW'},
      /* v3.35: 금 이모지 제거 → '금 1돈', 값·등락률 색상 동기화 */
      {key:'gold', name:'금 1돈', digits:0, suffix:'원', chg:true, valChg:true, extra:true, title:'국제 금 시세 기반 1돈(3.75g) 원화 환산', url:NAVER_FIN + '/marketindex/goldDetail.naver'},
      /* v3.34: 금 옆에 반도체 지표 — 미국 필라델피아 반도체지수(SOX) */
      {key:'sox', name:'반도체', digits:0, chg:true, valChg:true, extra:true, title:'미국 필라델피아 반도체지수(SOX)', url:NAVER_FIN + '/world/sise.naver?symbol=NAS@SOX'},
      /* v3.35: 반도체 옆에 WTI 원유 — TradingView TVC:USOIL, 클릭 시 네이버 금융 WTI 원유 상세 */
      {key:'wti', name:'WTI', digits:1, prefix:'$', chg:true, valChg:true, extra:true, title:'WTI 원유(서부 텍사스 중질유) 선물 가격', url:NAVER_FIN + '/marketindex/worldOilDetail.naver?marketindexCd=OIL_CL'},
      /* v3.48: WTI 뒤에 미국 국채 금리 2종 — TradingView TVC:US10Y·TVC:US02Y (값 %, 등락 %p) */
      {key:'us10y', name:'미 10년물', digits:3, suffix:'%', chg:true, chgMode:'pp', chgDigits:3, valChg:true, extra:true, title:'미국 10년물 국채 금리', url:'https://m.stock.naver.com/marketindex/bond/US10YT=RR'},
      {key:'us02y', name:'미 2년물', digits:3, suffix:'%', chg:true, chgMode:'pp', chgDigits:3, valChg:true, extra:true, title:'미국 2년물 국채 금리', url:'https://m.stock.naver.com/marketindex/bond/US2YT=RR'}
    ];

    /* v3.48: 경제지표 간단히/펼치기 토글 — 기본은 간단히(코스피까지), 펼치기 시 나머지 지표 + 미 국채 표시 */
    var finBoxEl = (finEl.closest ? finEl.closest('.ry-finance-box') : null) || document.getElementById('ryLiveFinanceBox');
    var finToggleEl = document.getElementById('ryFinanceToggle');
    /* v3.49: 선택 상태를 해당 단말기(localStorage)에 저장·복원 — 최초 미설정 단말기는 기본 간단히 */
    var FIN_EXPANDED_KEY = 'ry_finance_expanded';
    function readFinExpanded(){
      try{ return localStorage.getItem(FIN_EXPANDED_KEY) === '1'; }catch(e){ return false; }
    }
    function saveFinExpanded(expanded){
      try{ localStorage.setItem(FIN_EXPANDED_KEY, expanded ? '1' : '0'); }catch(e){}
    }
    function setFinExpanded(expanded){
      if(finBoxEl) finBoxEl.classList.toggle('is-expanded', !!expanded);
      if(finToggleEl){
        finToggleEl.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        /* v3.55: 접힘 = '펼치기 ▼', 펼친 상태 = '접기 ▲' (경제지표 박스 바깥 우측 아래 작은 글씨 토글) */
        finToggleEl.textContent = expanded ? '접기 ▲' : '펼치기 ▼';
        finToggleEl.title = expanded ? '경제지표 접기' : '전체 지표와 미국 국채까지 펼치기';
      }
      applySimpleFit(); /* v3.50: 간단히로 돌리면 2줄 자동 맞춤 재계산 */
    }

    /* v3.50: 간단히(2줄) 자동 맞춤 — 14개 칩을 모두 배치한 상태에서 실제 줄 위치(offsetTop)를 측정해
       1~2번째 줄에 들어가는 칩은 모두 표시, 3번째 줄로 넘어가는 칩부터 .fin-fit-hidden 으로 숨김.
       펼치기(is-expanded) 상태에서는 전체 14개를 그대로 표시하고, 화면 크기·폰트·시세 갱신 시 다시 계산한다. */
    var finFitTimer = null;
    function applySimpleFit(){
      if(!finEl || !finBoxEl) return;
      var chips = finEl.querySelectorAll('.fin-chip');
      var i;
      for(i = 0; i < chips.length; i++) chips[i].classList.remove('fin-fit-hidden');
      if(!chips.length) return;
      if(finBoxEl.classList.contains('is-expanded')) return; /* 펼치기: 14개 전체 표시 */
      finBoxEl.classList.add('is-measuring'); /* 측정 중에만 14개 전부 배치 */
      var tops = [], topOf = [];
      for(i = 0; i < chips.length; i++){
        var t = Math.round(chips[i].offsetTop);
        topOf.push(t);
        var seen = false;
        for(var j = 0; j < tops.length; j++){
          if(Math.abs(tops[j] - t) <= 4){ seen = true; break; }
        }
        if(!seen) tops.push(t);
      }
      finBoxEl.classList.remove('is-measuring');
      if(tops.length <= 2) return; /* 2줄 안에 14개가 다 들어감 */
      tops.sort(function(a, b){ return a - b; });
      var cut = tops[2]; /* 3번째 줄의 시작 위치 */
      for(i = 0; i < chips.length; i++){
        if(topOf[i] >= cut - 4) chips[i].classList.add('fin-fit-hidden');
      }
    }
    function scheduleSimpleFit(){
      if(finFitTimer) clearTimeout(finFitTimer);
      finFitTimer = setTimeout(function(){ finFitTimer = null; applySimpleFit(); }, 80);
    }
    window.addEventListener('resize', scheduleSimpleFit);
    window.addEventListener('orientationchange', scheduleSimpleFit);
    if(document.fonts && document.fonts.ready && document.fonts.ready.then){
      document.fonts.ready.then(function(){ applySimpleFit(); }).catch(function(){});
    }
    if(finToggleEl) finToggleEl.addEventListener('click', function(){
      var next = !(finBoxEl && finBoxEl.classList.contains('is-expanded'));
      setFinExpanded(next);
      saveFinExpanded(next);
    });
    setFinExpanded(readFinExpanded());

    /* 금 1돈 환산: (국제시세 USD/트로이온스 ÷ 31.1034768g) × 3.75g × USD/KRW */
    var TROY_OZ_GRAM = 31.1034768, DON_GRAM = 3.75;
    var goldUsd = null, fxKrw = null;

    function fmtNum(n, digits){
      if(n == null || !isFinite(Number(n))) return '—';
      try{
        return Number(n).toLocaleString('ko-KR', {minimumFractionDigits: digits, maximumFractionDigits: digits});
      }catch(e){
        return Number(n).toFixed(digits);
      }
    }

    /* 등락 방향 클래스: 상승 up(빨강) · 하락 down(파랑) · 0.0% 보합 flat */
    function dirClass(chg){
      if(chg == null || !isFinite(Number(chg))) return '';
      var v = Number(chg);
      var rounded = Number(Math.abs(v).toFixed(1));
      if(rounded === 0) return 'flat';
      return v > 0 ? 'up' : 'down';
    }

    function chgHtml(chg){
      var cls = dirClass(chg);
      if(!cls) return '';
      var v = Number(chg);
      var rounded = Number(Math.abs(v).toFixed(1));
      var arrow = (cls === 'flat') ? '–' : (v > 0 ? '▲' : '▼');
      return ' <span class="fin-chg ' + cls + '">' + arrow + rounded.toFixed(1) + '%</span>';
    }

    /* v3.48: 국채 금리 등락 — 퍼센트포인트(%p) 단위(소수 셋째 자리) */
    function ppDirClass(chg){
      if(chg == null || !isFinite(Number(chg))) return '';
      var v = Number(chg);
      if(Number(Math.abs(v).toFixed(3)) === 0) return 'flat';
      return v > 0 ? 'up' : 'down';
    }
    function chgPpHtml(chg){
      var cls = ppDirClass(chg);
      if(!cls) return '';
      var v = Number(chg);
      var arrow = (cls === 'flat') ? '–' : (v > 0 ? '▲' : '▼');
      return ' <span class="fin-chg ' + cls + '">' + arrow + Math.abs(v).toFixed(3) + '%p</span>';
    }

    function renderFinance(){
      var html = '';
      for(var i = 0; i < FIN_ROWS.length; i++){
        var row = FIN_ROWS[i];
        var item = FIN[row.key];
        var title = esc(item && item.title ? item.title : (row.title || row.name));
        var chipCls = 'fin-chip' + (row.extra ? ' fin-extra' : '');
        /* v3.33: url이 있으면 <a target="_blank"> 새 탭 링크, 없으면 기존 span */
        var open = row.url
          ? '<a class="' + chipCls + '" href="' + esc(row.url) + '" target="_blank" rel="noopener noreferrer" title="' + title + ' · 클릭하면 네이버 금융 상세 열기">'
          : '<span class="' + chipCls + '" title="' + title + '">';
        var close = row.url ? '</a>' : '</span>';
        if(!item || item.v == null){
          html += open + '<span class="fin-name">' + esc(row.name) + '</span> <span class="fin-val">—</span>' + close;
        }else{
          var val = (row.prefix || '') + fmtNum(item.v, row.digits) + (row.suffix || '') + (row.unit || '');
          /* v3.31: 지수값도 등락 방향 색상(상승 빨강·하락 파랑, 보합은 기본색) */
          var vcls = '';
          if(row.valChg){
            var d = (row.chgMode === 'pp') ? ppDirClass(item.chg) : dirClass(item.chg);
            if(d === 'up' || d === 'down') vcls = ' ' + d;
          }
          var chgHtmlOut = row.chg ? (row.chgMode === 'pp' ? chgPpHtml(item.chg) : chgHtml(item.chg)) : '';
          html += open + '<span class="fin-name">' + esc(row.name) + '</span> <span class="fin-val' + vcls + '">' + esc(val) + '</span>' + chgHtmlOut + close;
        }
      }
      finEl.innerHTML = html;
      /* v3.55: 토글 버튼은 경제지표 박스 바깥(.ry-finance-foot)에 있어 이 재렌더로 지워지지 않는다 */
      /* v3.40: 환율 국기 이모지(🇺🇸🇯🇵🇨🇳🇪🇺)도 SVG로 렌더링(Windows 2글자 코드 깨짐 방지) */
      if(window.RY_FLAG_SWAP) window.RY_FLAG_SWAP(finEl);
      applySimpleFit(); /* v3.50: 시세 값이 바뀌어 칩 너비가 달라지면 2줄 맞춤 재계산 */
    }
    renderFinance();

    function loadTvQuotes(retry){
      var body = JSON.stringify({
        symbols:{tickers:['TVC:VIX','SP:SPX','NASDAQ:IXIC','KRX:KOSPI','KRX:KOSDAQ','TVC:GOLD','NASDAQ:SOX',
          'FX_IDC:USDKRW','FX_IDC:JPYKRW','FX_IDC:CNYKRW','FX_IDC:EURKRW','TVC:USOIL','TVC:US10Y','TVC:US02Y'], query:{types:[]}},
        columns:['close','change','change_abs']
      });
      return fetchJson('https://scanner.tradingview.com/global/scan', 8000, {
        method:'POST',
        headers:{'Content-Type':'text/plain'},
        body: body
      }).then(function(j){
        if(!j || !Array.isArray(j.data)) throw new Error('tv format');
        var map = {};
        j.data.forEach(function(r){
          if(!r || !r.s || !Array.isArray(r.d)) return;
          map[r.s] = {v: Number(r.d[0]), chg: (r.d[1] == null ? null : Number(r.d[1])), chgAbs: (r.d[2] == null ? null : Number(r.d[2]))};
        });
        return map;
      }).catch(function(e){
        if(retry !== false){
          return new Promise(function(resolve){ setTimeout(resolve, 1800); }).then(function(){ return loadTvQuotes(false); });
        }
        throw e;
      });
    }

    function loadGold(){
      return fetchJson('https://api.gold-api.com/price/XAU', 6000).then(function(j){
        var p = Number(j && j.price);
        if(!isFinite(p) || p <= 0) throw new Error('gold');
        return {v: p, chg: null};
      });
    }

    function loadFx(){
      return fetchJson('https://open.er-api.com/v6/latest/USD', 7000).then(function(j){
        if(!j || j.result !== 'success' || !j.rates) throw new Error('er-api');
        return j.rates;
      }).catch(function(){
        return fetchJson('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', 7000).then(function(j){
          if(!j || !j.usd) throw new Error('currency-api');
          return j.usd;
        });
      });
    }

    function rateOf(rates, code){
      var v = rates[code];
      if(v == null) v = rates[code.toLowerCase()];
      return Number(v);
    }

    var tvGold = null;
    /* v3.35: TradingView에서 받은 환율값·등락률(우선 사용). 없으면 er-api 폴백(값만, 등락률 없음) */
    var tvFx = {};

    function applyFx(key, v, chg){
      if(v == null || !isFinite(Number(v)) || Number(v) <= 0) return;
      var prev = FIN[key] || {};
      var c = (chg != null && isFinite(Number(chg))) ? Number(chg) : (prev.chg != null ? prev.chg : null);
      FIN[key] = {v: Number(v), chg: c};
    }

    function updateGold(){
      if(!goldUsd || !fxKrw) return;
      var won = goldUsd.v / TROY_OZ_GRAM * DON_GRAM * fxKrw;
      if(!isFinite(won) || won <= 0) return;
      FIN.gold = {
        v: won,
        chg: goldUsd.chg,
        title: '국제 금 ' + '$' + fmtNum(goldUsd.v, 1) + '/oz (트로이온스) 기준 1돈(3.75g) 원화 환산 · USD/KRW ' + fmtNum(fxKrw, 1) + ' 적용'
      };
    }

    function refreshFinance(){
      loadFx().then(function(rates){
        var krw = rateOf(rates, 'KRW'), jpy = rateOf(rates, 'JPY'), cny = rateOf(rates, 'CNY'), eur = rateOf(rates, 'EUR');
        if(krw && isFinite(krw)){
          if(!tvFx.usd) applyFx('usd', krw, null);
          if(fxKrw == null) fxKrw = krw;
          updateGold();
        }
        if(!tvFx.jpy100 && krw && jpy && isFinite(krw) && isFinite(jpy)) applyFx('jpy100', krw / jpy * 100, null);
        if(!tvFx.cny && krw && cny && isFinite(krw) && isFinite(cny)) applyFx('cny', krw / cny, null);
        if(!tvFx.eur && krw && eur && isFinite(krw) && isFinite(eur)) applyFx('eur', krw / eur, null);
        renderFinance();
      }).catch(function(){});

      loadTvQuotes(true).then(function(map){
        /* v3.38: VIX 실시간 */
        if(map['TVC:VIX'] && isFinite(map['TVC:VIX'].v)) FIN.vix = {v: map['TVC:VIX'].v, chg: map['TVC:VIX'].chg};
        if(map['SP:SPX'] && isFinite(map['SP:SPX'].v)) FIN.spx = map['SP:SPX'];
        if(map['NASDAQ:IXIC'] && isFinite(map['NASDAQ:IXIC'].v)) FIN.ixic = map['NASDAQ:IXIC'];
        if(map['KRX:KOSPI'] && isFinite(map['KRX:KOSPI'].v)) FIN.kospi = map['KRX:KOSPI'];
        if(map['KRX:KOSDAQ'] && isFinite(map['KRX:KOSDAQ'].v)) FIN.kosdaq = map['KRX:KOSDAQ'];
        if(map['NASDAQ:SOX'] && isFinite(map['NASDAQ:SOX'].v)) FIN.sox = map['NASDAQ:SOX'];
        /* v3.35: 환율 4종 값·등락률 */
        if(map['FX_IDC:USDKRW'] && isFinite(map['FX_IDC:USDKRW'].v)){
          tvFx.usd = map['FX_IDC:USDKRW'].v;
          applyFx('usd', map['FX_IDC:USDKRW'].v, map['FX_IDC:USDKRW'].chg);
          fxKrw = map['FX_IDC:USDKRW'].v; updateGold();
        }
        if(map['FX_IDC:JPYKRW'] && isFinite(map['FX_IDC:JPYKRW'].v)){
          tvFx.jpy100 = map['FX_IDC:JPYKRW'].v * 100;
          applyFx('jpy100', tvFx.jpy100, map['FX_IDC:JPYKRW'].chg);
        }
        if(map['FX_IDC:CNYKRW'] && isFinite(map['FX_IDC:CNYKRW'].v)){
          tvFx.cny = map['FX_IDC:CNYKRW'].v;
          applyFx('cny', map['FX_IDC:CNYKRW'].v, map['FX_IDC:CNYKRW'].chg);
        }
        if(map['FX_IDC:EURKRW'] && isFinite(map['FX_IDC:EURKRW'].v)){
          tvFx.eur = map['FX_IDC:EURKRW'].v;
          applyFx('eur', map['FX_IDC:EURKRW'].v, map['FX_IDC:EURKRW'].chg);
        }
        /* v3.35: WTI 원유 */
        if(map['TVC:USOIL'] && isFinite(map['TVC:USOIL'].v)) FIN.wti = {v: map['TVC:USOIL'].v, chg: map['TVC:USOIL'].chg};
        /* v3.48: 미국 10년물·2년물 국채 금리 — 값은 %, 등락은 전일 대비 퍼센트포인트(change_abs) */
        if(map['TVC:US10Y'] && isFinite(map['TVC:US10Y'].v)) FIN.us10y = {v: map['TVC:US10Y'].v, chg: map['TVC:US10Y'].chgAbs};
        if(map['TVC:US02Y'] && isFinite(map['TVC:US02Y'].v)) FIN.us02y = {v: map['TVC:US02Y'].v, chg: map['TVC:US02Y'].chgAbs};
        if(map['TVC:GOLD'] && isFinite(map['TVC:GOLD'].v)){
          tvGold = map['TVC:GOLD'];
          if(goldUsd){
            goldUsd.v = tvGold.v;
            if(goldUsd.chg == null) goldUsd.chg = tvGold.chg;
          }else{
            goldUsd = {v: tvGold.v, chg: tvGold.chg};
          }
          updateGold();
        }
        renderFinance();
      }).catch(function(){});

      loadGold().then(function(g){
        var chg = tvGold ? tvGold.chg : null;
        if(goldUsd && goldUsd.chg != null && chg == null) chg = goldUsd.chg;
        goldUsd = {v: g.v, chg: chg};
        updateGold();
        renderFinance();
      }).catch(function(){});
    }
    refreshFinance();

    /* 지수·환율·금값 5분마다 갱신 */
    setInterval(refreshFinance, 5 * 60 * 1000);
  }

  /* =========================================================
     v3.37: 화면 좌우 스와이프 — 1(허브) ↔ 2(뉴스) ↔ 3(포럼) 범위 고정(무한 순환 없음)
     - 왼쪽으로 쓸기(다음): 허브 → 뉴스 → 포럼에서 막힘 / 오른쪽으로 쓸기(이전): 포럼 → 뉴스 → 허브에서 막힘
     - View Transition 지원 브라우저: 이전/다음 페이지 스냅샷이 흰 화면 없이 실제로 이어서 슬라이드
     - 미지원 브라우저: JS translateX 폴백(투명도 낮춤 없음, 즉시 슬라이드 인)
     - 오작동 방지: 수평 이동 80px 이상 + |dx| > |dy| * 1.8, 입력창·가로 스크롤·data-no-swipe 제외
     ========================================================= */
  function initSwipeNav(){
    try{
      var ORDER = ['/', '/news/', '/forum/'];
      function norm(p){
        var s = String(p || '/').replace(/index\.html?$/i, '');
        if(s.charAt(0) !== '/') s = '/' + s;
        if(s.charAt(s.length - 1) !== '/') s += '/';
        return s;
      }
      var cur = norm(location.pathname), idx = -1;
      for(var ii = 0; ii < ORDER.length; ii++){ if(ORDER[ii] === cur){ idx = ii; break; } }
      if(idx < 0) return; /* 홈777의 허브·뉴스·포럼에서만 동작 */

      /* v3.37: 교차 문서(View Transition)를 지원하면 브라우저가 이전/다음 페이지 스냅샷을
         흰 화면 없이 실제로 이어서 슬라이드한다. 미지원 브라우저만 기존 JS 슬라이드 폴백. */
      var vtSupported = !!(window.CSS && CSS.supports && CSS.supports('view-transition-name: root') && ('onpagereveal' in window));

      /* 슬라이딩 대상: body의 최상위 header·main·footer (고정 위젯은 제외해 제자리 유지) */
      var targets = [];
      var cand = [document.querySelector('body > header'), document.querySelector('body > main'), document.querySelector('body > footer')];
      for(var c = 0; c < cand.length; c++){ if(cand[c]) targets.push(cand[c]); }
      if(!targets.length) targets.push(document.body);

      /* 가로 스크롤바가 슬라이딩 중 생기지 않게 */
      try{
        document.documentElement.style.overflowX = 'hidden';
        document.body.style.overflowX = 'hidden';
        document.documentElement.style.overscrollBehaviorX = 'none';
      }catch(e){}

      var EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
      function setX(px, transition, opacity){
        for(var i = 0; i < targets.length; i++){
          var el = targets[i];
          el.style.willChange = 'transform';
          el.style.transition = transition || 'none';
          el.style.transform = 'translate3d(' + Math.round(px) + 'px,0,0)';
          el.style.opacity = String(opacity == null ? 1 : opacity);
        }
      }
      function snapBack(){ setX(0, 'transform .22s ease-out', 1); }
      function viewportW(){
        return window.innerWidth || document.documentElement.clientWidth || 360;
      }
      function canStep(step){
        var n = idx + step;
        return n >= 0 && n < ORDER.length;
      }

      /* 페이지 도착 시: VT 지원 브라우저는 CSS(@view-transition)가 슬라이드 인을 담당.
         미지원 브라우저만 반대쪽 35%에서 JS로 슬라이드 인(지연 로딩 기다리지 않고 즉시 시작). */
      var slideDir = document.documentElement.getAttribute('data-ry-swipe-dir');
      if(!vtSupported && (slideDir === 'next' || slideDir === 'prev')){
        var startX = (slideDir === 'next' ? 1 : -1) * Math.round(viewportW() * 0.35);
        setX(startX, 'none', 1);
        try{ if(targets[0]) void targets[0].offsetWidth; }catch(e){}
        requestAnimationFrame(function(){
          requestAnimationFrame(function(){
            setX(0, 'transform .28s ' + EASE_OUT, 1);
          });
        });
      }else{
        setX(0, 'none', 1);
      }
      /* 뒤로가기·bfcache 복귀 시 흐린/치우친 상태로 남지 않게 */
      window.addEventListener('pageshow', function(ev){
        if(ev && ev.persisted) setX(0, 'none', 1);
      });

      var MIN_DX = 80, RATIO = 1.8;
      var startX0 = 0, startY0 = 0, tracking = false, dragging = false, navigated = false;

      function ignored(el){
        while(el && el !== document.body && el !== document.documentElement){
          var tag = (el.tagName || '').toLowerCase();
          if(tag === 'input' || tag === 'textarea' || tag === 'select') return true;
          if(el.isContentEditable) return true;
          if(el.getAttribute && el.getAttribute('data-no-swipe') != null) return true;
          try{
            var ox = window.getComputedStyle(el).overflowX;
            if((ox === 'auto' || ox === 'scroll') && (el.scrollWidth - el.clientWidth > 8)) return true;
          }catch(e){}
          el = el.parentElement;
        }
        return false;
      }

      function navigate(step){
        if(navigated) return;
        /* v3.37: 1(허브) ↔ 2(뉴스) ↔ 3(포럼) 범위 고정 — 양끝에서는 넘어가지 않고 제자리로 복귀 */
        if(!canStep(step)){ snapBack(); return; }
        var next = idx + step;
        var dir = step > 0 ? 'next' : 'prev';
        navigated = true;
        try{ sessionStorage.setItem('rySwipeDir', dir); }catch(err){}
        if(vtSupported){
          /* 드래그 중 이동해 둔 transform을 원위치로 되돌린 뒤, 브라우저 교차 문서 슬라이드에 맡긴다 */
          setX(0, 'none', 1);
          try{ if(targets[0]) void targets[0].offsetWidth; }catch(e){}
          location.href = ORDER[next];
        }else{
          var w = viewportW();
          setX(step > 0 ? -w : w, 'transform .22s ease-out', 1);
          setTimeout(function(){ location.href = ORDER[next]; }, 210);
        }
      }

      document.addEventListener('touchstart', function(e){
        if(navigated) return;
        dragging = false;
        if(!e.touches || e.touches.length !== 1 || e.defaultPrevented){ tracking = false; return; }
        if(ignored(e.target)){ tracking = false; return; }
        startX0 = e.touches[0].clientX;
        startY0 = e.touches[0].clientY;
        tracking = true;
      }, {passive:true});

      /* 1) 손가락 따라가기 — 투명도는 낮추지 않아 흰 화면이 비치지 않게 유지 */
      document.addEventListener('touchmove', function(e){
        if(!tracking || navigated) return;
        if(!e.touches || e.touches.length !== 1){ tracking = false; dragging = false; snapBack(); return; }
        var x = e.touches[0].clientX, y = e.touches[0].clientY;
        var dx = x - startX0, dy = y - startY0;
        var adx = Math.abs(dx), ady = Math.abs(dy);
        if(!dragging){
          if(adx < 10 && ady < 10) return;
          if(adx <= ady * 1.2){ tracking = false; return; }
          dragging = true;
        }
        var step = dx < 0 ? 1 : -1;
        if(!canStep(step)){
          /* 양끝(허브 첫 페이지·포럼 마지막 페이지)은 짧게 저항하고 제자리로 돌아온다 */
          var edge = (dx < 0 ? -1 : 1) * Math.min(adx * 0.16, 24);
          setX(edge, 'none', 1);
          return;
        }
        var w = viewportW();
        var damp = 1 - Math.min(adx / (w * 1.6), 0.45);
        setX(dx * damp, 'none', 1);
      }, {passive:true});

      document.addEventListener('touchcancel', function(){
        var was = dragging;
        tracking = false; dragging = false;
        if(was) snapBack();
      }, {passive:true});

      /* 2) 임계값 판정 — 범위 안이면 슬라이드 이동, 범위 밖이면 막힘(탄성 복귀) */
      document.addEventListener('touchend', function(e){
        if(!tracking) return;
        tracking = false;
        if(!dragging) return;
        dragging = false;
        if(navigated) return;
        var t = (e.changedTouches && e.changedTouches[0]) || null;
        if(!t){ snapBack(); return; }
        var dx = t.clientX - startX0, dy = t.clientY - startY0;
        var adx = Math.abs(dx), ady = Math.abs(dy);
        if(adx < MIN_DX || adx <= ady * RATIO){ snapBack(); return; }
        navigate(dx < 0 ? 1 : -1);
      }, {passive:true});
    }catch(e){}
  }
})();
