/* ============================================================================
   Home 공통 데이터 (뉴스 · 포럼 단일 소스)
   ----------------------------------------------------------------------------
   news/index.html 과 forum/index.html 이 함께 읽는 유일한 데이터 파일입니다.
   사이트 목록을 고칠 때는 이 파일만 수정하고, 두 HTML 의
   news-forum-data.js?v=... 캐시버스터 값을 함께 올려 주세요.
   (JSON fetch 가 아닌 JS 파일이라 file:// 로컬 열람에서도 CORS 없이 동작합니다.)
   ========================================================================== */
window.RY_NEWS_FORUM_DATA_VERSION = '20261214a';

/* 뉴스 카테고리: {type:"divider",title} 는 구분선, {cat,links:[[이름,주소],...]} 는 링크 묶음 */
window.RY_NEWS_DATA = [
  {"type":"divider","title":"주요 뉴스"},
  {"cat":"방송뉴스","links":[["KBS뉴스","https://news.kbs.co.kr"],["MBC뉴스","https://imnews.imbc.com"],["SBS뉴스","https://news.sbs.co.kr"],["YTN","https://www.ytn.co.kr"],["연합뉴스TV","https://www.yonhapnewstv.co.kr"]]},
  {"cat":"일간지(보수)","links":[["조선일보","https://www.chosun.com"],["중앙일보","https://www.joongang.co.kr"],["동아일보","https://www.donga.com"],["문화일보","https://www.munhwa.com"],["국민일보","https://www.kmib.co.kr"]]},
  {"cat":"일간지(중도)","links":[["연합뉴스","https://www.yna.co.kr"],["한국일보","https://www.hankookilbo.com"],["서울신문","https://www.seoul.co.kr"],["뉴시스","https://www.newsis.com"],["뉴스1","https://www.news1.kr"]]},
  {"cat":"일간지(진보)","links":[["한겨레","https://www.hani.co.kr"],["경향신문","https://www.khan.co.kr"],["오마이뉴스","https://www.ohmynews.com"],["프레시안","https://www.pressian.com"],["뉴스타파","https://newstapa.org"]]},
  {"cat":"주간지","links":[["시사저널","https://www.sisajournal.com"],["시사IN","https://www.sisain.co.kr"],["한겨레21","https://h21.hani.co.kr"],["주간동아","https://weekly.donga.com"],["주간조선","https://weekly.chosun.com"]]},
  {"cat":"월간지","links":[["신동아","https://shindonga.donga.com"],["월간조선","https://monthly.chosun.com"],["월간중앙","https://www.m-joongang.com"],["시사매거진","https://www.sisamagazine.co.kr"]]},
  {"type":"divider","title":"사회·종교·여론"},
  {"cat":"지역뉴스(남동)","links":[["부산일보 - 부산","https://www.busan.com"],["국제신문 - 부산·경남","https://www.kookje.co.kr"],["매일신문 - 대구·경북","https://www.imaeil.com"],["영남일보 - 대구·경북","https://www.yeongnam.com"],["대구일보 - 경상권","https://www.idaegu.com"]]},
  {"cat":"지역뉴스(남서)","links":[["광주일보 - 광주·전남","https://www.kwangju.co.kr"],["전북일보 - 전북","https://www.jjan.kr"],["무등일보 - 광주·전남","https://www.mdilbo.com"],["제주일보 - 제주","https://www.jejunews.com"]]},
  {"cat":"지역뉴스(중부)","links":[["내손안에서울","https://mediahub.seoul.go.kr/news/newsMain.do"],["경인일보 - 경기·충청·강원","https://www.kyeongin.com"],["중부일보 - 경기·인천","https://www.joongboo.com"],["대전일보 - 대전·충청","https://www.daejonilbo.com"],["충청투데이 - 대전·충청","https://www.cctoday.co.kr"],["강원일보 - 강원","https://www.kwnews.co.kr"]]},
  {"cat":"여론뉴스","links":[["한국갤럽","https://www.gallup.co.kr"],["전국지표조사","https://nbsurvey.kr"],["리얼미터","https://www.realmeter.net"],["여론속의 여론","https://hrcopinion.co.kr"],["한길리서치","https://hgr1993.com"]]},
  {"cat":"법뉴스","links":[["법률신문","https://www.lawtimes.co.kr"],["법조신문","https://news.koreanbar.or.kr"],["리걸타임즈","https://www.legaltimes.co.kr"],["더엘","https://thel.mt.co.kr"],["월간노동법률","https://www.worklaw.co.kr"]]},
  {"cat":"종교뉴스","links":[["가톨릭평화신문 - 가톨릭","https://www.cpbc.co.kr"],["가톨릭신문 - 가톨릭","https://www.catholictimes.org"],["크리스천투데이 - 개신교","https://www.christiantoday.co.kr"],["기독신문 - 개신교","https://www.kidok.com"],["법보신문 - 불교","https://www.beopbo.com"],["현대불교신문 - 불교","https://www.hyunbulnews.com"]]},
  {"type":"divider","title":"해외·외신"},
  {"cat":"미국잡지","links":[["뉴요커 - 교양","https://www.newyorker.com/"],["하버드비지니스리뷰","https://hbr.org/"],["MIT기술리뷰","https://www.technologyreview.com/"]]},
  {"cat":"미국뉴스(보수)","links":[["폭스뉴스 - 뉴욕주","https://www.foxnews.com"],["뉴욕포스트 - 뉴욕주","https://nypost.com"],["워싱턴타임스 - 워싱턴 D.C.","https://www.washingtontimes.com"],["내셔널리뷰 - 뉴욕주","https://www.nationalreview.com"]]},
  {"cat":"미국뉴스(중도)","links":[["AP통신 - 뉴욕주","https://apnews.com"],["USA투데이 - 버지니아주","https://www.usatoday.com"],["NPR - 워싱턴 D.C.","https://www.npr.org"],["악시오스 - 버지니아주","https://www.axios.com"],["더힐 - 워싱턴 D.C.","https://thehill.com"]]},
  {"cat":"미국뉴스(진보)","links":[["뉴욕타임스 - 뉴욕주","https://www.nytimes.com"],["워싱턴포스트 - 워싱턴 D.C.","https://www.washingtonpost.com"],["CNN - 조지아주","https://cnn.com"],["NBC뉴스 - 뉴욕주","https://www.nbcnews.com"],["LA타임스 - 캘리포니아주","https://www.latimes.com"]]},
  {"cat":"영국뉴스(일반)","links":[["BBC - 런던","https://www.bbc.com"],["가디언 - 런던","https://www.theguardian.com"],["더타임즈 - 런던","https://www.thetimes.co.uk"],["텔레그래프 - 런던","https://www.telegraph.co.uk"],["스카이뉴스 - 런던","https://news.sky.com"]]},
  {"cat":"일본뉴스","links":[["NHK 뉴스 - 도쿄도","https://www3.nhk.or.jp"],["요미우리 신문 - 도쿄도","https://www.yomiuri.co.jp"],["아사히 신문 - 도쿄도","https://www.asahi.com"],["마이니치 신문 - 도쿄도","https://mainichi.jp"],["산케이 신문 - 도쿄도","https://www.sankei.com"]]},
  {"cat":"중국뉴스","links":[["신화통신 - 베이징시","https://www.xinhuanet.com"],["인민일보 - 베이징시","https://www.people.cn"],["CCTV - 베이징시","https://www.cctv.com"],["환구시보 - 베이징시","https://www.huanqiu.com"],["광명일보 - 베이징시","https://www.gmw.cn"]]},
  {"cat":"독일뉴스","links":[["프랑크푸르터 알게마이네 - 헤센주","https://www.faz.net"],["쥐트도이체 - 바이에른주","https://www.sueddeutsche.de"],["슈피겔 - 함부르크","https://www.spiegel.de"],["차이트 - 함부르크","https://www.zeit.de"]]},
  {"cat":"프랑스뉴스","links":[["르몽드 - 파리","https://www.lemonde.fr"],["르피가로 - 파리","https://www.lefigaro.fr"],["리베라시옹 - 파리","https://www.liberation.fr"],["르파리지앵 - 파리","https://www.leparisien.fr"]]},
  {"cat":"러시아뉴스","links":[["타스 - 모스크바","https://tass.com"],["리아 노보스티 - 모스크바","https://ria.ru"],["코메르산트 - 모스크바","https://www.kommersant.ru"],["렌타 - 모스크바","https://lenta.ru"]]},
  {"cat":"근동지역뉴스","links":[["알 아흐람 - 이집트·아랍권","https://english.ahram.org.eg"],["휘리예트 데일리뉴스 - 튀르키예","https://www.hurriyetdailynews.com"],["예루살렘포스트 - 이스라엘·중동권 영문","https://www.jpost.com"],["함샤흐리 - 이란","https://www.hamshahrionline.ir"]]},
  {"cat":"동남아시아권뉴스","links":[["브이엔익스프레스 - 베트남","https://vnexpress.net"],["스트레이츠타임스 - 싱가포르","https://www.straitstimes.com"],["더스타 - 말레이시아","https://www.thestar.com.my"],["타이랏 - 태국","https://www.thairath.co.th"],["필스타 - 필리핀","https://www.philstar.com"]]},
  {"cat":"북한뉴스","links":[["연합뉴스 북한포털 - 서울","https://www.yna.co.kr"],["데일리NK - 서울","https://www.dailynk.com"],["RFA 자유아시아방송 - 워싱턴 D.C.","https://www.rfa.org"],["통일부 북한정보포털 - 서울","https://nkinfo.unikorea.go.kr"]]},
  {"cat":"한인뉴스","links":[["미주중앙일보 - 캘리포니아주","https://www.koreadaily.com"],["미주한국일보 - 캘리포니아주","https://www.koreatimes.com"],["아리랑TV - 서울","https://www.arirang.com"],["라디오코리아 - 캘리포니아주","https://radiokorea.com"]]},
  {"type":"divider","title":"경제·금융"},
  {"cat":"미국경제","links":[["월스트리트저널","https://www.wsj.com"],["블룸버그","https://www.bloomberg.com"],["CNBC","https://www.cnbc.com"]]},
  {"cat":"유럽경제","links":[["💂 파이낸셜타임스 - 영국·금융정책","https://www.ft.com"],["💂 이코노미스트 - 영국·국제경제","https://www.economist.com"],["💂 로이터 - 영국·통신속보","https://www.reuters.com"],["🏰 한델스블라트 - 독일·산업금융","https://www.handelsblatt.com"],["🗼 레제코 - 프랑스·정책경제","https://www.lesechos.fr"],["🪆 베도모스티 - 러시아·기업금융","https://www.vedomosti.ru"]]},
  {"cat":"아시아경제","links":[["🏯 니혼게이자이 - 일본·기업시장","https://www.nikkei.com"],["🐼 경제망 - 중국·정책산업","https://www.ce.cn"],["🪷 브이엔이코노미 - 베트남·시장산업","https://vneconomy.vn"]]},
  {"cat":"한국경제","links":[["한국경제","https://www.hankyung.com"],["매일경제","https://www.mk.co.kr"],["서울경제","https://www.sedaily.com"],["연합인포맥스","https://news.einfomax.co.kr"],["조선비즈","https://biz.chosun.com"]]},
  {"cat":"증시 · 투자뉴스","links":[["네이버증권","https://finance.naver.com"],["KRX 데이터","https://data.krx.co.kr"],["트레이딩뷰","https://kr.tradingview.com"],["인베스팅","https://kr.investing.com"],["한경 코리아마켓","https://markets.hankyung.com"]]},
  {"cat":"경제전문주간지","links":[["이코노미스트","https://economist.co.kr"],["매경이코노미","https://www.mk.co.kr/economy"],["한경비즈니스","https://magazine.hankyung.com/business"],["더스쿠프","https://www.thescoop.co.kr"]]},
  {"cat":"부동산·세금·코인뉴스","links":[["네이버부동산 - 부동산 대표 플랫폼","https://land.naver.com"],["부동산114 - 부동산 시세·분석","https://www.r114.com"],["조세일보 - 조세 전문","https://www.joseilbo.com"],["택스워치 - 세금 실무·해설","https://www.taxwatch.co.kr"],["코인데스크 - 가상자산 대표 매체","https://www.coindesk.com"]]},
  {"type":"divider","title":"산업·기술"},
  {"cat":"IT·AI뉴스","links":[["전자신문 - 국내 IT 산업 전체","https://www.etnews.com"],["디지털데일리 - 플랫폼·통신·디지털","https://www.ddaily.co.kr"],["지디넷 - 테크 속보·제품","https://zdnet.co.kr"],["AI타임스 - 국내 AI 전문","https://www.aitimes.com"],["MIT 인공지능 - 글로벌 AI 연구","https://news.mit.edu"]]},
  {"cat":"산업뉴스","links":[["💾 전자신문 산업 - 전자·반도체","https://www.etnews.com"],["🚗 오토타임즈 - 자동차산업","https://autotimes.co.kr"],["🚗 오토데일리 - 신차·공장·산업","https://www.autodaily.co.kr"],["🧬 바이오스펙테이터 - 바이오·임상","https://www.biospectator.com"],["💊 데일리팜 - 제약산업·정책","https://www.dailypharm.com"],["⚡ 에너지신문 - 에너지","https://www.energy-news.co.kr"],["🔩 스틸데일리 - 철강·소재","https://www.steeldaily.co.kr"],["🏭 산업일보 - 제조·산업현장","https://www.kidd.co.kr"]]},
  {"cat":"과학뉴스","links":[["파퓰러사이언스 - 대중과학","https://www.popsci.co.kr"],["사이언스타임즈 - 과학정책","https://www.sciencetimes.co.kr"],["동아사이언스 - 전문심층","https://www.dongascience.com"],["YTN사이언스 - 방송과학","https://science.ytn.co.kr"],["헬로디디 - 연구현장","https://www.hellodd.com"],["사이언스올 - 교육자료","https://www.scienceall.com"]]},
  {"cat":"환경 · 기후뉴스","links":[["뉴스펭귄 - 기후·생태","https://www.newspenguin.com"],["환경일보 - 환경정책","https://www.hkbs.co.kr"],["그리니엄 - 기후테크·ESG","https://greenium.kr"]]},
  {"cat":"농업뉴스","links":[["농민신문 - 농업현장","https://www.nongmin.com"],["한국농어민신문 - 농정·농업경제","https://www.agrinet.co.kr"],["농수축산신문 - 농수축산","https://www.aflnews.co.kr"]]},
  {"cat":"스포츠·연예뉴스","links":[["연합뉴스 문화·스포츠","https://www.yna.co.kr"],["KBS 스포츠·연예","https://news.kbs.co.kr"],["스포티비뉴스","https://www.spotvnews.co.kr"]]},
  {"type":"divider","title":"문화·생활·취미"},
  {"cat":"여행뉴스","links":[["트래비 - 여행전문","https://www.travie.com"],["여행스케치 - 국내여행","https://www.ktsketch.co.kr"],["한경 트래블 - 프리미엄여행","https://www.hankyung.com"],["여행플러스 - 여행","https://tripplus.co.kr"],["월간산 - 등산·산행","https://san.chosun.com"]]},
  {"cat":"콘텐츠·OTT뉴스","links":[["한국콘텐츠진흥원 - 산업공식","https://www.kocca.kr"],["OTT랭킹 - OTT 전문","https://www.ott-ranking.com"],["키노라이츠 - OTT·영화 데이터","https://m.kinolights.com"],["씨네21 - 영화·콘텐츠","https://www.cine21.com"],["웹툰인사이트 - 웹툰 전문","https://www.webtooninsight.co.kr"]]},
  {"cat":"뷰티뉴스","links":[["뷰티누리 - K뷰티 산업","https://www.beautynury.com"],["코스모닝 - 화장품 산업","https://www.cosmorning.com"],["장업신문 - 뷰티 유통","https://www.jangup.com"],["CMN - 화장품 전문","https://www.cmn.co.kr"],["코스인 - 뷰티·화장품","https://www.cosinkorea.com"]]},
  {"cat":"건강뉴스","links":[["코메디닷컴","https://kormedi.com"],["하이닥","https://www.hidoc.co.kr"],["헬스조선","https://health.chosun.com"],["마음건강길","https://www.mindgil.com"],["건강다이제스트","https://www.ikunkang.com"]]},
  {"cat":"게임뉴스","links":[["인벤 - 국내게임","https://www.inven.co.kr"],["루리웹 - 콘솔·서브컬처","https://www.ruliweb.com"],["디스이즈게임 - 게임산업","https://www.thisisgame.com"],["게임메카 - 국내게임","https://www.gamemeca.com"],["게임조선 - 국내게임","https://m.gamechosun.co.kr"]]},
  {"cat":"음악뉴스","links":[["빌보드 - 차트·팝","https://www.billboard.com"],["롤링스톤 - 대중음악비평","https://www.rollingstone.com"],["피치포크 - 인디·비평","https://pitchfork.com"],["멜론매거진 - K팝·국내음원","https://m2.melon.com"],["한터뉴스 - K팝·음반차트","https://www.hanteonews.com"]]},
  {"cat":"영화뉴스","links":[["씨네21 - 한국영화·비평","https://www.cine21.com"],["IMDb - 데이터베이스","https://www.imdb.com"],["로튼토마토 - 평론집계","https://www.rottentomatoes.com"],["레터박스 - 시네필리뷰","https://letterboxd.com"],["메타크리틱 - 평점집계","https://www.metacritic.com"]]},
  {"cat":"펫뉴스","links":[["노트펫 - 반려동물뉴스","https://www.notepet.co.kr"],["비마이펫 - 반려생활","https://mypetlife.co.kr"],["펫헬스 - 동물건강","https://www.pethealth.kr"],["데일리벳 - 수의·동물의료","https://www.dailyvet.co.kr"],["펫저널 - 펫","https://www.petjournal.co.kr"]]},
  {"cat":"패션뉴스","links":[["보그 - 하이패션","https://www.vogue.co.kr"],["엘르 - 패션·라이프스타일","https://www.elle.co.kr"],["바자 - 럭셔리패션","https://harpersbazaar.co.kr"],["W - 패션화보","https://www.wkorea.com"],["마리끌레르 - 패션","https://www.marieclairekorea.com"]]},
  {"cat":"여성뉴스","links":[["레이디경향 - 여성·라이프","https://lady.khan.co.kr"],["여성조선 - 여성월간","https://woman.chosun.com"],["여성동아 - 여성월간","https://woman.donga.com"],["우먼센스 - 여성생활","https://www.womansense.co.kr"],["주부생활 - 여성생활","https://ju-bu.co.kr"]]},
  {"cat":"인테리어뉴스","links":[["까사리빙 - 리빙·인테리어","https://casa.co.kr"],["데코저널 - 공간디자인","https://www.decojournal.co.kr"],["메종 - 인테리어·라이프","https://www.maisonkorea.com"],["엘르데코 - 인테리어","https://www.elle.co.kr"],["전원속의 내집 - 인테리어","https://uujj.co.kr"]]},
  {"cat":"책뉴스","links":[["출판문화 - 출판산업","https://www.kpipa.or.kr"],["채널예스 - 작가·신간","https://ch.yes24.com"],["교보문고 북뉴스 - 서점·베스트셀러","https://www.kyobobook.co.kr"],["알라딘 서재 - 독자서평","https://blog.aladin.co.kr"],["한겨레 책 - 인문사회","https://www.hani.co.kr"]]},
  {"cat":"자전거뉴스","links":[["바이크매거진 - 자전거리뷰","https://www.bikem.co.kr"],["더바이크 - 자전거전문","https://www.thebike.co.kr"],["바이크왓 - 자전거장비","https://www.bikewhat.com"],["도싸 - 로드커뮤니티","https://corearoadbike.com"],["바이크셀 - 자전거","https://www.bikesell.co.kr"]]},
  {"cat":"오디오뉴스","links":[["What Hi-Fi? - 오디오리뷰","https://www.whathifi.com"],["Stereophile - 하이파이","https://www.stereophile.com"],["Hi-Fi Choice - 하이파이리뷰","https://www.hifichoice.com"],["오디오매거진 - 국내오디오","https://www.audioht.co.kr"],["풀레인지 - 하이파이리뷰","https://www.fullrange.kr"]]}
];

/* 포럼 카테고리 (형식은 뉴스와 동일) */
window.RY_FORUM_DATA = [
  {"type":"divider","title":"주요 포럼"},
  {"cat":"대형 종합포럼","links":[["레딧","https://www.reddit.com"],["디시인사이드 - 익명·갤러리형·대형","https://www.dcinside.com"],["인스티즈","https://www.instiz.net"],["에펨코리아","https://fmkorea.com"],["클리앙 - IT·시사토론·진보성향","https://www.clien.net"]]},
  {"cat":"시사·정치 포럼","links":[["딴지일보 - 진보·시사토론","https://www.ddanzi.com"],["다모앙 - 시사·클리앙 대체권","https://damoang.net"],["오늘의유머 - 진보·유머·시사","https://www.todayhumor.co.kr"],["잇싸 - 진보·정치커뮤니티","https://itssa.co.kr"],["일베 - 극우·익명·정치이슈","https://www.ilbe.com"]]},
  {"cat":"이슈·유머 포럼","links":[["개드립 - 유머·남초이슈","https://www.dogdrip.net"],["웃긴대학 - 장수 유머 커뮤니티","https://humoruniv.com"],["와이고수 - 게임·남초·유머","https://www.ygosu.com"],["AAGAG - 유머 모음","https://aagag.com"]]},
  {"cat":"직장인포럼","links":[["블라인드 - 직장인·익명","https://www.teamblind.com"],["리멤버 - 커리어·네트워크","https://community.rememberapp.co.kr"],["링커리어 - 대학생·취업","https://community.linkareer.com"],["코멘토 - 취업멘토링","https://comento.kr"],["라운지 - 직장인 대화","https://www.lounges.co.kr"]]},
  {"cat":"연애포럼","links":[["인스티즈 사랑방","https://www.instiz.net"],["네이트판 지금은 연애중","https://m.pann.nate.com"],["네이트판 남편vs아내","https://m.pann.nate.com"],["블라인드 썸","https://www.teamblind.com"],["펨코 연애상담","https://www.fmkorea.com"]]},
  {"cat":"여성·생활·팬덤 포럼","links":[["디미토리 - 여초·생활형","https://www.dmitory.com"],["스레딕 - 익명·관계·생활","https://thredic.com"]]},
  {"type":"divider","title":"경제포럼"},
  {"cat":"주식포럼","links":[["네이버 종목토론방 - 포털·종목별대형","https://finance.naver.com/item/board.naver"],["다음 주식토론방 - 포털·종목별","https://finance.daum.net"],["팍스넷 - 국내주식·토론","https://www.paxnet.co.kr"],["뽐뿌 증권포럼 - 생활투자","https://www.ppomppu.co.kr"]]},
  {"cat":"코인포럼","links":[["코인판 - 가상자산·속보","https://coinpan.com"],["코박 - 코인 커뮤니티","https://cobak.co.kr"],["땡글 - 채굴·코인","https://www.ddengle.com"],["포우 - 코인정보","https://powbitcoiner.com"],["펨코 비트코인 - 이슈형 코인","https://www.fmkorea.com"]]},
  {"cat":"부동산포럼","links":[["뽐뿌 부동산포럼 - 생활부동산","https://www.ppomppu.co.kr"]]},
  {"type":"divider","title":"생활·취미·유행 포럼"},
  {"cat":"핫딜포럼","links":[["펨코 핫딜 - 핫딜·최신","https://www.fmkorea.com"],["아카라이브 핫딜채널 - 핫딜·서브컬처","https://arca.live"],["뽐뿌게시판 - 쇼핑·핫딜","https://www.ppomppu.co.kr"],["루리웹 유저예판 - 게임·예판","https://bbs.ruliweb.com"],["어미새 쇼핑정보 - 패션딜","https://eomisae.co.kr"]]},
  {"cat":"뷰티포럼","links":[["글로우픽","https://www.glowpick.com"],["화해","https://hwahae.app"],["언니의 파우치","https://www.unpa.me"],["파우더룸","https://www.powderroom.co.kr"],["인스티즈 뷰티","https://www.instiz.net"]]},
  {"cat":"게임포럼","links":[["인벤 - 게임종합","https://www.inven.co.kr"],["루리웹 - 콘솔·서브컬처","https://www.ruliweb.com"],["퀘이사플레이 - PC게임","https://quasarplay.com"],["ITCM - 스팀게임","https://itcm.co.kr"],["배틀페이지 - 격투게임","https://v12.battlepage.com"]]},
  {"cat":"동물포럼","links":[["쓰담쓰담 - 반려동물","https://patpat.co.kr"]]},
  {"cat":"컴퓨터포럼","links":[["쿨엔조이 - PC하드웨어","https://coolenjoy.net"],["퀘이사존 - PC·하드웨어","https://quasarzone.com"],["기글하드웨어 - 하드웨어토론","https://gigglehd.com"],["2CPU - 서버·워크스테이션","https://www.2cpu.co.kr"],["하드웨어배틀 - PC벤치","https://www.hwbattle.com"]]},
  {"cat":"요리포럼","links":[["82쿡 - 생활요리","https://www.82cook.com"],["만개의레시피 - 레시피","https://www.10000recipe.com"],["이밥차 - 집밥레시피","https://2bob.co.kr"]]},
  {"cat":"영화포럼","links":[["무코","https://muko.kr"],["익스트림무비","https://extmovie.com"],["4플릭스","https://www.4flix.co.kr"],["DVD프라임","https://dvdprime.com"],["씨네21","https://www.cine21.com"]]},
  {"cat":"음악포럼","links":[["뮬","https://www.mule.co.kr"],["버브그라운드","https://ground.buv.co.kr"],["큐오넷","https://www.cuonet.com"],["드웨즈","https://dwez.com"],["힙합엘이","https://hiphople.com"]]},
  {"cat":"만화포럼","links":[["루리웹 만화","https://bbs.ruliweb.com"],["웃대 만화","https://web.humoruniv.com"],["츄잉","https://www.chuing.net"],["수용소","https://suyong.so"],["뀨잉넷","https://qquing.net"]]},
  {"cat":"독서포럼","links":[["그믐","https://www.gmeum.com"],["트레바리","https://trevari.co.kr"],["쉽터1412","https://1412.live"],["한겨레 책","https://www.hani.co.kr"],["조선일보 책","https://www.chosun.com"]]},
  {"cat":"사진포럼","links":[["SLR클럽","https://www.slrclub.com"],["팝코넷","https://www.popco.net"],["레이소다","https://raysoda.com"]]},
  {"cat":"오디오포럼","links":[["영디비","https://www.0db.co.kr"],["실용오디오","https://enjoyaudio.kr"]]},
  {"cat":"키덜트포럼","links":[["브릭인사이드","https://www.brickinside.com"],["MMZ","https://mmzone.co.kr"],["루리웹 프라모델","https://bbs.ruliweb.com"],["루리웹 피규어","https://bbs.ruliweb.com"]]},
  {"cat":"연예포럼","links":[["인스티즈 - 연예팬덤","https://www.instiz.net"],["더쿠 - 연예팬덤","https://theqoo.net"],["해연갤 - 연예팬덤","https://hygall.com"],["네이트판 엔터톡 - 연예팬덤","https://m.pann.nate.com"],["엠팍 방송/연예 - 연예팬덤","https://mlbpark.donga.com"]]},
  {"cat":"축구포럼","links":[["사커라인","https://soccerline.kr"],["플레이어스","https://www.flayus.com"],["펨코 해축","https://www.fmkorea.com"]]},
  {"cat":"야구포럼","links":[["엠엘비파크 KBO","https://mlbpark.donga.com"],["엠엘비파크 MLB","https://mlbpark.donga.com"],["동사로마","https://dongsaroma.com"]]},
  {"cat":"농구포럼","links":[["매니아","https://mania.kr"],["에펨코리아 농구","https://www.fmkorea.com"],["더쿠 농구","https://theqoo.net"]]},
  {"cat":"골프포럼","links":[["딜바다","https://www.dealbada.com"],["뽐뿌 골프포럼","https://www.ppomppu.co.kr"],["이토랜드 골프","https://www.etoland.co.kr"]]},
  {"cat":"자동차포럼","links":[["보배드림","https://www.bobaedream.co.kr"],["오토스파이넷","https://www.autospy.net"],["테스트드라이브","https://www.teamtestdrive.com"]]},
  {"cat":"자전거포럼","links":[["도싸","https://corearoadbike.com"],["바이크셀","https://www.bikesell.co.kr"],["클리앙 자전거당","https://www.clien.net"]]},
  {"cat":"낚시포럼","links":[["월척","https://www.wolchuck.co.kr"],["인터넷바다낚시","https://www.innak.kr"],["낚시사랑","https://www.fishnet.co.kr"]]}
];

/* 포털 뉴스 · 속보 바로가기: [[이름,주소],...] */
window.RY_PORTAL_DATA = [["네이버","https://news.naver.com"],["다음","https://news.daum.net"],["구글","https://news.google.com"],["일본야후","https://news.yahoo.co.jp/"],["중국바이두","https://news.baidu.com/"]];
window.RY_BREAKING_DATA = [["네이버속보","https://news.naver.com/main/list.naver?mode=LSD&mid=sec&sid1=001"],["연합뉴스[긴급]","https://www.yna.co.kr/theme/breaknews-history"],["연합뉴스[최신]","https://www.yna.co.kr/news"]];

/* 목차 아이콘 */
window.RY_NEWS_EMOJI = {"방송뉴스":"📺","일간지(보수)":"🏛️","일간지(중도)":"⚖️","일간지(진보)":"🌱","주간지":"📆","월간지":"🗓️","지역뉴스(남동)":"🧭","지역뉴스(남서)":"🧭","지역뉴스(중부)":"🧭","여론뉴스":"📊","법뉴스":"⚖️","종교뉴스":"🛐","미국잡지":"☕️","미국뉴스(보수)":"🦅","미국뉴스(중도)":"⚖️","미국뉴스(진보)":"🗽","영국뉴스(일반)":"💂","일본뉴스":"🏯","중국뉴스":"🐼","독일뉴스":"🏰","프랑스뉴스":"⚜️","러시아뉴스":"🪆","북한뉴스":"🧭","한인뉴스":"🌏","미국경제":"💵","유럽경제":"💶","아시아경제":"💴","한국경제":"🪎","증시 · 투자뉴스":"📈","경제전문주간지":"💼","부동산·세금·코인뉴스":"🏦","IT·AI뉴스":"🤖","산업뉴스":"🏭","과학뉴스":"🔬","환경 · 기후뉴스":"🌱","농업뉴스":"🌾","스포츠·연예뉴스":"🏟️","여행뉴스":"✈️","콘텐츠·OTT뉴스":"🎬","뷰티뉴스":"💄","건강뉴스":"🩺","게임뉴스":"🎮","음악뉴스":"🎵","영화뉴스":"🎭","펫뉴스":"🐾","패션뉴스":"👗","여성뉴스":"👩","인테리어뉴스":"🛋️","책뉴스":"📚","자전거뉴스":"🚲","오디오뉴스":"🎧","속보":"⚡","포털뉴스":"🌐","근동지역뉴스":"🕌","동남아시아권뉴스":"🪷"};
window.RY_FORUM_EMOJI = {"대형 종합포럼":"💬","시사·정치 포럼":"🗳️","이슈·유머 포럼":"😄","여성·생활·팬덤 포럼":"👩","직장인포럼":"💼","연애포럼":"❤️","주식포럼":"📈","코인포럼":"🪙","부동산포럼":"🏠","핫딜포럼":"🏷️","뷰티포럼":"💄","게임포럼":"🎮","동물포럼":"🐾","컴퓨터포럼":"💻","요리포럼":"🍳","영화포럼":"🎬","음악포럼":"🎵","만화포럼":"💬","독서포럼":"📚","사진포럼":"📷","오디오포럼":"🎧","키덜트포럼":"🧸","연예포럼":"⭐","축구포럼":"⚽","야구포럼":"⚾","농구포럼":"🏀","골프포럼":"⛳","자동차포럼":"🚗","자전거포럼":"🚲","낚시포럼":"🎣"};
