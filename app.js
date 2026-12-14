(function(){
'use strict';
/* ---------- constants ---------- */
var NOW_KEY='2026-12', NOW_DAY=12, BUDGET=1800000;
var MONTHS=['2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
var CARDS=[
  {id:'c2',name:'삼성카드',type:'신용',last:'8830',bg:'linear-gradient(135deg,#8A3445,#5A1F2E)',fg:'#FFF1EE',dot:'#7C3040'},
  {id:'c1',name:'토스카드',type:'체크',last:'1204',bg:'linear-gradient(135deg,#C46A6D,#A64B52)',fg:'#FFF6F2',dot:'#B4585C'},
  {id:'c5',name:'카카오페이',type:'체크',last:'7351',bg:'linear-gradient(135deg,#E3C48F,#C79A5B)',fg:'#4A2E1A',dot:'#C79A5B'},
  {id:'c3',name:'신한 신용카드',type:'신용',last:'4417',bg:'linear-gradient(135deg,#EBCAC4,#D6A19B)',fg:'#4A2029',dot:'#D9A19B'},
  {id:'c4',name:'교통 체크카드',type:'체크',last:'6092',bg:'linear-gradient(135deg,#54413F,#2B1F22)',fg:'#F6EAE4',dot:'#54413F'}
];
var CATS={
  '쇼핑':{c:'--c1',subs:['쿠팡','무신사','올리브영','29CM','마켓컬리','에이블리'],q:'어느 쇼핑몰에서 가장 많이 썼나요?',top:'가장 많이 쓴 쇼핑몰'},
  '식비':{c:'--c2',subs:['한식','카페·디저트','일식','양식','중식','분식','패스트푸드','야식·배달'],q:'어떤 음식에 가장 많이 썼나요?',top:'가장 많이 쓴 음식'},
  '교통':{c:'--c3',subs:['지하철·버스','택시','주유'],q:'어떤 이동수단에 가장 많이 썼나요?',top:'가장 많이 쓴 이동수단'},
  '문화·여가':{c:'--c4',subs:['영화','공연·전시','구독'],q:'어디에 가장 많이 썼나요?',top:'가장 많이 쓴 항목'},
  '생활':{c:'--c5',subs:['통신비','공과금','편의점'],q:'어떤 생활비가 가장 컸나요?',top:'가장 큰 생활비'},
  '건강':{c:'--c6',subs:['병원·약국','운동'],q:'어디에 가장 많이 썼나요?',top:'가장 많이 쓴 항목'}
};
var CAT_NAMES=Object.keys(CATS);
var VIEWS=['overview','month','transactions','analysis','report'];
var NAV=[
  ['overview','전체 소비 현황','<path d="M4 13h6V4H4v9zm0 7h6v-4H4v4zm10 0h6V11h-6v9zm0-16v4h6V4h-6z"/>'],
  ['month','이 달의 소비 현황','<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'],
  ['transactions','소비 내역 관리','<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'],
  ['analysis','소비 데이터 분석','<path d="M4 20V10m6 10V4m6 16v-7m4 7H3"/>'],
  ['report','소비 습관 리포트','<path d="M7 3h8l4 4v14H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>']
];

/* ---------- data (seeded example) ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var R=rng(20261212);
function rpick(a){return a[Math.floor(R()*a.length)]}
function wpick(items){var t=0,i;for(i=0;i<items.length;i++)t+=items[i][1];var x=R()*t;for(i=0;i<items.length;i++){x-=items[i][1];if(x<0)return items[i][0]}return items[0][0]}
function ramt(lo,hi,step){return Math.round((lo+R()*(hi-lo))/step)*step}
var SHOP=[['쿠팡',36,9000,78000],['무신사',16,32000,160000],['올리브영',16,9000,52000],['29CM',8,38000,190000],['마켓컬리',16,18000,86000]];
var FOOD=[['한식',34,8000,18000,['소담 백반','국밥 본가','고기굽는집','집밥 식당']],['카페·디저트',26,3800,9500,['로스터리 카페','베이커리 모모','디저트랩','스페셜티 커피']],['일식',8,12000,32000,['스시 하루','라멘 이치','돈카츠 키쿠']],['양식',8,15000,42000,['파스타 비스트로','브런치 오븐','스테이크 하우스']],['중식',7,8000,20000,['홍성 반점','마라 공방']],['분식',6,4000,9000,['떡볶이 골목','김밥 한줄']],['패스트푸드',6,6000,22000,['버거 팩토리','치킨 박스']],['야식·배달',5,16000,34000,['배달 주문 치킨','배달 주문 족발']]];
function pad(n){return n<10?'0'+n:''+n}
function gen(){
  var tx=[],id=1;
  MONTHS.forEach(function(mk){
    var y=+mk.slice(0,4),m=+mk.slice(5),last=mk===NOW_KEY?NOW_DAY:new Date(y,m,0).getDate();
    var busy=(m>=11)?0.5:0.4;
    function add(d,cat,sub,mer,amt,card,hour){tx.push({id:id++,d:mk+'-'+pad(d),cat:cat,sub:sub,merchant:mer,amount:amt,card:card,hour:hour})}
    for(var d=1;d<=last;d++){
      var dow=new Date(y,m-1,d).getDay(),wk=dow>0&&dow<6;
      var meals=wpick([[0,4],[1,28],[2,50],[3,18]]);
      for(var k=0;k<meals;k++){
        var f=wpick(FOOD.map(function(x){return [x,x[1]]}));
        var hr=f[0]==='카페·디저트'?rpick([8,9,14,15,16]):f[0]==='야식·배달'?rpick([22,23]):rpick([12,12,13,18,19,20,21]);
        add(d,'식비',f[0],rpick(f[4]),ramt(f[2],f[3],100),(f[0]==='카페·디저트'||R()<.55)?'c1':'c2',hr);
      }
      if(wk){add(d,'교통','지하철·버스','대중교통',rpick([2950,3100,3100,3250]),'c4',8)}
      if(R()<.1)add(d,'교통','택시','택시',ramt(6000,24000,100),'c4',rpick([22,23,7]));
      if(R()<.03)add(d,'교통','주유','주유소',ramt(40000,70000,1000),'c4',17);
      if(R()<busy){var s=wpick(SHOP.map(function(x){return [x,x[1]]}));add(d,'쇼핑',s[0],s[0],ramt(s[2],s[3],100),R()<.7?'c3':'c2',wpick([[21,5],[22,5],[23,4],[12,3],[0,2],[19,2]]))}
      if(R()<.25)add(d,'생활','편의점','편의점',ramt(2000,9000,100),'c1',rpick([8,13,20,22]));
      if(R()<.05)add(d,'문화·여가','영화','CGV',rpick([14000,15000,28000]),'c2',rpick([19,20]));
      if(R()<.03)add(d,'문화·여가','공연·전시','공연·전시',ramt(25000,90000,1000),'c2',rpick([15,19]));
      if(R()<.07)add(d,'건강','병원·약국','병원·약국',ramt(4000,40000,100),'c1',rpick([10,11,17]));
      if(d===3&&mk!==NOW_KEY)add(d,'건강','운동','탕화쿵푸 헬스장',55000,'c5',7);
      if(d===5)add(d,'문화·여가','구독','영상 구독',14900,'c2',3);
      if(d===15&&15<=last)add(d,'문화·여가','구독','음악 구독',10900,'c2',3);
      if(d===20)add(d,'생활','공과금','관리비·공과금',ramt(60000,95000,100),'c2',10);
      if(d===25&&25<=last)add(d,'생활','통신비','통신요금',59000,'c2',9);
    }
  });
  return tx;
}
var TX=gen();
TX.forEach(function(t){if(t.card==='c1'&&t.id%2===0)t.card='c5'});
(function(){
  var n=2000;
  function x(id,d,cat,sub,mer,amt,card,hour){TX.push({id:id,d:d,cat:cat,sub:sub,merchant:mer,amount:amt,card:card,hour:hour})}
  [['2026-07-14',39900],['2026-08-22',64000],['2026-09-06',47500],['2026-10-18',52900],['2026-11-09',71000],['2026-12-08',62400]].forEach(function(r){x(n++,r[0],'쇼핑','에이블리','에이블리',r[1],'c3',22)});
  x(n++,'2026-12-09','쇼핑','올리브영','올리브영',66000,'c3',21);
  x(3001,'2026-12-12','식비','한식','소담 백반',9000,'c1',12);
  x(3002,'2026-12-12','건강','운동','탕화쿵푸 헬스장',55000,'c5',7);
  x(3003,'2026-12-12','문화·여가','영화','CGV',14000,'c2',19);
})();
var nextId=5000;
try{var ex=JSON.parse(localStorage.getItem('finote.extra')||'[]');if(Array.isArray(ex))ex.forEach(function(t){TX.push(t)})}catch(e){}

/* ---------- helpers ---------- */
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function won(n){return Math.round(n).toLocaleString('ko-KR')+'원'}
function man(n){return Math.round(n/10000).toLocaleString('ko-KR')+'만'}
function sum(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i].amount;return s}
function mk(t){return t.d.slice(0,7)}
function dd(t){return +t.d.slice(8)}
function pct(a,b){return b?Math.round(a/b*100):0}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function agg(arr,fn){var m={},o=[];arr.forEach(function(t){var k=fn(t);if(!m[k]){m[k]={k:k,v:0,n:0};o.push(m[k])}m[k].v+=t.amount;m[k].n++});return o.sort(function(a,b){return b.v-a.v})}
function card(id){return CARDS.filter(function(c){return c.id===id})[0]}
function catColor(c){return 'var('+(CATS[c]?CATS[c].c:'--c5')+')'}
function mlabel(k){return (+k.slice(5))+'월'}
function dow(d){return new Date(d+'T00:00:00').getDay()}
function nice(x){var p=Math.pow(10,Math.floor(Math.log10(x))),n=x/p,a=[1,1.5,2,2.5,3,4,5,6,8,10];for(var i=0;i<a.length;i++)if(n<=a[i])return a[i]*p;return 10*p}
var prevKey=MONTHS[MONTHS.length-2];
var state={view:'overview',card:'all',tcard:'all',tcat:'all',tmonth:NOW_KEY,q:'',limit:25,amode:'month',acat:null};
function F(){return state.card==='all'?TX:TX.filter(function(t){return t.card===state.card})}

/* ---------- charts ---------- */
function barChart(el,items,o){
  o=o||{};var h=o.h||220,W=Math.max(260,el.clientWidth||600),pl=42,pr=6,pt=20,pb=26,iw=W-pl-pr,ih=h-pt-pb;
  var max=Math.max.apply(null,[1].concat(items.map(function(i){return i.value})));
  var step=nice(max/4),top=step*Math.ceil(max/step),n=items.length,slot=iw/n,gap=Math.min(22,slot*.3),bw=slot-gap;
  var s='<svg viewBox="0 0 '+W+' '+h+'" width="'+W+'" height="'+h+'" role="img" aria-label="'+esc(o.label||'막대 차트')+'">';
  for(var k=0;k<=Math.round(top/step);k++){var v=k*step,y=pt+ih-v/top*ih;s+='<line class="gl" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'"/><text class="ax" x="'+(pl-8)+'" y="'+(y+4)+'" text-anchor="end">'+(v===0?'0':man(v))+'</text>'}
  items.forEach(function(it,i){var x=pl+i*slot+gap/2,bh=it.value/top*ih,y=pt+ih-bh;
    s+='<rect class="bar'+(it.partial?' partial':'')+(i===o.hi?' hi':'')+'" x="'+x+'" y="'+y+'" width="'+bw+'" height="'+Math.max(bh,0)+'" rx="6"><title>'+esc(it.label)+' '+won(it.value)+'</title></rect>';
    s+='<text class="ax" x="'+(x+bw/2)+'" y="'+(h-8)+'" text-anchor="middle">'+esc(it.label)+'</text>';
    if(o.vals!==false&&it.value>0)s+='<text class="val" x="'+(x+bw/2)+'" y="'+(y-6)+'" text-anchor="middle">'+man(it.value)+'</text>'});
  el.innerHTML=s+'</svg>';
}
function dailyChart(el,vals,today,pace){
  var h=220,W=Math.max(280,el.clientWidth||600),pl=42,pr=6,pt=20,pb=26,iw=W-pl-pr,ih=h-pt-pb,n=vals.length;
  var max=Math.max.apply(null,[pace*1.15].concat(vals)),step=nice(max/4),top=step*Math.ceil(max/step),slot=iw/n,bw=Math.max(3,slot*.68);
  var s='<svg viewBox="0 0 '+W+' '+h+'" width="'+W+'" height="'+h+'" role="img" aria-label="일별 소비 막대 차트">';
  for(var k=0;k<=Math.round(top/step);k++){var v=k*step,y=pt+ih-v/top*ih;s+='<line class="gl" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'"/><text class="ax" x="'+(pl-8)+'" y="'+(y+4)+'" text-anchor="end">'+(v===0?'0':man(v))+'</text>'}
  vals.forEach(function(v,i){var d=i+1,x=pl+i*slot+(slot-bw)/2,bh=d>today?3:Math.max(v/top*ih,1.5),y=pt+ih-bh;
    s+='<rect class="bar'+(d>today?' future':d===today?' today':'')+'" x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="2.5"><title>'+d+'일 '+(d>today?'':won(v))+'</title></rect>';
    if(d===1||d%5===0)s+='<text class="ax" x="'+(x+bw/2)+'" y="'+(h-8)+'" text-anchor="middle">'+d+'</text>'});
  var py=pt+ih-pace/top*ih;
  s+='<line class="pace" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+py+'" y2="'+py+'"/><text class="pace-t" x="'+(W-pr)+'" y="'+(py-6)+'" text-anchor="end">하루 예산 '+won(Math.round(pace/100)*100)+'</text>';
  el.innerHTML=s+'</svg>';
}
function donut(rows,total,size){
  size=size||176;var r=size/2-16,c=2*Math.PI*r,off=0,s='<svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" role="img" aria-label="카테고리별 비중">';
  s+='<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="var(--surface-2)" stroke-width="26"/>';
  rows.forEach(function(x){var len=Math.max(x.v/total*c-2,0);s+='<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+catColor(x.k)+'" stroke-width="26" stroke-dasharray="'+len+' '+(c-len)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 '+size/2+' '+size/2+')"><title>'+esc(x.k)+' '+won(x.v)+'</title></circle>';off+=x.v/total*c});
  s+='<text class="donut-c1" x="'+size/2+'" y="'+(size/2-4)+'" text-anchor="middle">총 사용액</text><text class="donut-c2" x="'+size/2+'" y="'+(size/2+20)+'" text-anchor="middle">'+man(total)+'원</text></svg>';
  return s;
}
function hbars(rows,total,colorFn){
  if(!rows.length)return '<p class="empty">표시할 내역이 없어요.</p>';
  var max=rows[0].v;
  return rows.map(function(r,i){return '<div class="hb'+(i===0?' first':'')+'"><div class="k">'+esc(r.k)+'<small>'+r.n+'건</small></div><div class="track"><i style="width:'+Math.max(r.v/max*100,2)+'%;--bar:'+(colorFn?colorFn(r,i):'var(--red)')+'"></i></div><div class="v">'+won(r.v)+'<small>'+pct(r.v,total)+'%</small></div></div>'}).join('');
}
function catList(rows,total,selectable){
  return '<div class="catlist">'+rows.map(function(x){
    var inner='<span class="dot" style="background:'+catColor(x.k)+'"></span><span>'+esc(x.k)+'</span><span class="pc">'+pct(x.v,total)+'%</span><span class="am">'+won(x.v)+'</span>';
    return selectable?'<button type="button" data-act="acat" data-id="'+esc(x.k)+'" aria-pressed="'+(state.acat===x.k)+'">'+inner+'</button>':'<div class="row">'+inner+'</div>';
  }).join('')+'</div>';
}
function tagHTML(t){return '<span class="tag"><b style="background:'+catColor(t.cat)+'"></b>'+esc(t.cat)+' · '+esc(t.sub)+'</span>'}
function dateKo(d){var dt=new Date(d+'T00:00:00');return (dt.getMonth()+1)+'월 '+dt.getDate()+'일 '+['일','월','화','수','목','금','토'][dt.getDay()]}

/* ---------- views ---------- */
var main=$('#main');
var V={};

V.overview=function(){
  var h=new Date().getHours(),g=h>=5&&h<12?'Good morning':h>=12&&h<18?'Good afternoon':'Good evening';
  return {html:
  '<header class="pagehead"><div><p class="eyebrow">Dashboard</p><h1>'+g+',<br><span>Welcome to Finote.</span></h1><p class="sub">2026년 12월 12일 토요일 기준 · 등록된 카드 '+CARDS.length+'장 · 체크카드와 신용카드를 한 번에 봅니다.</p></div><span class="badge">예시 데이터</span></header>'+
  '<section class="ov-top"><div class="panel"><div class="panel-h"><h2>내 카드</h2><div class="chips"><button type="button" class="chip" data-act="card" data-id="all" id="chip-all">전체 카드</button></div></div><div class="stack" id="stack">'+CARDS.map(function(c){return '<button type="button" class="ccard" data-act="card" data-id="'+c.id+'" style="--bgc:'+c.bg+';--fgc:'+c.fg+'" aria-label="'+c.name+' 선택"><span class="cc-top"><span>'+c.name+'</span><span class="cc-type">'+c.type+'</span></span><span class="cc-chip"></span><span class="cc-num">•••• •••• •••• '+c.last+'</span><span class="cc-bot"><small>이번 달 사용</small><b data-cc="'+c.id+'"></b></span></button>'}).join('')+'</div><div class="cardlist" id="cardlist"></div></div>'+
  '<div class="ov-stats" id="ov-stats"></div></section>'+
  '<section class="grid-2"><div class="panel"><div class="panel-h"><h2>월별 소비 추이</h2><p id="trend-note"></p></div><div id="ov-trend"></div></div><div class="panel"><div class="panel-h"><h2>이번 달 카테고리</h2><p>12월 1일 – 12일</p></div><div id="ov-donut"></div></div></section>',
  after:function(){layoutStack();drawOverview()}};
};
function layoutStack(){
  var ids=CARDS.map(function(c){return c.id}),order=state.card==='all'?ids:[state.card].concat(ids.filter(function(i){return i!==state.card}));
  order.forEach(function(id,i){var el=$('.ccard[data-id="'+id+'"]');if(el){el.style.setProperty('--i',i);el.setAttribute('aria-pressed',state.card===id)}});
  var all=$('#chip-all');if(all)all.setAttribute('aria-pressed',state.card==='all');
}
function drawOverview(){
  var d=F(),cur=d.filter(function(t){return mk(t)===NOW_KEY}),pv=d.filter(function(t){return mk(t)===prevKey&&dd(t)<=NOW_DAY});
  var cs=sum(cur),ps=sum(pv),diff=ps?Math.round((cs-ps)/ps*100):0;
  CARDS.forEach(function(c){var el=$('[data-cc="'+c.id+'"]');if(el)el.textContent=won(sum(TX.filter(function(t){return t.card===c.id&&mk(t)===NOW_KEY})))});
  var allCur=TX.filter(function(t){return mk(t)===NOW_KEY}),allSum=sum(allCur);
  $('#cardlist').innerHTML=CARDS.map(function(c){var v=sum(allCur.filter(function(t){return t.card===c.id}));return '<button type="button" data-act="card" data-id="'+c.id+'" aria-pressed="'+(state.card===c.id)+'"><span class="dot" style="background:'+c.dot+'"></span><span class="nm">'+c.name+'<small>'+c.type+'카드 · '+c.last+'</small></span><span class="am">'+won(v)+'</span></button>'}).join('');
  var chk=sum(allCur.filter(function(t){return card(t.card).type==='체크'})),cr=allSum-chk;
  var who=state.card==='all'?'모든 카드':card(state.card).name;
  $('#ov-stats').innerHTML=
   '<div class="tile wide"><span class="lbl">이번 달 사용액 · '+who+'</span><span class="big">'+won(cs)+'</span><span class="delta '+(diff>0?'up':'down')+'">'+(diff===0?'지난달 같은 기간과 비슷해요':'지난달 같은 기간보다 '+(diff>0?'▲ ':'▼ ')+Math.abs(diff)+'%')+'</span><span class="note">지난달 1일–12일 '+won(ps)+'</span></div>'+
   '<div class="tile"><span class="lbl">하루 평균</span><span class="big">'+won(cs/NOW_DAY)+'</span><span class="note">12일 기준</span></div>'+
   '<div class="tile"><span class="lbl">결제 건수</span><span class="big">'+cur.length+'<small>건</small></span><span class="note">건당 평균 '+won(cur.length?cs/cur.length:0)+'</span></div>'+
   '<div class="tile wide"><span class="lbl">체크카드 · 신용카드 비중 (전체 카드)</span><div class="split" aria-hidden="true"><i style="width:'+pct(chk,allSum)+'%;background:var(--c4)"></i><i style="width:'+pct(cr,allSum)+'%;background:var(--wine)"></i></div><div class="legend"><span><b style="background:var(--c4)"></b>체크 '+pct(chk,allSum)+'% · '+won(chk)+'</span><span><b style="background:var(--wine)"></b>신용 '+pct(cr,allSum)+'% · '+won(cr)+'</span></div></div>';
  var items=MONTHS.map(function(k){return {label:mlabel(k),value:sum(d.filter(function(t){return mk(t)===k})),partial:k===NOW_KEY}});
  $('#trend-note').textContent=who+' · 12월은 12일까지';
  barChart($('#ov-trend'),items,{hi:items.length-1,label:'월별 소비 추이'});
  var cats=agg(cur,function(t){return t.cat});
  $('#ov-donut').innerHTML=cs?'<div class="donut-wrap">'+donut(cats,cs)+catList(cats,cs,false)+'</div>':'<p class="empty">이번 달 내역이 없어요.</p>';
}

V.month=function(){
  var cur=TX.filter(function(t){return mk(t)===NOW_KEY}),cs=sum(cur),left=BUDGET-cs,rem=31-NOW_DAY;
  var p=Math.min(100,Math.round(cs/BUDGET*100));
  var cats=agg(cur,function(t){return t.cat});
  var big=cur.slice().sort(function(a,b){return b.amount-a.amount}).slice(0,4);
  var recent=cur.slice().sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:b.id-a.id}).slice(0,3);
  return {html:
  '<header class="pagehead ko"><div><p class="eyebrow">This month</p><h1>이 달의 소비 현황</h1><p class="sub">2026년 12월 1일 – 12일 · 모든 카드 합산</p></div><span class="badge">예시 데이터</span></header>'+
  '<section class="grid-3"><div class="tile"><span class="lbl">이번 달 누적 사용액</span><span class="big">'+won(cs)+'</span><span class="note">월 예산 '+won(BUDGET)+'</span></div><div class="tile"><span class="lbl">남은 예산</span><span class="big">'+won(Math.max(left,0))+'</span><span class="note">'+(left>=0?'남은 '+rem+'일 동안 하루 '+won(left/rem)+' 쓸 수 있어요':'예산을 '+won(-left)+' 넘었어요')+'</span></div><div class="tile"><span class="lbl">오늘까지 하루 평균</span><span class="big">'+won(cs/NOW_DAY)+'</span><span class="note">예산 기준 하루 '+won(BUDGET/31)+'</span></div></section>'+
  '<section class="panel"><div class="panel-h"><h2>예산 사용률</h2><p>'+p+'% 사용</p></div><div class="progress" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+p+'%"></i></div><div class="prow"><span>12일까지 '+won(cs)+'</span><span>월 예산 '+won(BUDGET)+'</span></div></section>'+
  '<section class="panel"><div class="panel-h"><h2>일별 소비</h2><p>점선은 월 예산을 31일로 나눈 하루 예산</p></div><div id="m-daily"></div></section>'+
  '<section class="grid-2 even"><div class="panel"><div class="panel-h"><h2>카테고리별 사용액</h2></div>'+hbars(cats,cs,function(r){return catColor(r.k)})+'</div><div class="panel"><div class="panel-h"><h2>큰 결제 TOP 4</h2></div><ul class="simple">'+big.map(function(t){return '<li><span>'+esc(t.merchant)+'<small>'+dateKo(t.d)+' · '+esc(t.cat)+' · '+card(t.card).name+'</small></span><span class="a">'+won(t.amount)+'</span></li>'}).join('')+'</ul><div class="panel-h" style="margin-top:22px"><h2>최근 결제</h2></div><ul class="simple">'+recent.map(function(t){return '<li><span>'+esc(t.merchant)+'<small>'+dateKo(t.d)+' · '+esc(t.sub)+'</small></span><span class="a">'+won(t.amount)+'</span></li>'}).join('')+'</ul></div></section>',
  after:function(){var v=[];for(var d=1;d<=31;d++)v.push(sum(cur.filter(function(t){return dd(t)===d})));dailyChart($('#m-daily'),v,NOW_DAY,BUDGET/31)}};
};

V.transactions=function(){
  return {html:
  '<header class="pagehead ko"><div><p class="eyebrow">Transactions</p><h1>소비 내역 관리</h1><p class="sub">모든 카드의 결제 내역을 찾고, 직접 추가할 수 있어요.</p></div><span class="badge">예시 데이터</span></header>'+
  '<section class="panel"><div class="filters">'+
   '<label class="field">기간<select id="t-month">'+MONTHS.slice().reverse().map(function(k){return '<option value="'+k+'"'+(state.tmonth===k?' selected':'')+'>2026년 '+mlabel(k)+'</option>'}).join('')+'<option value="all"'+(state.tmonth==='all'?' selected':'')+'>최근 6개월 전체</option></select></label>'+
   '<label class="field">카드<select id="t-card"><option value="all">모든 카드</option>'+CARDS.map(function(c){return '<option value="'+c.id+'"'+(state.tcard===c.id?' selected':'')+'>'+c.name+'</option>'}).join('')+'</select></label>'+
   '<label class="field">카테고리<select id="t-cat"><option value="all">전체</option>'+CAT_NAMES.map(function(c){return '<option'+(state.tcat===c?' selected':'')+'>'+c+'</option>'}).join('')+'</select></label>'+
   '<label class="field">가맹점 검색<input id="t-q" type="search" placeholder="예: 쿠팡, 카페" value="'+esc(state.q)+'"></label></div></section>'+
  '<section class="panel"><div class="panel-h"><h2 id="t-title">결제 내역</h2><p id="t-sum"></p></div><div class="tbl-wrap"><table><thead><tr><th>날짜</th><th>가맹점</th><th>분류</th><th>카드</th><th class="r">금액</th></tr></thead><tbody id="t-body"></tbody></table></div><div style="margin-top:16px" id="t-more"></div></section>'+
  '<section class="panel"><div class="panel-h"><h2>내역 직접 추가</h2><p>추가한 내역은 이 브라우저에 저장돼요.</p></div><form class="addform" id="t-form" autocomplete="off">'+
   '<label class="field">날짜<input id="f-date" type="date" required value="2026-12-12" max="2026-12-31" min="2026-07-01"></label>'+
   '<label class="field">가맹점<input id="f-mer" type="text" placeholder="예: 동네 카페" maxlength="30"></label>'+
   '<label class="field">금액(원)<input id="f-amt" type="number" required min="100" step="100" placeholder="12000"></label>'+
   '<label class="field">카테고리<select id="f-cat">'+CAT_NAMES.map(function(c){return '<option>'+c+'</option>'}).join('')+'</select></label>'+
   '<label class="field" id="f-sub-l">세부 항목<select id="f-sub"></select></label>'+
   '<label class="field">카드<select id="f-card">'+CARDS.map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>'}).join('')+'</select></label>'+
   '<div class="full"><button class="btn" type="submit">내역 추가</button><span class="status" id="f-status" role="status"></span></div></form></section>',
  after:function(){drawTx();fillSubs()}};
};
function txFiltered(){
  var q=state.q.trim().toLowerCase();
  return TX.filter(function(t){return (state.tmonth==='all'||mk(t)===state.tmonth)&&(state.tcard==='all'||t.card===state.tcard)&&(state.tcat==='all'||t.cat===state.tcat)&&(!q||(t.merchant+t.sub+t.cat).toLowerCase().indexOf(q)>-1)}).sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:b.id-a.id});
}
function drawTx(){
  var a=txFiltered(),shown=a.slice(0,state.limit);
  $('#t-sum').textContent=a.length+'건 · 합계 '+won(sum(a));
  $('#t-body').innerHTML=shown.length?shown.map(function(t){return '<tr><td>'+dateKo(t.d)+'</td><td>'+esc(t.merchant)+'</td><td>'+tagHTML(t)+'</td><td>'+card(t.card).name+'<small>'+card(t.card).type+' · '+card(t.card).last+'</small></td><td class="r amt">'+won(t.amount)+'</td></tr>'}).join(''):'<tr><td colspan="5" class="empty">조건에 맞는 내역이 없어요.</td></tr>';
  $('#t-more').innerHTML=a.length>shown.length?'<button type="button" class="btn ghost" data-act="more">'+Math.min(25,a.length-shown.length)+'건 더 보기</button>':'';
}
function fillSubs(){var c=$('#f-cat').value;$('#f-sub').innerHTML=CATS[c].subs.map(function(s){return '<option>'+s+'</option>'}).join('')}

V.analysis=function(){
  var rng_=state.amode==='month'?TX.filter(function(t){return mk(t)===NOW_KEY}):TX;
  var cats=agg(rng_,function(t){return t.cat});
  if(!state.acat||!cats.some(function(c){return c.k===state.acat}))state.acat=cats[0].k;
  var tot=sum(rng_),cat=state.acat,ct=rng_.filter(function(t){return t.cat===cat}),cs=sum(ct),subs=agg(ct,function(t){return t.sub}),top=subs[0];
  var big=ct.slice().sort(function(a,b){return b.amount-a.amount}).slice(0,3);
  var span=state.amode==='month'?'12월 1일 – 12일':'7월 – 12월 12일';
  return {html:
  '<header class="pagehead ko"><div><p class="eyebrow">Analysis</p><h1>소비 분석</h1><p class="sub">카테고리를 고르면 어느 쇼핑몰, 어떤 음식에 썼는지 세부 항목까지 보여 드려요.</p></div><div class="chips"><button type="button" class="chip" data-act="amode" data-id="month" aria-pressed="'+(state.amode==='month')+'">이번 달</button><button type="button" class="chip" data-act="amode" data-id="all" aria-pressed="'+(state.amode==='all')+'">최근 6개월</button></div></header>'+
  '<section class="grid-2 even"><div class="panel"><div class="panel-h"><h2>카테고리별 비중</h2><p>'+span+'</p></div><div class="donut-wrap">'+donut(cats,tot)+catList(cats,tot,true)+'</div></div>'+
  '<div class="panel"><div class="panel-h"><h2>'+esc(cat)+' · '+CATS[cat].q+'</h2><p>'+won(cs)+' · '+ct.length+'건</p></div><div class="callout"><small>'+CATS[cat].top+'</small><strong>'+esc(top.k)+'</strong><span>'+won(top.v)+' · '+esc(cat)+' 사용액의 '+pct(top.v,cs)+'%</span></div><div style="margin-top:14px">'+hbars(subs,cs,function(){return catColor(cat)})+'</div></div></section>'+
  '<section class="grid-2 even"><div class="panel"><div class="panel-h"><h2>'+esc(cat)+' 월별 추이</h2></div><div id="a-trend"></div></div><div class="panel"><div class="panel-h"><h2>'+esc(cat)+' 큰 결제 TOP 3</h2></div><ul class="simple">'+big.map(function(t){return '<li><span>'+esc(t.merchant)+'<small>'+dateKo(t.d)+' · '+esc(t.sub)+' · '+card(t.card).name+'</small></span><span class="a">'+won(t.amount)+'</span></li>'}).join('')+'</ul></div></section>',
  after:function(){var items=MONTHS.map(function(k){return {label:mlabel(k),value:sum(TX.filter(function(t){return t.cat===cat&&mk(t)===k})),partial:k===NOW_KEY}});barChart($('#a-trend'),items,{h:200,hi:items.length-1,label:cat+' 월별 추이'})}};
};

V.report=function(){
  var cur=TX.filter(function(t){return mk(t)===NOW_KEY}),pv=TX.filter(function(t){return mk(t)===prevKey&&dd(t)<=NOW_DAY});
  var cs=sum(cur),ps=sum(pv),cats=agg(cur,function(t){return t.cat}),tc=cats[0],tcTx=cur.filter(function(t){return t.cat===tc.k}),ts=agg(tcTx,function(t){return t.sub})[0];
  var wkE=cur.filter(function(t){var w=dow(t.d);return w===0||w===6}),wkD=cur.filter(function(t){var w=dow(t.d);return w>0&&w<6});
  var eDays=0,dDays=0;for(var d=1;d<=NOW_DAY;d++){var w=new Date(2026,11,d).getDay();if(w===0||w===6)eDays++;else dDays++}
  var eAvg=sum(wkE)/eDays,dAvg=sum(wkD)/dDays;
  var small=cur.filter(function(t){return t.amount<10000}),cafe=cur.filter(function(t){return t.sub==='카페·디저트'});
  var night=cur.filter(function(t){return t.hour>=22||t.hour<6}),crd=sum(cur.filter(function(t){return card(t.card).type==='신용'}));
  var diff=ps?Math.round((cs-ps)/ps*100):0;
  var names=['월','화','수','목','금','토','일'],byDow=names.map(function(n,i){return {k:n+'요일',v:0,n:0}});
  cur.forEach(function(t){var i=(dow(t.d)+6)%7;byDow[i].v+=t.amount;byDow[i].n++});
  var blocks=['오전','점심','오후','저녁','심야'],hrs=['6–10시','11–13시','14–17시','18–21시','22–5시'];
  function blk(h){return h>=22||h<6?4:h<11?0:h<14?1:h<18?2:3}
  var grid=blocks.map(function(){return [0,0,0,0,0,0,0]});cur.forEach(function(t){grid[blk(t.hour)][(dow(t.d)+6)%7]+=t.amount});
  var gmax=Math.max.apply(null,[].concat.apply([],grid).concat([1]));
  var peak=byDow.slice().sort(function(a,b){return b.v-a.v})[0];
  var pcats=agg(pv,function(t){return t.cat}),chg=CAT_NAMES.map(function(c){var a=sum(cur.filter(function(t){return t.cat===c})),b=sum(pv.filter(function(t){return t.cat===c}));return {k:c,a:a,b:b,d:a-b}}).sort(function(x,y){return Math.abs(y.d)-Math.abs(x.d)});
  var tips=[];
  if(tc.k==='쇼핑'||pct(sum(cur.filter(function(t){return t.cat==='쇼핑'})),cs)>=25)tips.push('쇼핑 비중이 '+pct(sum(cur.filter(function(t){return t.cat==='쇼핑'})),cs)+'%예요. 장바구니에 담고 하루 지난 뒤 결제하면 충동구매를 줄일 수 있어요.');
  tips.push('카페·디저트가 '+cafe.length+'건 '+won(sum(cafe))+'이에요. 주 2회만 줄여도 한 달에 약 '+won(Math.round(sum(cafe)/NOW_DAY*30*0.25/1000)*1000)+'을 아낄 수 있어요.');
  tips.push('1만 원 미만 결제가 '+small.length+'건 '+won(sum(small))+'이에요. 소액 결제는 눈에 띄지 않게 쌓이니 한 번씩 확인해 보세요.');
  var lines=[
    [diff===0?'지난달 같은 기간과 거의 같아요 ('+won(ps)+' → '+won(cs)+').':'지난달 같은 기간보다 '+Math.abs(diff)+'% '+(diff>0?'더 썼어요':'덜 썼어요')+' ('+won(ps)+' → '+won(cs)+').'],
    ['평일 하루 평균은 '+won(dAvg)+', 주말은 '+won(eAvg)+'으로 '+(eAvg>dAvg?'주말에 '+Math.round((eAvg/dAvg-1)*100)+'% 더 써요':'평일에 더 많이 써요')+'.'],
    [peak.k+'에 가장 많이 썼어요 ('+won(peak.v)+', '+peak.n+'건).'],
    ['밤 10시 이후 결제가 '+night.length+'건 '+won(sum(night))+'이고 대부분 '+(agg(night,function(t){return t.cat})[0]||{k:'-'}).k+'예요.'],
    ['신용카드 사용 비중은 '+pct(crd,cs)+'%예요. 신용카드 결제분은 다음 달 결제일에 빠져나가요.']
  ];
  return {html:
  '<header class="pagehead ko"><div><p class="eyebrow">Report</p><h1>리포트</h1><p class="sub">2026년 12월 1일 – 12일 소비 습관을 정리했어요.</p></div><span class="badge">예시 데이터</span></header>'+
  '<section class="lead"><small>이번 달 한 줄 요약</small><p>이번 달은 '+tc.k+'에 가장 많이 썼고('+pct(tc.v,cs)+'%), 그중 '+ts.k+'가 '+won(ts.v)+'로 1위예요.</p></section>'+
  '<section class="grid-4"><div class="tile"><span class="lbl">하루 평균</span><span class="big">'+won(cs/NOW_DAY)+'</span></div><div class="tile"><span class="lbl">평균 결제액</span><span class="big">'+won(cs/cur.length)+'</span></div><div class="tile"><span class="lbl">1만 원 미만 결제</span><span class="big">'+small.length+'<small>건</small></span></div><div class="tile"><span class="lbl">신용카드 비중</span><span class="big">'+pct(crd,cs)+'<small>%</small></span></div></section>'+
  '<section class="grid-2 even"><div class="panel"><div class="panel-h"><h2>요일별 사용액</h2></div>'+hbars(byDow,cs,function(r){return r.k===peak.k?'var(--wine)':'var(--red)'})+'</div><div class="panel"><div class="panel-h"><h2>요일 · 시간대 지도</h2><p>진할수록 많이 썼어요</p></div><div class="heat" role="img" aria-label="요일과 시간대별 소비 지도"><span></span>'+names.map(function(n){return '<span class="h">'+n+'</span>'}).join('')+blocks.map(function(b,r){return '<span class="rl" title="'+hrs[r]+'">'+b+'</span>'+grid[r].map(function(v){var p=Math.round(v/gmax*100);return '<span class="c'+(p>55?' hot':'')+'" style="--p:'+p+'%" title="'+won(v)+'">'+(v?(v<5000?'·':man(v)):'')+'</span>'}).join('')}).join('')+'</div></div></section>'+
  '<section class="grid-2 even"><div class="panel"><div class="panel-h"><h2>지난달 같은 기간과 비교</h2></div>'+chg.map(function(c){return '<div class="chg"><span>'+c.k+'<small style="display:block;color:var(--ink-2);font-size:12px">'+won(c.b)+' → '+won(c.a)+'</small></span><b class="'+(c.d>0?'up':'down')+'">'+(c.d>0?'▲ ':'▼ ')+won(Math.abs(c.d))+'</b></div>'}).join('')+'</div><div class="panel"><div class="panel-h"><h2>이번 달 습관 메모</h2></div><ul class="insights">'+lines.map(function(l,i){return '<li><em>'+(i+1)+'</em><span>'+l[0]+'</span></li>'}).join('')+'</ul></div></section>'+
  '<section class="panel"><div class="panel-h"><h2>다음 달 제안</h2></div><ul class="insights">'+tips.map(function(t,i){return '<li><em>'+'✓'+'</em><span>'+t+'</span></li>'}).join('')+'</ul></section>'
  };
};

/* ---------- shell ---------- */
$('#nav').innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" data-v="'+n[0]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+n[2]+'</svg><span>'+n[1]+'</span></a>'}).join('');
function render(scroll){
  $$('#nav a').forEach(function(a){if(a.dataset.v===state.view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  var v=V[state.view]();main.innerHTML=v.html;if(v.after)v.after();
  if(scroll){window.scrollTo(0,0)}
}
function route(){var h=location.hash.slice(1);state.view=VIEWS.indexOf(h)>-1?h:'overview';state.limit=25;render(true)}
window.addEventListener('hashchange',route);
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(state.view==='overview')drawOverview();else render(false)},180)});

main.addEventListener('click',function(e){
  var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,id=b.dataset.id;
  if(a==='card'){state.card=(id===state.card&&id!=='all')?'all':id;layoutStack();drawOverview()}
  else if(a==='acat'){state.acat=id;render(false)}
  else if(a==='amode'){state.amode=id;state.acat=null;render(false)}
  else if(a==='more'){state.limit+=25;drawTx()}
});
main.addEventListener('change',function(e){
  var id=e.target.id;
  if(id==='t-month'){state.tmonth=e.target.value;state.limit=25;drawTx()}
  else if(id==='t-card'){state.tcard=e.target.value;state.limit=25;drawTx()}
  else if(id==='t-cat'){state.tcat=e.target.value;state.limit=25;drawTx()}
  else if(id==='f-cat'){fillSubs()}
});
main.addEventListener('input',function(e){if(e.target.id==='t-q'){state.q=e.target.value;state.limit=25;drawTx()}});
main.addEventListener('submit',function(e){
  if(e.target.id!=='t-form')return;e.preventDefault();
  var amt=+$('#f-amt').value,date=$('#f-date').value,sub=$('#f-sub').value;
  if(!date||!(amt>0))return;
  var t={id:++nextId,d:date,cat:$('#f-cat').value,sub:sub,merchant:($('#f-mer').value.trim()||sub),amount:Math.round(amt),card:$('#f-card').value,hour:12};
  TX.push(t);
  try{var ex=JSON.parse(localStorage.getItem('finote.extra')||'[]');ex.push(t);localStorage.setItem('finote.extra',JSON.stringify(ex))}catch(err){}
  if(MONTHS.indexOf(date.slice(0,7))>-1&&state.tmonth!=='all')state.tmonth=date.slice(0,7);
  $('#f-mer').value='';$('#f-amt').value='';
  $('#f-status').textContent='추가했어요: '+t.merchant+' '+won(t.amount);
  render(false);setTimeout(function(){var s=$('#f-status');if(s)s.textContent='추가했어요: '+t.merchant+' '+won(t.amount)},0);
});
route();
})();
