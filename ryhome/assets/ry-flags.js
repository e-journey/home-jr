/* ============================================================================
   Home v3.42 — 국기 이모지 Windows SVG 렌더링 헬퍼 ("국기 DB화") — v3.41 홍콩(HK)·스위스(CH), v3.42 이탈리아(IT) 추가, v3.48 북한(KP) 추가
   ----------------------------------------------------------------------------
   Windows Chrome/Edge는 국기 이모지(🇺🇸 등)를 2글자 영문 코드(US 등)로 표시한다.
   이 헬퍼는 flag-icons(4x3) SVG를 문서에 한 번만 심볼 스프라이트로 정의한 뒤,
   텍스트 노드 안의 국기 이모지를 SVG(<use>)로 바꿔 모든 OS에서 같은 국기를 보여 준다.
   사용법: 페이지 렌더 후 window.RY_FLAG_SWAP(element)
   ========================================================================== */
(function(){
  'use strict';
  var FLAGS = {
    US: {name: '미국', svg: '<path fill="#bd3d44" d="M0 0h640v480H0"/><path stroke="#fff" stroke-width="37" d="M0 55.3h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640"/><path fill="#192f5d" d="M0 0h364.8v258.5H0"/><marker id="ryf-us-us-a" markerHeight="30" markerWidth="30"><path fill="#fff" d="m14 0 9 27L0 10h28L5 27z"/></marker><path fill="none" marker-mid="url(#ryf-us-us-a)" d="m0 0 16 11h61 61 61 61 60L47 37h61 61 60 61L16 63h61 61 61 61 60L47 89h61 61 60 61L16 115h61 61 61 61 60L47 141h61 61 60 61L16 166h61 61 61 61 60L47 192h61 61 60 61L16 218h61 61 61 61 60z"/>'},
    CA: {name: '캐나다', svg: '<path fill="#fff" d="M150.1 0h339.7v480H150z"/><path fill="#d52b1e" d="M-19.7 0h169.8v480H-19.7zm509.5 0h169.8v480H489.9zM201 232l-13.3 4.4 61.4 54c4.7 13.7-1.6 17.8-5.6 25l66.6-8.4-1.6 67 13.9-.3-3.1-66.6 66.7 8c-4.1-8.7-7.8-13.3-4-27.2l61.3-51-10.7-4c-8.8-6.8 3.8-32.6 5.6-48.9 0 0-35.7 12.3-38 5.8l-9.2-17.5-32.6 35.8c-3.5.9-5-.5-5.9-3.5l15-74.8-23.8 13.4q-3.2 1.3-5.2-2.2l-23-46-23.6 47.8q-2.8 2.5-5 .7L264 130.8l13.7 74.1c-1.1 3-3.7 3.8-6.7 2.2l-31.2-35.3c-4 6.5-6.8 17.1-12.2 19.5s-23.5-4.5-35.6-7c4.2 14.8 17 39.6 9 47.7"/>'},
    GB: {name: '영국', svg: '<path fill="#012169" d="M0 0h640v480H0z"/><path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"/><path fill="#C8102E" d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"/><path fill="#FFF" d="M241 0v480h160V0zM0 160v160h640V160z"/><path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z"/>'},
    FR: {name: '프랑스', svg: '<path fill="#fff" d="M0 0h640v480H0z"/><path fill="#000091" d="M0 0h213.3v480H0z"/><path fill="#e1000f" d="M426.7 0H640v480H426.7z"/>'},
    DE: {name: '독일', svg: '<path fill="#fc0" d="M0 320h640v160H0z"/><path fill="#000001" d="M0 0h640v160H0z"/><path fill="red" d="M0 160h640v160H0z"/>'},
    RU: {name: '러시아', svg: '<path fill="#fff" d="M0 0h640v160H0z"/><path fill="#0039a6" d="M0 160h640v160H0z"/><path fill="#d52b1e" d="M0 320h640v160H0z"/>'},
    CN: {name: '중국', svg: '<defs><path id="ryf-cn-cn-a" fill="#ff0" d="M-.6.8 0-1 .6.8-1-.3h2z"/></defs><path fill="#ee1c25" d="M0 0h640v480H0z"/><use xlink:href="#ryf-cn-cn-a" width="30" height="20" transform="matrix(71.9991 0 0 72 120 120)"/><use xlink:href="#ryf-cn-cn-a" width="30" height="20" transform="matrix(-12.33562 -20.5871 20.58684 -12.33577 240.3 48)"/><use xlink:href="#ryf-cn-cn-a" width="30" height="20" transform="matrix(-3.38573 -23.75998 23.75968 -3.38578 288 95.8)"/><use xlink:href="#ryf-cn-cn-a" width="30" height="20" transform="matrix(6.5991 -23.0749 23.0746 6.59919 288 168)"/><use xlink:href="#ryf-cn-cn-a" width="30" height="20" transform="matrix(14.9991 -18.73557 18.73533 14.99929 240 216)"/>'},
    TW: {name: '대만', svg: '<clipPath id="ryf-tw-tw-a"><path d="M0 0h640v480H0z"/></clipPath><g clip-path="url(#ryf-tw-tw-a)"><path fill="red" d="M0 0h720v480H0z"/><path fill="#000095" d="M0 0h360v240H0z"/><g fill="#fff"><path d="m154 126.9-2.5 9.6 9.4 2.6-1.8-7.1zm46.9 5.1-1.8 7.1 9.4-2.6-2.5-9.6zm-41.8-24-5.1 5.1 1.9 6.9z"/><path d="m155.9 120-1.9 6.9 5.1 5.1z"/><path d="m154 113.1-6.9 6.9 6.9 6.9 1.9-6.9zm14 27.8 5.1 5.1 6.9-1.9zm18.9 5.1 9.6 2.5 2.6-9.4-7.1 1.8z"/><path d="m192 140.9 7.1-1.8 1.8-7.1zm-31.1-1.8 2.6 9.4 9.6-2.5-5.1-5.1zm19.1 5 6.9 1.9 5.1-5.1z"/><path d="m173.1 146 6.9 6.9 6.9-6.9-6.9-1.9zm-12.2-45.1-9.4 2.6 2.5 9.6 5.1-5.1zm-1.8 31.1 1.8 7.1 7.1 1.8zm45-12 1.9-6.9-5.1-5.1z"/><path d="m168 99.1-7.1 1.8-1.8 7.1zm32.9 8.9-1.8-7.1-7.1-1.8zm5.1 18.9 6.9-6.9-6.9-6.9-1.9 6.9z"/><path d="m200.9 108-8.9-8.9-12-3.2-12 3.2-8.9 8.9-3.2 12 3.2 12 8.9 8.9 12 3.2 12-3.2 8.9-8.9 3.2-12z"/><path d="m200.9 132 5.1-5.1-1.9-6.9zm5.1-18.9 2.5-9.6-9.4-2.6 1.8 7.1zm-6.9-12.2-2.6-9.4-9.6 2.5 5.1 5.1zm-26-6.9-9.6-2.5-2.6 9.4 7.1-1.8zm6.9 1.9-6.9-1.9-5.1 5.1z"/><path d="m186.9 94-6.9-6.9-6.9 6.9 6.9 1.9z"/><path d="m192 99.1-5.1-5.1-6.9 1.9zM173.1 146l-9.6 2.5 4.5 16.6 12-12.2zm-5.1 19.1 12 44.9 12-44.9-12-12.2zm-7.1-26-9.4-2.6-4.4 16.4 16.4-4.4z"/><path d="m147.1 152.9-12 45.1 32.9-32.9-4.5-16.6zm-12-20.9L102 165.1l45.1-12.2 4.4-16.4z"/><path d="m154 126.9-6.9-6.9-12 12 16.4 4.5zm0-13.8-2.5-9.6-16.4 4.5 12 12z"/><path d="M135.1 108 90 120l45.1 12 12-12zm90 24-16.6 4.5 4.4 16.4 45.1 12.2z"/><path d="m199.1 139.1-2.6 9.4 16.4 4.4-4.4-16.4zm-12.2 6.9-6.9 6.9 12 12.2 4.5-16.6zm19.1-19.1 2.5 9.6 16.6-4.5-12.2-12z"/><path d="m192 165.1 33.1 32.9-12.2-45.1-16.4-4.4zm7.1-64.2 9.4 2.6 4.4-16.4-16.4 4.4z"/><path d="M225.1 108 258 75.1l-45.1 12-4.4 16.4zm-12.2-20.9L225.1 42 192 75.1l4.5 16.4zm12.2 44.9 44.9-12-44.9-12-12.2 12z"/><path d="m206 113.1 6.9 6.9 12.2-12-16.6-4.5zm-38-38L135.1 42l12 45.1 16.4 4.4z"/><path d="m160.9 100.9 2.6-9.4-16.4-4.4 4.4 16.4z"/><path d="m147.1 87.1-45.1-12 33.1 32.9 16.4-4.5zm39.8 6.9 9.6-2.5-4.5-16.4-12 12z"/><path d="M192 75.1 180 30l-12 45.1 12 12z"/><path d="m173.1 94 6.9-6.9-12-12-4.5 16.4z"/></g><circle cx="180" cy="120" r="51.1" fill="#000095"/><circle cx="180" cy="120" r="45.1" fill="#fff"/></g>'},
    JP: {name: '일본', svg: '<defs><clipPath id="ryf-jp-jp-a"><path fill-opacity=".7" d="M-88 32h640v480H-88z"/></clipPath></defs><g fill-rule="evenodd" stroke-width="1pt" clip-path="url(#ryf-jp-jp-a)" transform="translate(88 -32)"><path fill="#fff" d="M-128 32h720v480h-720z"/><circle cx="523.1" cy="344.1" r="194.9" fill="#bc002d" transform="translate(-168.4 8.6)scale(.76554)"/></g>'},
    IN: {name: '인도', svg: '<path fill="#f93" d="M0 0h640v160H0z"/><path fill="#fff" d="M0 160h640v160H0z"/><path fill="#128807" d="M0 320h640v160H0z"/><g transform="matrix(3.2 0 0 3.2 320 240)"><circle r="20" fill="#008"/><circle r="17.5" fill="#fff"/><circle r="3.5" fill="#008"/><g id="ryf-in-in-d"><g id="ryf-in-in-c"><g id="ryf-in-in-b"><g id="ryf-in-in-a" fill="#008"><circle r=".9" transform="rotate(7.5 -8.8 133.5)"/><path d="M0 17.5.6 7 0 2l-.6 5z"/></g><use xlink:href="#ryf-in-in-a" width="100%" height="100%" transform="rotate(15)"/></g><use xlink:href="#ryf-in-in-b" width="100%" height="100%" transform="rotate(30)"/></g><use xlink:href="#ryf-in-in-c" width="100%" height="100%" transform="rotate(60)"/></g><use xlink:href="#ryf-in-in-d" width="100%" height="100%" transform="rotate(120)"/><use xlink:href="#ryf-in-in-d" width="100%" height="100%" transform="rotate(-120)"/></g>'},
    ID: {name: '인도네시아', svg: '<path fill="#e70011" d="M0 0h640v240H0Z"/><path fill="#fff" d="M0 240h640v240H0Z"/>'},
    SG: {name: '싱가포르', svg: '<defs><clipPath id="ryf-sg-sg-a"><path fill-opacity=".7" d="M0 0h640v480H0z"/></clipPath></defs><g fill-rule="evenodd" clip-path="url(#ryf-sg-sg-a)"><path fill="#fff" d="M-20 0h720v480H-20z"/><path fill="#df0000" d="M-20 0h720v240H-20z"/><path fill="#fff" d="M146 40.2a84.4 84.4 0 0 0 .8 165.2 86 86 0 0 1-106.6-59 86 86 0 0 1 59-106c16-4.6 30.8-4.7 46.9-.2z"/><path fill="#fff" d="m133 110 4.9 15-13-9.2-12.8 9.4 4.7-15.2-12.8-9.3 15.9-.2 5-15 5 15h15.8zm17.5 52 5 15.1-13-9.2-12.9 9.3 4.8-15.1-12.8-9.4 15.9-.1 4.9-15.1 5 15h16zm58.5-.4 4.9 15.2-13-9.3-12.8 9.3 4.7-15.1-12.8-9.3 15.9-.2 5-15 5 15h15.8zm17.4-51.6 4.9 15.1-13-9.2-12.8 9.3 4.8-15.1-12.9-9.4 16-.1 4.8-15.1 5 15h16zm-46.3-34.3 5 15.2-13-9.3-12.9 9.4 4.8-15.2-12.8-9.4 15.8-.1 5-15.1 5 15h16z"/></g>'},
    TH: {name: '태국', svg: '<g fill-rule="evenodd"><path fill="#f4f5f8" d="M0 0h640v480H0z"/><path fill="#2d2a4a" d="M0 162.5h640v160H0z"/><path fill="#a51931" d="M0 0h640v82.5H0zm0 400h640v80H0z"/></g>'},
    VN: {name: '베트남', svg: '<defs><clipPath id="ryf-vn-vn-a"><path fill-opacity=".7" d="M-85.3 0h682.6v512H-85.3z"/></clipPath></defs><g fill-rule="evenodd" clip-path="url(#ryf-vn-vn-a)" transform="translate(80)scale(.9375)"><path fill="#da251d" d="M-128 0h768v512h-768z"/><path fill="#ff0" d="M349.6 381 260 314.3l-89 67.3L204 272l-89-67.7 110.1-1 34.2-109.4L294 203l110.1.1-88.5 68.4 33.9 109.6z"/></g>'},
    PH: {name: '필리핀', svg: '<path fill="#0038a8" d="M0 0h640v240H0z"/><path fill="#ce1126" d="M0 240h640v240H0z"/><path fill="#fff" d="M415.7 240 0 480V0"/><path fill="#fcd116" d="M26.7 42.4 41 55l16.6-9.2-7.4 17.5 14 13-19-1.6-8.1 17.2-4.3-18.5L14 71l16.3-10zm323.8 172.3.4 19 18 6.3-18 6.2-.4 19-11.5-15.1-18.2 5.5 10.8-15.6-10.8-15.6 18.2 5.5zM37.2 388.1l8 17.2 19-1.6-13.9 13 7.4 17.5-16.6-9.1-14.4 12.4 3.6-18.7L14 409l18.9-2.4zm114.2-249-6.2 6.2 3.1 47-3 .3-5.7-42.9-5.1 5 7.6 38.4a48 48 0 0 0-17.2 7.1l-21.7-32.4H96l26.4 34.3-2.4 2-31.1-35.5h-8.8v8.8l35.4 31-2 2.5-34.3-26.3v7.1l32.5 21.7q-5.2 7.8-7.1 17.2L66.3 223l-5.1 5 42.9 5.7q-.3 1.6-.3 3.1l-47-3-6.2 6.2 6.2 6.2 47-3.1.3 3.1-42.9 5.7 5 5 38.4-7.6a48 48 0 0 0 7.1 17.2l-32.5 21.7v7.2l34.3-26.3 2 2.4-35.4 31v8.8H89l31-35.4 2.5 2L96 312.2h7.2l21.7-32.5q7.8 5.2 17.2 7.1l-7.6 38.4 5 5 5.7-42.9q1.5.3 3.1.3l-3 47 6.1 6.2 6.3-6.2-3.1-47 3-.3 5.7 43 5.1-5.1-7.6-38.4a48 48 0 0 0 17.2-7.1l21.7 32.5h7.2l-26.4-34.3 2.4-2 31.1 35.4h8.8v-8.8l-35.4-31 2-2.4 34.3 26.3v-7.2l-32.5-21.7q5.2-7.8 7.1-17.2l38.3 7.6 5.1-5-42.9-5.7q.3-1.5.3-3.1l47 3 6.2-6.1-6.2-6.2-47 3-.3-3 42.9-5.7-5-5-38.4 7.5a48 48 0 0 0-7.1-17.2l32.5-21.7v-7.1l-34.3 26.3-2-2.4 35.4-31v-8.9H214l-31 35.5-2.5-2 26.4-34.3h-7.2L178 200.2q-7.8-5.2-17.2-7.1l7.6-38.3-5-5-5.7 42.8-3.1-.3 3-47z"/>'},
    MY: {name: '말레이시아', svg: '<g clip-path="url(#ryf-my-my-a)"><path fill="#C00" d="M0 0h640v480H0z"/><path fill="#C00" d="M0 0h640v34.3H0z"/><path fill="#fff" d="M0 34.3h640v34.3H0z"/><path fill="#C00" d="M0 68.6h640v34.3H0z"/><path fill="#fff" d="M0 102.9h640V137H0z"/><path fill="#C00" d="M0 137.1h640v34.3H0z"/><path fill="#fff" d="M0 171.4h640v34.3H0z"/><path fill="#C00" d="M0 205.7h640V240H0z"/><path fill="#fff" d="M0 240h640v34.3H0z"/><path fill="#C00" d="M0 274.3h640v34.3H0z"/><path fill="#fff" d="M0 308.6h640v34.3H0z"/><path fill="#C00" d="M0 342.9h640V377H0z"/><path fill="#fff" d="M0 377.1h640v34.3H0z"/><path fill="#C00" d="M0 411.4h640v34.3H0z"/><path fill="#fff" d="M0 445.7h640V480H0z"/><path fill="#006" d="M0 .5h320v274.3H0z"/><path fill="#FC0" d="m207.5 73.8 6 40.7 23-34-12.4 39.2 35.5-20.8-28.1 30 41-3.2-38.3 14.8 38.3 14.8-41-3.2 28.1 30-35.5-20.8 12.3 39.3-23-34.1-6 40.7-5.9-40.7-23 34 12.4-39.2-35.5 20.8 28-30-41 3.2 38.4-14.8-38.3-14.8 41 3.2-28.1-30 35.5 20.8-12.4-39.3 23 34.1zm-33.3 1.7a71 71 0 0 0-100 65 71 71 0 0 0 100 65 80 80 0 0 1-83.2 6.2 80 80 0 0 1-43.4-71.2 80 80 0 0 1 126.6-65"/></g><defs><clipPath id="ryf-my-my-a"><path fill="#fff" d="M0 0h640v480H0z"/></clipPath></defs>'},
    AU: {name: '호주', svg: '<path fill="#00008B" d="M0 0h640v480H0z"/><path fill="#fff" d="m37.5 0 122 90.5L281 0h39v31l-120 89.5 120 89V240h-40l-120-89.5L40.5 240H0v-30l119.5-89L0 32V0z"/><path fill="red" d="M212 140.5 320 220v20l-135.5-99.5zm-92 10 3 17.5-96 72H0zM320 0v1.5l-124.5 94 1-22L295 0zM0 0l119.5 88h-30L0 21z"/><path fill="#fff" d="M120.5 0v240h80V0zM0 80v80h320V80z"/><path fill="red" d="M0 96.5v48h320v-48zM136.5 0v240h48V0z"/><path fill="#fff" d="m527 396.7-20.5 2.6 2.2 20.5-14.8-14.4-14.7 14.5 2-20.5-20.5-2.4 17.3-11.2-10.9-17.5 19.6 6.5 6.9-19.5 7.1 19.4 19.5-6.7-10.7 17.6zm-3.7-117.2 2.7-13-9.8-9 13.2-1.5 5.5-12.1 5.5 12.1 13.2 1.5-9.8 9 2.7 13-11.6-6.6zm-104.1-60-20.3 2.2 1.8 20.3-14.4-14.5-14.8 14.1 2.4-20.3-20.2-2.7 17.3-10.8-10.5-17.5 19.3 6.8L387 178l6.7 19.3 19.4-6.3-10.9 17.3 17.1 11.2ZM623 186.7l-20.9 2.7 2.3 20.9-15.1-14.7-15 14.8 2.1-21-20.9-2.4 17.7-11.5-11.1-17.9 20 6.7 7-19.8 7.2 19.8 19.9-6.9-11 18zm-96.1-83.5-20.7 2.3 1.9 20.8-14.7-14.8-15.1 14.4 2.4-20.7-20.7-2.8 17.7-11L467 73.5l19.7 6.9 7.3-19.5 6.8 19.7 19.8-6.5-11.1 17.6zM234 385.7l-45.8 5.4 4.6 45.9-32.8-32.4-33 32.2 4.9-45.9-45.8-5.8 38.9-24.8-24-39.4 43.6 15 15.8-43.4 15.5 43.5 43.7-14.7-24.3 39.2 38.8 25.1Z"/>'},
    KR: {name: '대한민국', svg: '<defs><clipPath id="ryf-kr-kr-a"><path fill-opacity=".7" d="M-95.8-.4h682.7v512H-95.8z"/></clipPath></defs><g fill-rule="evenodd" clip-path="url(#ryf-kr-kr-a)" transform="translate(89.8 .4)scale(.9375)"><path fill="#fff" d="M-95.8-.4H587v512H-95.8Z"/><g transform="rotate(-56.3 361.6 -101.3)scale(10.66667)"><g id="ryf-kr-kr-c"><path id="ryf-kr-kr-b" fill="#000001" d="M-6-26H6v2H-6Zm0 3H6v2H-6Zm0 3H6v2H-6Z"/><use xlink:href="#ryf-kr-kr-b" width="100%" height="100%" y="44"/></g><path stroke="#fff" d="M0 17v10"/><path fill="#cd2e3a" d="M0-12a12 12 0 0 1 0 24Z"/><path fill="#0047a0" d="M0-12a12 12 0 0 0 0 24A6 6 0 0 0 0 0Z"/><circle cy="-6" r="6" fill="#cd2e3a"/></g><g transform="rotate(-123.7 191.2 62.2)scale(10.66667)"><use xlink:href="#ryf-kr-kr-c" width="100%" height="100%"/><path stroke="#fff" d="M0-23.5v3M0 17v3.5m0 3v3"/></g></g>'},
    IL: {name: '이스라엘', svg: '<defs><clipPath id="ryf-il-il-a"><path fill-opacity=".7" d="M-87.6 0H595v512H-87.6z"/></clipPath></defs><g fill-rule="evenodd" clip-path="url(#ryf-il-il-a)" transform="translate(82.1)scale(.94)"><path fill="#fff" d="M619.4 512H-112V0h731.4z"/><path fill="#0038b8" d="M619.4 115.2H-112V48h731.4zm0 350.5H-112v-67.2h731.4zm-483-275 110.1 191.6L359 191.6z"/><path fill="#fff" d="m225.8 317.8 20.9 35.5 21.4-35.3z"/><path fill="#0038b8" d="M136 320.6 246.2 129l112.4 190.8z"/><path fill="#fff" d="m225.8 191.6 20.9-35.5 21.4 35.4zM182 271.1l-21.7 36 41-.1-19.3-36zm-21.3-66.5 41.2.3-19.8 36.3zm151.2 67 20.9 35.5-41.7-.5zm20.5-67-41.2.3 19.8 36.3zm-114.3 0L189.7 256l28.8 50.3 52.8 1.2 32-51.5-29.6-52z"/></g>'},
    TR: {name: '튀르키예', svg: '<g fill-rule="evenodd"><path fill="#e30a17" d="M0 0h640v480H0z"/><path fill="#fff" d="M407 247.5c0 66.2-54.6 119.9-122 119.9s-122-53.7-122-120 54.6-119.8 122-119.8 122 53.7 122 119.9"/><path fill="#e30a17" d="M413 247.5c0 53-43.6 95.9-97.5 95.9s-97.6-43-97.6-96 43.7-95.8 97.6-95.8 97.6 42.9 97.6 95.9z"/><path fill="#fff" d="m430.7 191.5-1 44.3-41.3 11.2 40.8 14.5-1 40.7 26.5-31.8 40.2 14-23.2-34.1 28.3-33.9-43.5 12-25.8-37z"/></g>'},
    QA: {name: '카타르', svg: '<path fill="#8d1b3d" d="M0 0h640v480H0z"/><path fill="#fff" d="M0 0v480h158.4l97.8-26.7-97.8-26.6 97.7-26.7-97.7-26.7 97.7-26.6-97.7-26.7 97.8-26.7-97.8-26.6 97.7-26.7-97.7-26.7 97.7-26.6-97.7-26.7 97.8-26.7-97.8-26.6L256.1 80l-97.7-26.7 97.8-26.6L158.3 0z"/>'},
    EU: {name: '유럽연합', svg: '<defs><g id="ryf-eu-eu-d"><g id="ryf-eu-eu-b"><path id="ryf-eu-eu-a" d="m0-1-.3 1 .5.1z"/><use xlink:href="#ryf-eu-eu-a" transform="scale(-1 1)"/></g><g id="ryf-eu-eu-c"><use xlink:href="#ryf-eu-eu-b" transform="rotate(72)"/><use xlink:href="#ryf-eu-eu-b" transform="rotate(144)"/></g><use xlink:href="#ryf-eu-eu-c" transform="scale(-1 1)"/></g></defs><path fill="#039" d="M0 0h640v480H0z"/><g fill="#fc0" transform="translate(320 242.3)scale(23.7037)"><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" y="-6"/><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" y="6"/><g id="ryf-eu-eu-e"><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" x="-6"/><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" transform="rotate(-144 -2.3 -2.1)"/><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" transform="rotate(144 -2.1 -2.3)"/><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" transform="rotate(72 -4.7 -2)"/><use xlink:href="#ryf-eu-eu-d" width="100%" height="100%" transform="rotate(72 -5 .5)"/></g><use xlink:href="#ryf-eu-eu-e" width="100%" height="100%" transform="scale(-1 1)"/></g>'},
    HK: {name: '홍콩', svg: '<path fill="#EC1B2E" d="M0 0h640v480H0"/><path id="ryf-hk-hk-a" fill="#fff" d="M346.3 103.1C267 98 230.6 201.9 305.6 240.3c-26-22.4-20.6-55.3-10.1-72.4l1.9 1.1c-13.8 23.5-11.2 52.7 11.1 71-12.7-12.3-9.5-39 12.1-48.9s23.6-39.3 16.4-49.1q-14.7-25.6 9.3-38.9M307.9 164l-4.7 7.4-1.8-8.6-8.6-2.3 7.8-4.3-.6-8.9 6.5 6.1 8.3-3.3-3.7 8.1 5.6 6.8z"/><use xlink:href="#ryf-hk-hk-a" transform="rotate(72 312.5 243.5)"/><use xlink:href="#ryf-hk-hk-a" transform="rotate(144 312.5 243.5)"/><use xlink:href="#ryf-hk-hk-a" transform="rotate(216 312.5 243.5)"/><use xlink:href="#ryf-hk-hk-a" transform="rotate(288 312.5 243.5)"/>'},
    CH: {name: '스위스', svg: '<g fill-rule="evenodd" stroke-width="1pt"><path fill="red" d="M0 0h640v480H0z"/><g fill="#fff"><path d="M170 195h300v90H170z"/><path d="M275 90h90v300h-90z"/></g></g>'},
    IT: {name: '이탈리아', svg: '<g fill-rule="evenodd" stroke-width="1pt"><path fill="#fff" d="M0 0h640v480H0z"/><path fill="#009246" d="M0 0h213.3v480H0z"/><path fill="#ce2b37" d="M426.7 0H640v480H426.7z"/></g>'},
    KP: {name: '북한', svg: '<defs><clipPath id="ryf-kp-kp-a"><path fill-opacity=".7" d="M5 .1h682.6V512H5.1z"/></clipPath></defs><g fill-rule="evenodd" clip-path="url(#ryf-kp-kp-a)" transform="translate(-4.8 -.1)scale(.93768)"><path fill="#fff" stroke="#000" d="M776 511.5H-76V.5h852z"/><path fill="#3e5698" d="M776 419H-76v92.5h852z"/><path fill="#c60000" d="M776 397.6H-76V114.4h852z"/><path fill="#3e5698" d="M776 .6H-76V93h852z"/><path fill="#fff" d="M328.5 256c0 63.5-53 115-118.6 115S91.3 319.5 91.3 256s53-114.8 118.6-114.8c65.5 0 118.6 51.4 118.6 114.9z"/><path fill="#c40000" d="m175.8 270.6-57-40.7 71-.2 22.7-66.4 21.1 66.1 71-.4-57.9 41.2 21.3 66.1-57-40.7-58 41.3z"/></g>'},
  };

  var SPRITE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">';
  var spriteDone = false;

  function ensureSprite(){
    if(spriteDone) return;
    spriteDone = true;
    if(document.getElementById('ryFlagSprite')) return;
    var html = SPRITE_SVG;
    Object.keys(FLAGS).forEach(function(code){
      html += '<symbol id="ryf-' + code + '" viewBox="0 0 640 480">' + FLAGS[code].svg + '</symbol>';
    });
    html += '</svg>';
    var holder = document.createElement('div');
    holder.id = 'ryFlagSprite';
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    holder.innerHTML = html;
    (document.body || document.documentElement).appendChild(holder);
  }

  function codeOf(pair){
    try{
      var cps = Array.from(pair).map(function(ch){ return ch.codePointAt(0); });
      if(cps.length !== 2) return '';
      if(cps[0] < 0x1F1E6 || cps[0] > 0x1F1FF || cps[1] < 0x1F1E6 || cps[1] > 0x1F1FF) return '';
      return String.fromCharCode(65 + cps[0] - 0x1F1E6) + String.fromCharCode(65 + cps[1] - 0x1F1E6);
    }catch(e){ return ''; }
  }

  function makeFlagSvg(code){
    var info = FLAGS[code];
    if(!info) return null;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'ry-flag');
    svg.setAttribute('viewBox', '0 0 640 480');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', info.name + ' 국기');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#ryf-' + code);
    use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#ryf-' + code);
    svg.appendChild(use);
    return svg;
  }

  var FLAG_RE = /([\u{1F1E6}-\u{1F1FF}]{2})/gu;

  function swap(root){
    if(!root || !document.body) return;
    ensureSprite();
    var accepted = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while((node = walker.nextNode())){
      var v = node.nodeValue || '';
      if(!v) continue;
      FLAG_RE.lastIndex = 0;
      if(FLAG_RE.test(v)) accepted.push(node);
    }
    accepted.forEach(function(textNode){
      var text = textNode.nodeValue;
      var frag = document.createDocumentFragment();
      var last = 0, changed = false, m;
      FLAG_RE.lastIndex = 0;
      while((m = FLAG_RE.exec(text))){
        var code = codeOf(m[1]);
        var svg = code ? makeFlagSvg(code) : null;
        if(!svg) continue;
        if(m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        frag.appendChild(svg);
        last = m.index + m[0].length;
        changed = true;
      }
      if(!changed) return;
      if(last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      if(textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  window.RY_FLAG_SWAP = swap;
  window.RY_FLAGS = FLAGS;
})();

