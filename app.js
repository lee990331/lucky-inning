'use strict';
const teams = [
  {name:'KIA 타이거즈',color:'#bb2434',trait:'뜨거운 승부사',reason:'결정적인 순간에 더 뜨거워지는 당신. 호랑이처럼 당당한 이미지의 KIA와 함께라면, 마지막 아웃까지 응원의 온도가 식지 않을 거예요.'},
  {name:'삼성 라이온즈',color:'#2459a5',trait:'믿음직한 응원 리더',reason:'한 번 마음을 주면 오래 지키는 당신. 사자의 묵직한 이미지가 어울리는 삼성과, 시간이 쌓일수록 단단해지는 팬심을 만들어보세요.'},
  {name:'LG 트윈스',color:'#a72c58',trait:'함께할 때 빛나는 팬',reason:'기쁨을 나눌 때 두 배로 행복해지는 당신. 쌍둥이라는 이름의 LG처럼, 함께 목청 높일 응원 친구가 있으면 야구가 더 즐거워질 거예요.'},
  {name:'두산 베어스',color:'#20314d',trait:'끝까지 믿는 뚝심파',reason:'쉽게 포기하지 않고 묵묵히 기다릴 줄 아는 당신. 곰의 든든한 이미지가 어울리는 두산과 함께, 끝까지 믿는 응원의 매력을 찾아보세요.'},
  {name:'롯데 자이언츠',color:'#427a92',trait:'낭만 가득한 열정파',reason:'결과만큼 그날의 분위기와 추억을 사랑하는 당신. 거인이라는 이름의 롯데와, 크게 웃고 크게 응원하는 나만의 야구 낭만을 만들어보세요.'},
  {name:'한화 이글스',color:'#df672d',trait:'희망을 놓지 않는 팬',reason:'어떤 날에도 다음 기회를 기대하는 당신. 독수리의 날갯짓을 떠올리게 하는 한화와, 매 이닝 새롭게 시작하는 설렘을 나눠보세요.'},
  {name:'SSG 랜더스',color:'#bf3438',trait:'새로운 즐거움 탐험가',reason:'익숙한 일상에서도 새로운 재미를 찾아내는 당신. 착륙과 새로운 시작을 떠올리게 하는 랜더스라는 이름처럼, 새로운 응원 루틴이 잘 어울려요.'},
  {name:'KT 위즈',color:'#383c3d',trait:'반전을 즐기는 마법사',reason:'예상 밖의 순간에 더 설레는 당신. 마법사를 뜻하는 위즈의 이름처럼, 야구가 보여주는 뜻밖의 반전이 당신의 팬심을 깨울 거예요.'},
  {name:'NC 다이노스',color:'#427e9c',trait:'호기심 많은 모험가',reason:'작은 발견에도 눈이 반짝이는 당신. 공룡이라는 상상력 가득한 이름의 NC와, 새로운 선수와 응원 문화를 알아가는 즐거움을 만나보세요.'},
  {name:'키움 히어로즈',color:'#80294c',trait:'나만의 영웅을 찾는 팬',reason:'화려한 순간 뒤의 노력까지 알아보는 당신. 히어로즈라는 이름처럼, 자신만의 영웅을 발견하고 성장의 순간을 응원하는 즐거움이 잘 맞아요.'}
];
// [아이콘 이름, 아이템, 설명] — 아이콘은 아래 ICONS의 선 그림
const items = [
  ['cap','오래된 야구 모자','함께한 시간이 행운이 되는 날. 가장 아끼는 모자를 꺼내보세요.'],
  ['ball','작은 야구공','손 안의 작은 공처럼, 작은 기대가 큰 기쁨이 되는 날이에요.'],
  ['ticket','간직한 경기 티켓','좋았던 기억을 꺼내보세요. 설렜던 그날의 기운이 오늘도 함께해요.'],
  ['scarf','응원 머플러','당신의 응원에 온기를 더해보세요. 익숙한 물건이 든든한 힘이 돼요.'],
  ['cup','나만의 텀블러','잠깐의 여유가 행운을 불러요. 시원한 한 모금과 함께 응원해보세요.'],
  ['glove','길들인 글러브','오래 손에 맞춰 온 것이 오늘의 힘이 돼요. 익숙함을 믿어보세요.'],
  ['stick','응원 짝짝이','박수 소리에 힘을 담아보세요. 오늘은 옆 사람과 함께 신나게 응원해보세요.']
];
// 좌석 이름마다 고유한 색과 이미지가 연결된다. 테이블석은 테이블을 표시한다.
const seats = [
  {key:'cheer-orange',name:'오렌지 응원석',color:'#ff922e'},
  {key:'first-blue',name:'블루 1루석',color:'#249fe8'},
  {key:'third-red',name:'레드 3루석',color:'#f52024'},
  {key:'outfield-green',name:'그린 외야석',color:'#38b65b'},
  {key:'table',name:'테이블석',color:'#7d858b'}
];
const seatImg=(key,size='xs')=>'assets/seats/'+(size?size+'/':'')+key+'.png';
const seatIcon=key=>key==='table'?'table':'seat';
const seatColor=key=>seats.find(s=>s.key===key)?.color||'#b3262b';
// 행운의 음식: 야구장 먹거리 [이미지 key, 이름, 이미지가 없을 때 대신 보일 이모지]
const foods = [
  ['chicken','치킨','🍗'],['tteokbokki','떡볶이','🌶️'],['hotdog','핫도그','🌭'],['nachos','나초','🧀'],
  ['churros','츄러스','🥖'],['popcorn','팝콘','🍿'],['slush','슬러시','🥤'],['gimbap','김밥','🍙']
];
// 3D 이미지: assets/items|foods/(원본|sm|xs)/<key>.png. 파일이 없으면 아이템은 선 아이콘, 음식은 이모지로 대신한다.
// 티켓 칸은 70px 안팎으로 보이므로 160px(xs)로 충분하다. 저장 이미지는 원본(size '')을 쓴다.
const itemImg=(k,size='xs')=>'assets/items/'+(size?size+'/':'')+k+'.png';
const foodImg=(k,size='xs')=>'assets/foods/'+(size?size+'/':'')+k+'.png';
// 점수대 다섯 단계 × 문구 일곱 개(뒤 4개는 Codex 작성, 2026-11-07). 같은 날 같은 사람에게는 같은 문구가 나온다.
// [대괄호] 부분은 티켓에서 빨간색으로 강조된다. chars: 그 점수대에 나오는 캐릭터 번호(assets/characters).
const tiers = [
  {min:90,chars:['11','03'],lines:[
    ['기분 좋은 [안타]가 찾아올 하루','작은 기대가 큰 기쁨으로 돌아오는 날이에요. 오늘은 평소보다 조금 더 크게 응원해 보세요.'],
    ['[홈런] 같은 하루가 기다려요','마음먹었던 일이 시원하게 뻗어 나가는 날. 미뤄 둔 직관 약속을 잡아도 좋아요.'],
    ['오늘의 [MVP]는 당신','당신의 응원이 분위기를 바꾸는 날이에요. 처음 보는 옆자리 팬과도 금방 친해질 거예요.'],
    ['기다리던 기회에 [끝내기 안타] 치는 날','차곡차곡 쌓아 온 마음이 좋은 순간을 만나요. 망설였던 일이 있다면 오늘은 한 번 손을 뻗어 보세요.'],
    ['설레는 하루의 [선발 라인업]은 당신','좋아하는 일을 먼저 골라도 좋은 날이에요. 당신다운 선택이 주변에도 기분 좋은 활력을 전해요.'],
    ['반가운 소식이 [만루]로 들어오는 날','작은 즐거움이 하나둘 모여 하루를 채워요. 함께 기뻐할 사람에게 먼저 소식을 건네 보세요.'],
    ['당신의 한 걸음이 [결승타]가 되는 날','평소처럼 해 온 일이 뜻밖의 빛을 발할 수 있어요. 오늘의 자신을 믿고 한 걸음 더 나아가 보세요.']]},
  {min:80,chars:['01','02'],lines:[
    ['[첫 응원가]는 자신 있게','좋아하는 선수의 응원가를 한 번 더 불러봐요. 목소리만큼 기운도 커지는 날이에요.'],
    ['[출루율] 높은 하루','무리하지 않아도 기회가 먼저 찾아와요. 들어온 공을 침착하게 골라 보세요.'],
    ['든든한 [수비]가 받쳐 주는 날','주변 사람들이 당신 편이 되어 주는 날. 고맙다는 말을 한 번 더 해 보세요.'],
    ['작은 용기가 기분 좋은 [출루]가 돼요','먼저 인사를 건네거나 미뤄 둔 연락을 해 보세요. 가벼운 시작이 반가운 대화로 이어질 수 있어요.'],
    ['함께할수록 호흡이 맞는 [키스톤 콤비]','혼자 고민하던 일도 나누면 한결 쉬워져요. 오늘은 믿음직한 사람과 서로의 수비 범위를 채워 보세요.'],
    ['익숙한 하루에도 [장타]가 숨어 있어요','늘 지나치던 곳에서 작은 즐거움을 찾아보세요. 평소 좋아하던 일을 조금 다르게 즐겨도 좋아요.'],
    ['좋은 흐름을 이어 가는 [연속 안타]의 날','잘 풀리는 일부터 차근차근 이어 가세요. 작은 성공을 스스로 칭찬하면 다음 걸음도 가벼워져요.']]},
  {min:70,chars:['09','07'],lines:[
    ['나만의 [페이스]로 가는 날','편안한 마음으로 보내는 시간도 멋진 한 이닝이에요.'],
    ['[볼카운트]를 길게 끌어 보는 날','서두르지 않을수록 좋은 공이 들어와요. 결정은 조금 천천히 내려도 괜찮아요.'],
    ['벤치에서 [흐름]을 읽는 날','한 발 물러나 지켜보면 보이는 게 많아요. 오늘은 관찰이 가장 큰 무기예요.'],
    ['좋은 공을 골라내는 [선구안]이 필요한 날','모든 기회에 바로 움직일 필요는 없어요. 지금 내게 맞는 공 하나를 천천히 골라 보세요.'],
    ['내 자리에서 차근차근 [수비 위치]를 잡아요','평소의 루틴을 지키는 것만으로도 충분해요. 작은 정리 하나가 오후의 마음을 편하게 해 줄 거예요.'],
    ['한 번 쉬어 가도 괜찮은 [이닝 교대]','하던 일을 잠시 내려놓고 주변을 둘러보세요. 짧은 산책이나 좋아하는 음악이 다음 흐름을 열어 줘요.'],
    ['서두르지 않고 [중계 플레이]로 이어 가요','오늘 할 일은 한 번에 끝내기보다 나눠서 해 보세요. 한 단계씩 넘기다 보면 어느새 멀리 와 있을 거예요.']]},
  {min:60,chars:['08','14','16'],lines:[
    ['천천히 [몸을 풀어도] 괜찮은 날','시작이 조금 느려도 경기는 길어요. 따뜻한 음료로 하루를 열어 보세요.'],
    ['[우천 지연] 같은 하루','잠깐 멈추는 시간도 경기의 일부예요. 쉬는 동안 다음 이닝을 준비해요.'],
    ['[번트]로 한 점을 만드는 날','큰 한 방보다 작은 한 걸음이 잘 맞는 날이에요.'],
    ['오늘은 여유 있게 [캐치볼]부터 시작해요','처음부터 힘껏 달리지 않아도 괜찮아요. 익숙하고 쉬운 일 하나로 몸과 마음을 천천히 깨워 보세요.'],
    ['조금 까다로운 공은 [파울]로 넘겨도 돼요','바로 답하기 어려운 부탁에는 생각할 시간을 가져요. 오늘은 내 여유를 지키는 선택도 좋은 수비예요.'],
    ['잠시 [타임]을 불러도 흐름은 이어져요','집중이 잘 안 된다면 물 한 잔과 함께 쉬어 가세요. 잠깐의 멈춤이 남은 하루의 부담을 덜어 줄 수 있어요.'],
    ['작은 준비가 든든해지는 [불펜]의 하루','당장 눈에 띄는 결과가 없어도 준비는 쌓이고 있어요. 오늘은 내일의 나를 위해 한 가지만 챙겨 보세요.']]},
  {min:0,chars:['15','05'],lines:[
    ['오늘은 [응원석]에서 쉬어 가요','결과보다 함께 있는 시간에 집중해 보세요. 그것만으로도 충분한 하루예요.'],
    ['[9회]까지는 아직 멀었어요','지금이 조금 아쉬워도 경기는 끝나지 않았어요. 내일의 이닝이 또 있어요.'],
    ['[더그아웃]에서 재정비하는 날','오늘은 일찍 쉬고 컨디션을 챙겨요. 회복도 실력이에요.'],
    ['오늘은 부담 내려놓고 [벤치]에서 숨 골라요','모든 순간에 힘을 내야 하는 건 아니에요. 편한 자리에서 쉬며 나에게 필요한 것을 먼저 살펴보세요.'],
    ['아쉬운 한 타석 뒤에도 [다음 타석]은 와요','마음처럼 되지 않은 일 하나로 하루 전체를 판단하지 마세요. 오늘 해낸 작은 일도 분명히 남아 있어요.'],
    ['힘든 공은 혼자 말고 [포수]와 상의해요','버겁게 느껴지는 일은 믿는 사람에게 이야기해 보세요. 답을 찾지 못해도 누군가 들어 주는 것만으로 한결 가벼워져요.'],
    ['오늘의 [휴식일]도 긴 시즌의 일부예요','일찍 쉬거나 약속을 줄여도 괜찮아요. 잘 먹고 편히 쉬는 시간이 다음 이닝의 힘이 되어 줄 거예요.']]}
];
// 캐릭터 이미지 3단계: sm(336px, 티켓 168px 표시용) / xs(160px, 96px 이하 작은 표시) / 원본(1254px, 저장 이미지용)
const CHAR_ROOT='assets/characters/';
// 다이어리 "그날의 기분"에서 고르는 캐릭터 16종(번호, 이름). 선택판은 가벼운 160px 이미지(xs)를 쓴다.
const FACES=[['01','인사'],['02','응원'],['03','승리'],['04','하트'],['05','아쉬움'],['06','놀람'],['07','감사'],['08','휴식'],['09','파이팅'],['10','화남'],['11','행운'],['12','홈런'],['13','설렘'],['14','기원'],['15','절망'],['16','어이없음']];
const faceName=id=>(FACES.find(f=>f[0]===id)||[])[1];
const charSrc=n=>CHAR_ROOT+'sm/'+n+'.png';
const charXs=n=>CHAR_ROOT+'xs/'+n+'.png';
const charFull=n=>CHAR_ROOT+n+'-'+faceName(n)+'.png';
const plainTitle=t=>t.replace(/[[\]]/g,'');
const $=s=>document.querySelector(s);
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const hash=text=>{let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const validBirth=value=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1900-01-01'||value>today())return false;const date=new Date(value+'T00:00:00Z');return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;};
const fortune=(birth,date)=>{const seed=hash(birth+'|'+date);const score=52+seed%48;const tier=tiers.find(t=>score>=t.min);return {score,line:tier.lines[(seed>>>16)%tier.lines.length],item:items[(seed>>>4)%items.length],seat:seats[(seed>>>8)%seats.length].name,seatKey:seats[(seed>>>8)%seats.length].key,food:foods[(seed>>>12)%foods.length],char:tier.chars[(seed>>>20)%tier.chars.length]};};
const match=birth=>{const seed=hash('soulmate|'+birth);return {team:teams[seed%teams.length],percent:72+(seed>>>8)%28};};
// 나의 시즌: 한국 시간 기준 올해 기록만 집계한다(작년 직관은 올해 승률에 섞이지 않게).
const season=(all,year=today().slice(0,4))=>{const list=all.filter(r=>typeof r.date==='string'&&r.date.startsWith(year+'-'));const games=list.filter(r=>r.type==='직관 기록'&&['승','패','무'].includes(r.result));const count=k=>games.filter(r=>r.result===k).length;const w=count('승'),l=count('패'),d=count('무');const players={};for(const r of list)if(r.type==='최애 선수')players[r.title]=(players[r.title]||0)+1;const top=Object.entries(players).sort((a,b)=>b[1]-a[1])[0];return {games:games.length,w,l,d,rate:w+l?Math.round(w/(w+l)*1000)/1000:null,topPlayer:top?top[0]:null};};

const ICONS={
  table:'<rect x="3" y="5" width="18" height="5" rx="1"/><path d="M5 10v10M19 10v10M5 16h14"/>',
  seat:'<rect x="6" y="3" width="12" height="10" rx="3"/><path d="M5 13h14v4H5zM8 17v4M16 17v4"/>',
  cap:'<path d="M4 15a8 8 0 0 1 16 0"/><path d="M4 15h17.5"/><path d="M12 7v2"/><path d="M9 8.2c.9 2 .9 4.8 0 6.8"/>',
  ball:'<circle cx="12" cy="12" r="8"/><path d="M7.5 5.5c2.5 3.5 2.5 9.5 0 13M16.5 5.5c-2.5 3.5-2.5 9.5 0 13"/>',
  ticket:'<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
  scarf:'<path d="M5 6c4 2 10 2 14 0v4c-4 2-10 2-14 0z"/><path d="M14 11v8l2-1.5 2 1.5v-9"/>',
  cup:'<path d="M7 5h10l-1 15H8z"/><path d="M6.5 5h11M7.3 9h9.4"/>',
  glove:'<path d="M7 20v-6l-2-3V7a1.5 1.5 0 0 1 3 0v3V5a1.5 1.5 0 0 1 3 0v5V4.5a1.5 1.5 0 0 1 3 0V10V6a1.5 1.5 0 0 1 3 0v8l-3 6z"/>',
  stick:'<path d="M8 15 5 11a1.5 1.5 0 0 1 2-2l1 1V5a1 1 0 0 1 2 0v4V3a1 1 0 0 1 2 0v6V4a1 1 0 0 1 2 0v5V6a1 1 0 0 1 2 0v6c0 2-1 3-2 4v5h-4v-5z"/>'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[k]||ICONS.ball)+'</svg>';

// ── 저장 데이터 불러오기: 손상된 값은 버리지 않고 백업해 두고, 기록은 필드별로 검사·정리한다.
const loadNotes=[];let backupFailed=false;
// 백업: 같은 원본이면 다시 쓰지 않고, 이전 백업은 지우지 않은 채 새 백업은 시각을 붙여 따로 남긴다. 성공 여부를 돌려준다.
function backup(key,raw){try{const base=key+'-backup',prev=localStorage.getItem(base);if(prev===raw)return true;localStorage.setItem(prev==null?base:base+'-'+new Date().toISOString().replace(/\D/g,'').slice(0,14),raw);return true;}catch{return false;}}
const notify=(ok,msg)=>{loadNotes.push(msg);if(!ok)backupFailed=true;}; // 프로필·기록 알림을 모두 모아 한 번에 보여 준다
function parse(key){let raw=null;try{raw=localStorage.getItem(key);}catch{return {};}if(raw==null)return {};try{return {raw,value:JSON.parse(raw)};}catch{notify(backup(key,raw),'저장된 데이터 일부를 읽지 못했어요.');return {};}}
const validDate=v=>{if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;};
// 원본에 있던 값이 정리 과정에서 바뀌었는지(새 버전에서 추가된 항목이 없는 것만으로는 바뀐 걸로 보지 않음)
const altered=(orig,out)=>Object.keys(out).some(k=>k in orig&&JSON.stringify(orig[k])!==JSON.stringify(out[k]));
const TEAM_NAMES=teams.map(t=>t.name),RECORD_TYPES=['직관 기록','최애 선수','오늘의 응원'],str=(v,max)=>typeof v==='string'?v.slice(0,max):'';
function cleanProfile(p){
  if(!p||typeof p!=='object'||!validBirth(p.birth))return null;
  const name=str(p.name,20).trim();if(!name)return null;
  return {name,birth:p.birth,team:TEAM_NAMES.includes(p.team)?p.team:'아직 찾는 중이에요',player:str(p.player,40)};
}
function cleanRecord(r,seen){
  if(!r||typeof r!=='object'||typeof r.id!=='string'||!r.id||seen.has(r.id))return null;
  if(!validDate(r.date))return null;
  const title=str(r.title,60).trim();if(!title)return null;
  seen.add(r.id);
  const type=RECORD_TYPES.includes(r.type)?r.type:'오늘의 응원',jik=type==='직관 기록';
  const out={id:r.id,date:r.date,type,title,note:str(r.note,1000),mood:str(r.mood,20),
    opponent:jik&&TEAM_NAMES.includes(r.opponent)?r.opponent:'',result:jik&&['승','무','패'].includes(r.result)?r.result:'',
    autoTitle:r.autoTitle===true};
  if(faceName(r.face)){out.face=r.face;out.faceAuto=r.faceAuto===true;}
  return out;
}
let profile=null,records=[],editingId=null;
{const P=parse('lucky-profile');
  if(P.value!=null){profile=cleanProfile(P.value);if(!profile)notify(backup('lucky-profile',P.raw),'프로필 데이터가 올바르지 않아 다시 만들어야 해요.');else if(altered(P.value,profile))notify(backup('lucky-profile',P.raw),'프로필 일부 값을 정리했어요.');}}
{const R=parse('lucky-records');
  if(R.value!=null){
    if(!Array.isArray(R.value))notify(backup('lucky-records',R.raw),'기록 데이터 형식이 올바르지 않아 비워 두었어요.');
    else{const seen=new Set();const pairs=R.value.map(r=>[r,cleanRecord(r,seen)]);records=pairs.map(p=>p[1]).filter(Boolean);
      const dropped=R.value.length-records.length,fixed=pairs.some(([o,c])=>c&&altered(o,c));
      if(dropped)notify(backup('lucky-records',R.raw),'손상된 기록 '+dropped+'개는 보여 주지 않아요.');
      else if(fixed)notify(backup('lucky-records',R.raw),'기록 일부 값을 정리했어요.');}}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{toast('저장 공간에 접근할 수 없어요. 브라우저 설정을 확인해 주세요.');return false;}}
let toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500);}
function setDate(sel,value){const i=$(sel);i.value=value;i.dispatchEvent(new Event('change'));}
function el(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;}
function switchTab(tab){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+tab));document.querySelectorAll('.nav').forEach(n=>{const on=n.dataset.tab===tab;n.classList.toggle('active',on);if(on)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.go)));
document.querySelectorAll('.brand').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();switchTab('today');}));

// ── 오늘의 운세: 생일 하나로 티켓이 열린다. 프로필은 운세를 본 뒤 선택해서 저장한다.
let guestBirth=null; // 프로필 없이 입력한 생일(이 화면에서만 사용, 저장하지 않음)
const currentBirth=()=>guestBirth||profile?.birth||null;
const hasTeam=()=>profile&&profile.team&&profile.team!=='아직 찾는 중이에요';
function setTitle(node,title){node.replaceChildren();for(const [i,part] of title.split(/[[\]]/).entries())if(part)node.append(i%2?el('em',part):document.createTextNode(part));}
// 티켓 아래칸 그림: 3D 이미지를 넣고, 불러오지 못하면 대체 그림(fallback HTML)으로 바꾼다.
function stubImage(box,src,fallback){
  if(box.dataset.src===src)return;box.dataset.src=src;
  const img=new Image();img.alt='';img.className='stub-img';img.decoding='async';
  img.onerror=()=>{if(box.dataset.src===src)box.innerHTML=fallback();};
  img.src=src;box.replaceChildren(img);
}
function renderFortune(){
  const birth=currentBirth(),preview=!birth;
  const f=fortune(birth||'preview',today());
  $('#page-today').classList.toggle('is-preview',preview);
  $('#luck-score').textContent=f.score;$('#luck-score').setAttribute('aria-label','행운지수 '+f.score+'점');
  setTitle($('#luck-title'),f.line[0]);
  $('#luck-description').textContent=f.line[1];
  $('#ticket-char').src=charSrc(f.char);
  stubImage($('#item-art'),itemImg(f.item[0]),()=>icon(f.item[0]));
  $('#luck-item').textContent=f.item[1];
  stubImage($('#seat-art'),seatImg(f.seatKey),()=>icon(seatIcon(f.seatKey)).replace('currentColor',seatColor(f.seatKey)));
  $('#luck-seat').textContent=f.seat;
  stubImage($('#food-art'),foodImg(f.food[0]),()=>'<span class="stub-emoji">'+f.food[2]+'</span>');
  $('#luck-food').textContent=f.food[1];
  $('#ticket-cta-label').textContent=preview?'오늘의 티켓 확인':'티켓 이미지 저장';
  $('#ticket-cta').classList.toggle('is-save',!preview);
  $('#other-birth').hidden=preview;
  $('#back-mine').hidden=!(guestBirth&&profile); // 프로필이 있는데 다른 생일을 보고 있을 때만
  const nudge=$('#profile-nudge');
  // 예시 티켓일 때는 생일 입력 하나에만 집중하도록 프로필 안내를 숨긴다
  nudge.hidden=preview||!!(profile&&hasTeam()&&!guestBirth);
  if(preview)$('#fortune-status').textContent='예시 티켓 · 생일만 입력하면 나의 운세를 볼 수 있어요';
  else if(guestBirth&&guestBirth!==profile?.birth){$('#fortune-status').textContent=guestBirth.replace(/^(\d+)-(\d+)-(\d+)$/,'$1. $2. $3')+'생의 오늘';$('#nudge-text').textContent='이 생일로 프로필을 만들까요?';$('#nudge-profile').textContent='프로필 저장 ›';}
  else{$('#fortune-status').textContent=(profile?.name||'나')+'님의 오늘 · '+(hasTeam()?profile.team:'나의 팬심');$('#nudge-text').textContent='내 응원팀도 담아볼까요?';$('#nudge-profile').textContent='프로필 설정 ›';}
  if(profile)$('#profile-open').setAttribute('aria-label',profile.name+'님의 팬 프로필');
}
function openBirth(){$('#birth-input').value=guestBirth||'';$('#birth-input').dispatchEvent(new Event('change'));$('#birth-dialog').showModal();}
$('#birth-form').addEventListener('submit',e=>{e.preventDefault();const birth=$('#birth-input').value;if(!validBirth(birth)){toast('올바른 생년월일을 선택해 주세요.');return;}guestBirth=birth===profile?.birth?null:birth;$('#birth-dialog').close();renderFortune();$('#ticket').classList.remove('tear');void $('#ticket').offsetWidth;$('#ticket').classList.add('tear');$('#luck-title').focus({preventScroll:false});});
$('#birth-dialog .dialog-close').addEventListener('click',()=>$('#birth-dialog').close());
$('#other-birth').addEventListener('click',openBirth);
$('#back-mine').addEventListener('click',()=>{guestBirth=null;renderFortune();$('#ticket').classList.remove('tear');void $('#ticket').offsetWidth;$('#ticket').classList.add('tear');$('#luck-title').focus({preventScroll:false});toast(profile.name+'님의 티켓으로 돌아왔어요.');});
$('#ticket-cta').addEventListener('click',()=>currentBirth()?saveTicket():openBirth());
$('#nudge-profile').addEventListener('click',()=>{openProfile();if(guestBirth){$('#profile-birth').value=guestBirth;$('#profile-birth').dispatchEvent(new Event('change'));}});
$('#today-date').textContent=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric',weekday:'short'}).format(new Date());
$('#record-date').value=today();
['#match-birth','#profile-birth','#record-date','#birth-input'].forEach(s=>$(s).max=today());
for(const name of ['아직 찾는 중이에요',...teams.map(t=>t.name)])$('#profile-team').append(el('option',name));
for(const t of teams)$('#record-opponent').append(el('option',t.name));

// ── 프로필
function openProfile(){if(profile){$('#profile-name').value=profile.name;$('#profile-birth').value=profile.birth;$('#profile-team').value=profile.team||'아직 찾는 중이에요';$('#profile-player').value=profile.player||'';}$('#profile-dialog').showModal();}
$('#profile-open').addEventListener('click',openProfile);
$('#profile-dialog .dialog-close').addEventListener('click',()=>$('#profile-dialog').close());
$('#profile-form').addEventListener('submit',e=>{e.preventDefault();const name=$('#profile-name').value.trim(),birth=$('#profile-birth').value;if(!name||!validBirth(birth)){toast('닉네임과 올바른 생년월일을 입력해 주세요.');return;}const next={name,birth,team:$('#profile-team').value,player:$('#profile-player').value.trim()};if(!save('lucky-profile',next))return;profile=next;guestBirth=null;renderFortune();renderMatchEntry();renderHomeRecent();$('#profile-dialog').close();switchTab('today');toast('팬 프로필을 저장했어요. 오늘의 행운을 확인해 보세요!');});

// ── 팀 궁합: 프로필이 있으면 생일을 다시 묻지 않는다
function showMatch(name,birth,isMe){
  const result=match(birth),t=result.team,box=$('#match-result');
  // 궁합 티켓: 위(점수·팀) / 절취선 / 아래(성향 설명·저장 버튼). 핵심은 궁합 %와 팀 이름.
  box.replaceChildren();box.classList.remove('is-empty');
  const main=box.appendChild(el('div',null,'mt-main'));
  main.append(el('span',matchLabel(name),'mt-label'));
  const score=main.appendChild(el('div',null,'mt-score'));const num=score.appendChild(el('strong',String(result.percent)));num.append(el('small','%'));score.append(el('span','팬심 궁합'));
  score.setAttribute('aria-label','팬심 궁합 '+result.percent+'%');
  const heart=main.appendChild(el('img',null,'mt-char'));heart.src=charSrc('04');heart.alt='';heart.width=150;heart.height=150;
  // 성향(나만의 영웅을 찾는 팬) → 팀 이름 순서. 팀은 이름만 쓴다(구단 로고·이니셜 배지는 쓰지 않음, 2026-11-07 결정)
  main.append(el('span',t.trait,'mt-trait'));
  const team=main.appendChild(el('div',null,'mt-team'));team.append(el('h2',t.name));
  const stub=box.appendChild(el('div',null,'mt-stub'));
  stub.append(el('p',t.reason,'mt-reason'));
  const mine=isMe&&profile&&profile.team===t.name;
  // 두 행동은 같은 모양의 테두리 버튼으로 나란히(선 아이콘 + 짧은 이름)
  const actions=stub.appendChild(el('div',null,'mt-actions'));
  const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';
  const button=actions.appendChild(el('button',null,'outline'+(mine?' is-mine':'')));
  button.innerHTML=HEART+(mine?'나의 응원팀':'응원팀으로 저장');
  button.type='button';button.disabled=mine;button.setAttribute('aria-label',mine?'지금 나의 응원팀이에요':'이 팀을 내 응원팀으로 저장');
  button.addEventListener('click',()=>{if(profile&&isMe){const next={...profile,team:t.name};if(!save('lucky-profile',next))return;profile=next;renderFortune();showMatch(name,birth,true);toast(t.name+' 응원팀을 저장했어요!');}else{openProfile();$('#profile-name').value=name;$('#profile-birth').value=birth;$('#profile-team').value=t.name;}});
  const saveBtn=actions.appendChild(el('button',null,'outline mt-save'));saveBtn.type='button';saveBtn.setAttribute('aria-label','궁합 티켓 이미지 저장');
  saveBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg>이미지 저장';
  saveBtn.addEventListener('click',()=>saveMatch(name,birth,saveBtn));
  stub.append(el('p','생일을 바탕으로 만든 재미용 궁합이에요. 팀의 실제 전력과는 관련이 없어요.','form-note'));
}
// 이름은 선택 입력: 없으면 "나의 운명적인 응원팀"
const matchLabel=name=>(name?name+'님의':'나의')+' 운명적인 응원팀';
function renderMatchEntry(){
  const form=$('#match-form'),quick=$('#match-quick');
  if(!profile){form.hidden=false;quick.hidden=true;return;}
  form.hidden=true;quick.hidden=false;
  $('#match-quick-name').textContent=profile.name;
  showMatch(profile.name,profile.birth,true);
}
$('#match-other').addEventListener('click',()=>{const form=$('#match-form');form.hidden=false;$('#match-quick').hidden=true;$('#match-name').value='';setDate('#match-birth','');$('#match-name').focus();});
$('#match-form').addEventListener('submit',e=>{e.preventDefault();const name=$('#match-name').value.trim(),birth=$('#match-birth').value;if(!validBirth(birth)){toast('올바른 생년월일을 입력해 주세요.');return;}showMatch(name,birth,!profile);});

// ── 팬 다이어리
// 직관 기록은 날짜·상대팀·결과만으로도 저장된다(제목·이야기는 선택).
// 직관은 결과까지만 보이고 "더 남기기"로 제목·기분·이야기를 펼친다. 다른 종류는 제목·이야기가 필수라 항상 펼친다.
let moreOpen=false;
function syncMore(){const jik=$('#record-type').value==='직관 기록',show=!jik||moreOpen;$('#extra-fields').hidden=!show;$('#more-toggle').hidden=!jik;$('#more-toggle').setAttribute('aria-expanded',String(show));$('#more-toggle').classList.toggle('is-open',show);}
function syncTypeFields(){const on=$('#record-type').value==='직관 기록';$('#jikgwan-fields').hidden=!on;$('#record-title').required=!on;$('#record-note').required=!on;$('#diary-hint').hidden=!on;syncMore();}
$('#more-toggle').addEventListener('click',()=>{moreOpen=!moreOpen;syncMore();if(moreOpen)$('#record-title').focus();});
$('#record-type').addEventListener('change',syncTypeFields);
// 기분 선택판: 16종 캐릭터를 라디오 버튼으로 깔고, 화면엔 이미지만(이름은 화면 낭독기용으로만) 보여 준다.
const DEFAULT_FACE='01',RESULT_FACE={승:'03',무:'16',패:'15'};
let faceTouched=false; // 사용자가 직접 고른 뒤에는 경기 결과로 자동 변경하지 않는다
for(const [id,name] of FACES){const label=el('label',null,'face-option');const input=el('input');input.type='radio';input.name='record-face';input.value=id;const img=el('img');img.src=charXs(id);img.alt=name;img.width=80;img.height=80;img.loading='lazy';label.append(input,img);$('#face-grid').append(label);}
// :has()가 없는 구형 브라우저에서도 선택·포커스가 보이도록 부모 칸에 클래스를 함께 단다
const syncFaceUI=()=>document.querySelectorAll('.face-option').forEach(l=>l.classList.toggle('is-checked',l.querySelector('input').checked));
const setFace=id=>{const r=document.querySelector('input[name="record-face"][value="'+id+'"]');if(r)r.checked=true;syncFaceUI();};
// 직접 고르지 않았다면 기록 종류·경기 결과에 맞춰 추천 캐릭터를 다시 고른다
function suggestFace(){if(faceTouched)return;const jik=$('#record-type').value==='직관 기록';const res=document.querySelector('input[name="record-result"]:checked')?.value;setFace(jik&&RESULT_FACE[res]||DEFAULT_FACE);}
$('#face-grid').addEventListener('change',()=>{faceTouched=true;syncFaceUI();});
let keyNav=false;document.addEventListener('keydown',()=>{keyNav=true;});document.addEventListener('pointerdown',()=>{keyNav=false;});
$('#face-grid').addEventListener('focusin',e=>{if(keyNav)e.target.closest('.face-option')?.classList.add('is-focus');});
$('#face-grid').addEventListener('focusout',e=>e.target.closest('.face-option')?.classList.remove('is-focus'));
document.querySelectorAll('input[name="record-result"]').forEach(r=>r.addEventListener('change',suggestFace));
$('#record-type').addEventListener('change',suggestFace);
function resetDiaryForm(){editingId=null;faceTouched=false;moreOpen=false;$('#diary-form').reset();setFace(DEFAULT_FACE);setDate('#record-date',today());$('#diary-submit').textContent='내 팬심 저장하기';$('#record-cancel').hidden=true;$('#diary-form-title').textContent='오늘의 야구 한 페이지';syncTypeFields();}
// 직관 기록의 자동 제목("vs 상대팀 직관")은 수정할 때 비워 두어, 상대팀을 바꾸면 제목도 새로 만들어지게 한다.
const autoTitle=(opponent)=>'vs '+opponent+' 직관';
const isAutoTitle=r=>r.type==='직관 기록'&&(r.autoTitle===true||r.title===autoTitle(r.opponent));
function startEdit(record){editingId=record.id;setDate('#record-date',record.date);$('#record-type').value=record.type;$('#record-title').value=isAutoTitle(record)?'':record.title;$('#record-note').value=record.note;setFace(recordChar(record));faceTouched=!(record.face&&record.faceAuto);/* 자동 추천으로 저장된 캐릭터면 결과를 고칠 때 다시 따라간다 */$('#record-opponent').value=record.opponent||teams[0].name;const r=document.querySelector('input[name="record-result"][value="'+(record.result||'')+'"]');if(r)r.checked=true;moreOpen=(!isAutoTitle(record)&&record.type==='직관 기록')||!!record.note||!!(record.face&&!record.faceAuto);syncTypeFields();$('#diary-submit').textContent='수정 내용 저장';$('#record-cancel').hidden=false;$('#diary-form-title').textContent='기록 고치기';$('#diary-form').scrollIntoView({behavior:'smooth',block:'start'});($('#extra-fields').hidden?$('#diary-form-title'):$('#record-title')).focus({preventScroll:true});}
$('#record-cancel').addEventListener('click',resetDiaryForm);

function renderSeason(){
  const s=season(records),box=$('#season');box.replaceChildren();
  const head=box.appendChild(el('div',null,'season-head'));
  head.append(el('h2','나의 시즌'),el('span',today().slice(0,4)+' · 올해 직관 기록 기준'));
  // 기록이 하나도 없으면 아래 '첫 번째 이닝' 안내 하나만 보여 준다(안내 문구가 두 번 나오지 않게)
  box.hidden=!records.length;
  if(!s.games){box.append(el('p','올해 직관 기록에 경기 결과(승 · 패 · 무)를 남기면 나의 직관 승률이 여기에 쌓여요.','season-empty'));return;}
  const stats=box.appendChild(el('div',null,'season-stats'));
  const stat=(label,value,unit)=>{const d=stats.appendChild(el('div',null,'season-stat'));d.append(el('span',label));const v=d.appendChild(el('strong',value));if(unit)v.append(el('small',unit));};
  stat('직관',String(s.games),'경기');
  stat('직관 승률',s.rate==null?'—':s.rate.toFixed(3).replace(/^0/,''),null);
  stat('최애 선수',s.topPlayer||'—',null);
  const bar=box.appendChild(el('div',null,'season-bar'));
  bar.setAttribute('role','img');bar.setAttribute('aria-label','승 '+s.w+', 무 '+s.d+', 패 '+s.l);
  for(const [k,n,cls] of [['승',s.w,'win'],['무',s.d,'draw'],['패',s.l,'loss']])if(n){const seg=bar.appendChild(el('span',null,cls));seg.style.flexGrow=n;seg.title=k+' '+n;}
  const legend=box.appendChild(el('div',null,'season-legend'));
  for(const [k,n,cls] of [['승',s.w,'win'],['무',s.d,'draw'],['패',s.l,'loss']]){const i=legend.appendChild(el('span',null));i.append(el('i',null,cls),document.createTextNode(k+' '+n));}
}
// 기록 카드의 캐릭터: 직관은 경기 결과, 그 밖에는 그날의 기분을 따른다.
function recordChar(r){
  if(faceName(r.face))return r.face; // v3: 사용자가 고른 캐릭터
  // 이전 기록(글자 기분)은 결과·종류·기분으로 캐릭터를 정한다
  if(r.type==='직관 기록'&&r.result)return {승:'03',무:'16',패:'15'}[r.result];
  if(r.type==='최애 선수')return '04';
  return {짜릿했어요:'06',행복했어요:'07',아쉬웠어요:'05','다음엔 이긴다!':'10'}[r.mood]||'02';
}
function renderRecords(){
  const list=$('#record-list');list.replaceChildren();$('#record-count').textContent=records.length;
  renderSeason();renderHomeRecent();
  if(!records.length){const empty=el('div',null,'empty-state');empty.innerHTML='<img class="empty-char" src="'+charXs('08')+'" alt="" width="96" height="96"><h3>첫 번째 이닝을 기록해볼까요?</h3><p>좋아하는 선수 이야기부터 시작해도 좋아요.<br>당신의 팬심이 여기 차곡차곡 쌓일 거예요.</p>';list.append(empty);return;}
  for(const record of [...records].sort((a,b)=>b.date.localeCompare(a.date))){
    const card=el('article',null,'record');
    const face=card.appendChild(document.createElement('img'));face.className='record-char';face.alt='';face.width=56;face.height=56;face.src=charXs(recordChar(record));
    const top=card.appendChild(el('div',null,'record-top'));
    top.append(el('span',record.date+' · '+record.type));
    const actions=top.appendChild(el('span',null,'record-actions'));
    const edit=actions.appendChild(el('button','수정','delete-record'));edit.type='button';edit.setAttribute('aria-label',record.title+' 기록 수정');edit.addEventListener('click',()=>startEdit(record));
    const del=actions.appendChild(el('button','삭제','delete-record'));del.type='button';del.setAttribute('aria-label',record.title+' 기록 삭제');
    del.addEventListener('click',()=>{if(!confirm('이 기록을 삭제할까요?'))return;const next=records.filter(r=>r.id!==record.id);if(!save('lucky-records',next))return;records=next;if(editingId===record.id)resetDiaryForm();renderRecords();toast('기록을 삭제했어요.');});
    card.append(el('h3',record.title));
    if(record.type==='직관 기록'&&record.result){const g=card.appendChild(el('p',null,'record-game'));g.append(el('b',record.result,'result-'+({승:'win',무:'draw',패:'loss'}[record.result])),document.createTextNode(' vs '+(record.opponent||'상대팀')));}
    if(record.note)card.append(el('p',record.note));
    // 기분 이름이 비어 있는 예전 기록은 카드 캐릭터 이름으로 대신하고, 그래도 없으면 빈 알약을 그리지 않는다
    const moodText=record.mood||faceName(recordChar(record));if(moodText)card.append(el('span',moodText,'record-mood'));
    list.append(card);
  }
}
$('#diary-form').addEventListener('submit',e=>{
  e.preventDefault();
  const date=$('#record-date').value,type=$('#record-type').value,jik=type==='직관 기록';
  const extra=jik?{opponent:$('#record-opponent').value,result:document.querySelector('input[name="record-result"]:checked')?.value||''}:{opponent:'',result:''};
  const typed=$('#record-title').value.trim(),auto=jik&&!typed;
  const title=auto?autoTitle(extra.opponent):typed,note=$('#record-note').value.trim();
  if(!validBirth(date)||!title||(!jik&&!note)){toast(jik?'날짜를 확인해 주세요. 기록 날짜는 오늘까지 선택할 수 있어요.':'날짜, 제목, 이야기를 확인해 주세요. 기록 날짜는 오늘까지 선택할 수 있어요.');return;}
  const face=document.querySelector('input[name="record-face"]:checked')?.value||DEFAULT_FACE;
  const data={date,title,note,type,face,faceAuto:!faceTouched,mood:faceName(face),autoTitle:auto,...extra};
  const next=editingId?records.map(r=>r.id===editingId?{...r,...data}:r):[...records,{id:crypto.randomUUID?.()||String(Date.now())+'-'+Math.random(),...data}];
  if(!save('lucky-records',next))return;
  const wasEdit=!!editingId;records=next;resetDiaryForm();renderRecords();
  toast(wasEdit?'기록을 고쳤어요.':'오늘의 팬심을 저장했어요!');
});

// ── 홈: 최근 기록 한 개로 다이어리와 이어 준다
function renderHomeRecent(){
  const box=$('#recent-record');box.replaceChildren();
  const last=[...records].sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(!last){box.append(el('p','오늘 본 경기나 최애 선수를 기록해 보세요.','recent-empty'));return;}
  const s=season(records);
  box.append(el('span',last.date+' · '+last.type,'recent-meta'),el('strong',last.title,'recent-title'));
  if(s.games)box.append(el('span','올해 직관 '+s.games+'경기 · 승률 '+(s.rate==null?'—':s.rate.toFixed(3).replace(/^0/,'')),'recent-season'));
}

$('#share-fortune').addEventListener('click',async()=>{const birth=currentBirth();if(!birth){openBirth();return;}const f=fortune(birth,today()),who=profile&&!guestBirth?profile.name+'님의 ':'',text=who+'럭키이닝 야구 운세 티켓\n'+today()+' 행운지수 '+f.score+'점 · '+plainTitle(f.line[0])+'\n행운 아이템: '+f.item[1]+'\n행운 좌석: '+f.seat+' · 행운 음식: '+f.food[1]+'\n운세는 가볍게, 응원은 뜨겁게!';try{if(navigator.share)await navigator.share({title:'오늘의 야구 운세',text});else if(navigator.clipboard){await navigator.clipboard.writeText(text);toast('운세를 복사했어요. 친구에게 붙여넣어 보세요!');}else{toast('이 브라우저에서는 공유를 지원하지 않아요.');}}catch(e){if(e.name!=='AbortError')toast('공유하지 못했어요. 브라우저 권한을 확인해 주세요.');}});
// ── 티켓 이미지 저장: 화면의 티켓을 캔버스에 다시 그려 PNG로 내려받는다.
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
// 둥근 사각형 경로: roundRect가 없는 구형 브라우저(예: Safari 15 이하)는 arcTo로 그린다.
function roundPath(ctx,x,y,w,h,r){ctx.beginPath();if(typeof ctx.roundRect==='function'){ctx.roundRect(x,y,w,h,r);return;}ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function wrapLines(ctx,text,max){const out=[];let line='';for(const word of text.split(' ')){const next=line?line+' '+word:word;if(ctx.measureText(next).width>max&&line){out.push(line);line=word;}else line=next;}if(line)out.push(line);return out;}
async function saveTicket(){
  const birth=currentBirth();if(!birth)return openBirth();
  const btn=$('#ticket-cta');if(btn.disabled)return;btn.disabled=true;
  try{
    const f=fortune(birth,today()),W=1080,H=1520,RED='#b3262b',INK='#1d1e1b',MUTED='#77786f';
    const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
    await document.fonts?.ready;
    const font=(w,s)=>`${w} ${s}px 'Noto Sans KR',sans-serif`;
    const svgIcon=(k,color=RED)=>loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icon(k).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"').replace('currentColor',color)));
    // 3D 원본 이미지가 없으면 아이템·좌석은 선 아이콘, 음식은 이모지로 그린다.
    const [logo,char,item,seat,food]=await Promise.all([loadImg('assets/logo-lucky-inning.png'),loadImg(charFull(f.char)),loadImg(itemImg(f.item[0],'')).catch(()=>svgIcon(f.item[0])),loadImg(seatImg(f.seatKey,'')).catch(()=>svgIcon(seatIcon(f.seatKey),seatColor(f.seatKey))),loadImg(foodImg(f.food[0],'')).catch(()=>null)]);
    x.fillStyle='#f7f5ef';x.fillRect(0,0,W,H);
    x.drawImage(logo,64,60,logo.width*(84/logo.height),84);
    x.fillStyle=MUTED;x.font=font(500,30);x.fillText(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'long',day:'numeric',weekday:'long'}).format(new Date()),64,206);
    x.fillStyle=INK;x.font=font(900,64);x.fillText('오늘의 야구 운세',64,284);
    // 티켓 몸체 + 그림자, 양옆 홈은 배경색 원으로 판다
    const T={x:48,y:334,w:W-96,h:1080,r:36},perf=T.y+700;
    x.save();x.shadowColor='rgba(80,60,40,.16)';x.shadowBlur=36;x.shadowOffsetY=14;x.fillStyle='#fffefa';roundPath(x,T.x,T.y,T.w,T.h,T.r);x.fill();x.restore();
    x.strokeStyle='#ece6db';x.lineWidth=2;roundPath(x,T.x,T.y,T.w,T.h,T.r);x.stroke();
    x.fillStyle='#f7f5ef';for(const cx of [T.x,T.x+T.w]){x.beginPath();x.arc(cx,perf,30,0,Math.PI*2);x.fill();}
    x.textAlign='center';x.fillStyle=RED;x.font=font(700,34);x.fillText('오늘의 행운지수',W/2,T.y+84);
    x.textAlign='center';x.font=font(900,174);x.fillStyle=RED;x.shadowColor='rgba(120,10,15,.25)';x.shadowOffsetY=6;x.shadowBlur=0;x.fillText(String(f.score),W/2,T.y+310);x.shadowColor='transparent'; // 점수는 가운데
    x.drawImage(char,T.x+T.w-330,T.y+40,350,350); // 오른쪽 위, 가운데 점수와 겹치지 않는 크기
    // 강조 단어는 빨강으로 이어 그리기(이어 붙이려면 왼쪽 정렬 기준으로 위치를 계산)
    // 제목이 한 줄(58→48px)에 안 들어가면 강조 구간 밖의 띄어쓰기 중 가운데에 가까운 곳에서 두 줄로 나눈다
    x.textAlign='left';const maxT=T.w-100,tw=(s,sz)=>{x.font=font(900,sz);return s.split(/[[\]]/).reduce((a,p)=>a+x.measureText(p).width,0);};
    const drawTitle=(s,y)=>{let px=W/2-tw(s,x._sz)/2;x.font=font(900,x._sz);s.split(/[[\]]/).forEach((p,i)=>{x.fillStyle=i%2?RED:INK;x.fillText(p,px,y);px+=x.measureText(p).width;});};
    // 대괄호가 한쪽 줄에만 있으면 강조가 끊기지 않도록 열고 닫는 괄호를 보정한다
    const fixBr=(a,b)=>{const open=(a.match(/\[/g)||[]).length>(a.match(/\]/g)||[]).length;return open?[a+']','['+b]:[a,b];};
    let titleLines=[f.line[0]];x._sz=58;
    if(tw(f.line[0],58)>maxT){x._sz=48;if(tw(f.line[0],48)>maxT){const s=f.line[0],sp=[];let depth=0;[...s].forEach((ch,i)=>{if(ch==='[')depth++;else if(ch===']')depth--;else if(ch===' '&&!depth)sp.push(i);});
      const cut=sp.length?sp.reduce((b,i)=>Math.abs(i-s.length/2)<Math.abs(b-s.length/2)?i:b):s.lastIndexOf(' ');titleLines=fixBr(s.slice(0,cut),s.slice(cut+1));x._sz=54;}}
    const two=titleLines.length>1;titleLines.forEach((s,i)=>drawTitle(s,two?T.y+470+i*66:T.y+500));
    x.textAlign='center';x.fillStyle='#4a4b45';x.font=font(400,two?30:32);wrapLines(x,f.line[1],T.w-160).slice(0,3).forEach((l,i)=>x.fillText(l,W/2,(two?T.y+592:T.y+575)+i*(two?44:48)));
    x.strokeStyle='#c2564f';x.lineWidth=3;x.setLineDash([16,12]);x.beginPath();x.moveTo(T.x+50,perf);x.lineTo(T.x+T.w-50,perf);x.stroke();x.setLineDash([]);
    const colW=T.w/3,base=perf+70;
    for(let i=0;i<3;i++){const cx=T.x+colW*i+colW/2;x.fillStyle=RED;x.font=font(700,30);x.fillText(['행운의 아이템','행운의 좌석','행운의 음식'][i],cx,base);if(i){x.strokeStyle='#e6e1d8';x.lineWidth=2;x.beginPath();x.moveTo(T.x+colW*i,perf+40);x.lineTo(T.x+colW*i,T.y+T.h-50);x.stroke();}}
    x.drawImage(item,T.x+colW/2-90,base+30,180,180);
    const bx=T.x+colW*1.5;
    x.drawImage(seat,bx-90,base+30,180,180);
    const fx=T.x+colW*2.5;
    if(food)x.drawImage(food,fx-90,base+30,180,180);else{x.font='130px sans-serif';x.fillText(f.food[2],fx,base+175);}
    x.fillStyle=INK;x.font=font(700,34);x.fillText(f.item[1],T.x+colW/2,base+275);x.fillText(f.seat,bx,base+275);x.fillText(f.food[1],fx,base+275);
    // 내 프로필 티켓이면 오른쪽 위에 닉네임과 응원팀을 새긴다(다른 생일로 본 티켓에는 넣지 않음)
    // 위치: 로고 줄 오른쪽(날짜·제목과 겹치지 않게), 최대 폭을 넘으면 글자를 줄이고 그래도 길면 말줄임
    if(profile&&!guestBirth){
      const maxW=W-64-(64+logo.width*(84/logo.height))-56;let owner=profile.name+'님'+(hasTeam()?' · '+profile.team+' 팬':'');
      x.textAlign='right';x.font=font(700,30);if(x.measureText(owner).width>maxW)x.font=font(700,24);
      while(x.measureText(owner).width>maxW&&owner.length>2)owner=owner.slice(0,-2)+'…';
      const ow=x.measureText(owner).width,px2=W-64;x.fillStyle='#fbe9e7';roundPath(x,px2-ow-28,76,ow+56,52,26);x.fill();x.fillStyle=RED;x.fillText(owner,px2,112);x.textAlign='center';}
    x.fillStyle=MUTED;x.font=font(500,24);x.fillText('재미로 보는 운세예요 · LUCKY INNING',W/2,H-56);
    await deliverPng(c,'lucky-inning-ticket-'+today()+'.png','오늘의 야구 운세 티켓','티켓 이미지를 저장했어요!');
  }catch(e){saveError(e);}
  finally{btn.disabled=false;}
}
// 만든 그림을 휴대폰에서는 공유 시트로, 그 밖에는 파일 내려받기로 넘긴다
async function deliverPng(c,name,title,okMsg){
  const blob=await new Promise((ok,no)=>{try{c.toBlob(b=>b?ok(b):no(new Error('blob')),'image/png');}catch(e){no(e);}});
  const file=new File([blob],name,{type:'image/png'});
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file],title});return;}catch(e){if(e.name==='AbortError')return;}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast(okMsg);
}
const saveError=e=>toast(e&&e.name==='SecurityError'?'파일을 직접 열면 브라우저 보안 때문에 이미지 저장이 막혀요. 웹 주소나 로컬 서버로 열어 주세요. (텍스트 공유는 지금도 돼요)':'이미지를 만들지 못했어요. 다시 시도해 주세요.');
// 팀 궁합 티켓 저장: 화면의 궁합 티켓(궁합 %·팀·성향 / 절취선 / 이유)을 1080px 그림으로
async function saveMatch(name,birth,btn){
  if(btn.disabled)return;btn.disabled=true;
  try{
    const {team:t,percent}=match(birth),W=1080,H=1400,RED='#b3262b',INK='#1d1e1b',MUTED='#77786f';
    const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
    await document.fonts?.ready;
    const font=(w,s)=>`${w} ${s}px 'Noto Sans KR',sans-serif`;
    const [logo,heart]=await Promise.all([loadImg('assets/logo-lucky-inning.png'),loadImg(charFull('04'))]);
    x.fillStyle='#f7f5ef';x.fillRect(0,0,W,H);
    x.drawImage(logo,64,60,logo.width*(84/logo.height),84);
    x.fillStyle=MUTED;x.font=font(500,30);x.fillText('생일로 알아보는 나의 야구 팀 궁합',64,206);
    x.fillStyle=INK;x.font=font(900,64);x.fillText('나와 맞는 응원팀',64,284);
    const T={x:48,y:334,w:W-96,h:960,r:36},perf=T.y+640,L=T.x+70;
    x.save();x.shadowColor='rgba(80,60,40,.16)';x.shadowBlur=36;x.shadowOffsetY=14;x.fillStyle='#fffefa';roundPath(x,T.x,T.y,T.w,T.h,T.r);x.fill();x.restore();
    x.strokeStyle='#ece6db';x.lineWidth=2;roundPath(x,T.x,T.y,T.w,T.h,T.r);x.stroke();
    x.fillStyle='#f7f5ef';for(const cx of [T.x,T.x+T.w]){x.beginPath();x.arc(cx,perf,30,0,Math.PI*2);x.fill();}
    x.drawImage(heart,T.x+T.w-400,T.y+10,400,400); // 오른쪽 위 하트 캐릭터
    x.textAlign='left';x.fillStyle=RED;x.font=font(700,36);
    let label=matchLabel(name);while(x.measureText(label).width>T.w-440&&label.length>4)label=label.slice(0,-2)+'…';
    x.fillText(label,L,T.y+100);
    // 궁합 % + "팬심 궁합"
    // 화면과 같은 크기 순서: 궁합 %는 줄이고 팀 이름과의 간격을 넉넉히
    x.font=font(900,172);x.shadowColor='rgba(120,10,15,.18)';x.shadowOffsetY=4;x.fillText(String(percent),L-4,T.y+310);
    let px=L-4+x.measureText(String(percent)).width;x.font=font(900,86);x.fillText('%',px+2,T.y+310);px+=x.measureText('%').width+24;x.shadowColor='transparent';
    x.fillStyle=MUTED;x.font=font(600,32);x.fillText('팬심 궁합',px,T.y+310);
    // 성향(소제목, 빨강) → 팀 이름 한 덩어리. 알약 배경 없이 왼쪽 시작선을 맞춘다
    x.textAlign='left';x.fillStyle=RED;x.font=font(700,34);x.fillText(t.trait,L,T.y+440);
    x.fillStyle=INK;x.font=font(800,54);x.fillText(t.name,L,T.y+508);
    x.strokeStyle='#c2564f';x.lineWidth=3;x.setLineDash([16,12]);x.beginPath();x.moveTo(T.x+50,perf);x.lineTo(T.x+T.w-50,perf);x.stroke();x.setLineDash([]);
    x.fillStyle='#4a4b45';x.font=font(400,34);wrapLines(x,t.reason,T.w-140).slice(0,5).forEach((l,i)=>x.fillText(l,L,perf+100+i*58));
    x.textAlign='center';x.fillStyle=MUTED;x.font=font(500,24);x.fillText('생일을 바탕으로 만든 재미용 궁합이에요',W/2,T.y+T.h-50);
    x.fillText('LUCKY INNING',W/2,H-56);
    await deliverPng(c,'lucky-inning-match-'+today()+'.png','나와 맞는 응원팀','궁합 티켓 이미지를 저장했어요!');
  }catch(e){saveError(e);}
  finally{btn.disabled=false;}
}
setFace(DEFAULT_FACE);syncTypeFields();renderFortune();renderMatchEntry();renderRecords();
if(loadNotes.length)toast(loadNotes.join(' ')+(backupFailed?' (저장 공간 문제로 백업하지 못했어요.)':' 원본은 백업해 두었어요.'));
// ponytail: 운세와 궁합은 생일 기반 재미용 규칙. 실제 경기 데이터를 사용하지 않는다.
