/* Home v3.26: 상단 타이틀부 실시간 정보 — 오늘 날짜(양력·음력·공휴일·절기), 접속지역, 날씨·기온·일출/일몰 */
(function(){
  var dateEl = document.getElementById('ryLiveDate');
  var envEl = document.getElementById('ryLiveEnv');
  if(!dateEl && !envEl) return;

  var WEEK = ['일','월','화','수','목','금','토'];
  function pad(n){ return (n < 10 ? '0' : '') + n; }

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

  /* 1) 오늘 날짜: 양력(요일) · 음력 · 공휴일/절기 */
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
    dateEl.textContent = '📅 ' + line;
  }
  renderDate();
  /* 날짜가 바뀌면 갱신 */
  var lastDateKey = new Date().toDateString();
  setInterval(function(){
    var nowKey = new Date().toDateString();
    if(nowKey !== lastDateKey){ lastDateKey = nowKey; renderDate(); }
  }, 60000);

  if(!envEl) return;

  /* 2) 접속지역 + 3) 날씨·기온·일출/일몰 */
  var DEFAULT_LOC = {name:'기장군', lat:35.2556, lon:129.2172};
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
    var out = [];
    var r = KR_REGION[region] || region || '';
    var c = KR_CITY[city] || city || '';
    if(c && r && c !== r) out.push(r + ' ' + c);
    else if(c || r) out.push(c || r);
    return out[0] || '';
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

  function fetchJson(url, ms){
    return new Promise(function(resolve, reject){
      var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var done = false;
      var timer = setTimeout(function(){
        if(done) return; done = true;
        if(ctl) try{ ctl.abort(); }catch(e){}
        reject(new Error('timeout'));
      }, ms || 6000);
      fetch(url, ctl ? {signal: ctl.signal} : {}).then(function(r){
        if(!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function(j){
        if(done) return; done = true; clearTimeout(timer); resolve(j);
      }).catch(function(e){
        if(done) return; done = true; clearTimeout(timer); reject(e);
      });
    });
  }

  function loadRegion(){
    return fetchJson('https://ipwho.is/', 5000).then(function(j){
      if(j && j.success !== false && j.latitude != null && j.longitude != null){
        return {name: formatRegion(j) || DEFAULT_LOC.name, lat: Number(j.latitude), lon: Number(j.longitude)};
      }
      throw new Error('ipwho');
    }).catch(function(){
      return fetchJson('https://get.geojs.io/v1/ip/geo.json', 5000).then(function(j){
        if(j && j.latitude != null && j.longitude != null){
          return {name: formatRegion(j) || DEFAULT_LOC.name, lat: Number(j.latitude), lon: Number(j.longitude)};
        }
        throw new Error('geojs');
      });
    }).catch(function(){ return DEFAULT_LOC; });
  }

  function loadWeather(loc){
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + encodeURIComponent(loc.lat.toFixed(4)) +
      '&longitude=' + encodeURIComponent(loc.lon.toFixed(4)) +
      '&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1';
    return fetchJson(url, 7000);
  }

  var state = {region: '', weather: '', sun: '', failed: false};
  function paintEnv(){
    var parts = [];
    parts.push('📍 ' + (state.region || '위치 확인 중…'));
    if(state.weather) parts.push(state.weather);
    if(state.sun) parts.push(state.sun);
    if(state.failed && !state.weather) parts.push('날씨 정보 없음');
    envEl.textContent = parts.join(' · ');
  }
  paintEnv();

  loadRegion().then(function(loc){
    state.region = loc.name;
    paintEnv();
    return loadWeather(loc).then(function(w){
      try{
        if(w && w.current && w.current.temperature_2m != null){
          var code = Number(w.current.weather_code);
          var wm = WMO[code] || ['🌡️','날씨'];
          var t = Math.round(Number(w.current.temperature_2m) * 10) / 10;
          state.weather = wm[0] + ' ' + wm[1] + ' ' + t + '℃';
        }
        if(w && w.daily && w.daily.sunrise && w.daily.sunrise[0] && w.daily.sunset && w.daily.sunset[0]){
          var sr = String(w.daily.sunrise[0]).slice(11, 16);
          var ss = String(w.daily.sunset[0]).slice(11, 16);
          if(sr && ss) state.sun = '🌅 ' + sr + ' 🌇 ' + ss;
        }
      }catch(e){}
      if(!state.weather) state.failed = true;
      paintEnv();
    }).catch(function(){
      state.failed = true;
      paintEnv();
    });
  });
})();
