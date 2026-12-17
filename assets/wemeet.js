{
const P={
p1:{n:'라떼',a:30,j:'간호 직군',r:'수성구',km:2.1},
p2:{n:'모카',a:33,j:'교육 직군',r:'달서구',km:5.4},
p3:{n:'유자',a:29,j:'사무 직군',r:'중구',km:3.0},
p4:{n:'보리',a:31,j:'디자인 직군',r:'북구',km:6.2},
p5:{n:'하루',a:34,j:'공공 직군',r:'수성구',km:1.2,contact:true},
p6:{n:'단비',a:28,j:'금융 직군',r:'동구',km:4.8},
p7:{n:'솔',a:32,j:'의료 직군',r:'구미',km:38},
p8:{n:'여름',a:30,j:'연구 직군',r:'경산',km:11,co:'A사'}};
const REG=['수성구','달서구','중구','동구','서구','남구','북구','달성군','경산','구미','포항'];
const JOB=['사무 직군','공공 직군','교육 직군','의료 직군','간호 직군','금융 직군','연구 직군','IT 직군','디자인 직군','전문 직군','자영업'];
const PRICE={rot:35000,one:20000},KIND={rot:'로테이션 신청권',one:'1대1 신청권'};
const PAY=[{k:'card',n:'신용·체크카드',i:'credit-card'},{k:'kakao',n:'카카오페이',i:'message-circle'},{k:'naver',n:'네이버페이',i:'circle-letter-n'},{k:'toss',n:'토스페이',i:'wallet'},{k:'phone',n:'휴대폰 결제',i:'device-mobile'},{k:'bank',n:'계좌이체',i:'building-bank'}];
const PN=Object.fromEntries(PAY.map(x=>[x.k,x.n]));
const CPT=[{n:'친구 추천 5,000원 할인',won:5000},{n:'후기 작성 3,000원 할인',won:3000},{n:'겨울 이벤트 10% 할인',pct:10}];
const init=()=>({view:'member',mtab:'home',atab:'dash',live:null,
me:{st:'new',step:1,n:'데모 회원',by:1994,h:176,r:'달서구',co:'대구은행',dept:'여신기획팀 대리',j:'금융 직군',smoke:'비흡연',drink:'가끔',docs:{face:false,body:false,job:false},reason:'',warn:0,ban:false},
toRate:[],rd:{},rated:{},rcv:{good:4,ok:1,bad:0},rcvTags:['시간을 잘 지켰어요','대화가 편했어요'],preps:[],
mlist:[{id:'u1',n:'익명 회원 P',a:35,g:'남',good:2,ok:1,bad:4,tags:['늦거나 연락 없이 불참','무례한 태도'],warn:1,ban:false},{id:'u2',n:'익명 회원 Q',a:30,g:'여',good:9,ok:2,bad:0,tags:['대화가 편했어요'],warn:0,ban:false}],
tk:{rot:0,one:0},cp:[{id:'c1',n:'첫 참가 30% 할인',pct:30,used:false}],
pays:[{id:'y1',who:'익명 회원 K',kind:'rot',price:35000,m:'kakao',st:'done',at:'12/17 20:14'},{id:'y2',who:'익명 회원 L',kind:'one',price:20000,m:'card',st:'done',at:'12/17 21:02'},{id:'y3',who:'익명 회원 M',kind:'rot',price:35000,m:'bank',st:'wait',code:'WM-2231',at:'12/18 09:40'}],
ss:[
{id:'s1',d:'12/19(토) 14:00',pl:'수성구 카페',age:'28~35세',m:6,wn:7,w:['p1','p3','p6','p4'],likes:['p1','p6']},
{id:'s2',d:'12/20(일) 13:00',pl:'동성로',age:'27~34세',m:3,wn:6,w:['p5','p4','p6'],likes:['p4']},
{id:'s3',d:'12/26(토) 19:00',pl:'수성못',age:'30~38세',m:5,wn:5,w:['p2','p7','p1'],likes:['p7']},
{id:'s4',d:'12/27(일) 14:00',pl:'구미 인동',age:'28~36세',m:4,wn:6,w:['p8','p7','p3'],likes:['p3']}].map(s=>({st:'open',ap:false,in:false,pub:false,disc:false,done:false,...s})),
slots:[{id:'h1',t:'1/3(토) 14:00',pl:'수성구',m:4,w:2},{id:'h2',t:'1/4(일) 18:00',pl:'동성로',m:2,w:5},{id:'h3',t:'1/8(목) 19:30',pl:'수성못',m:3,w:3}],
hope:{},met:{p2:'11/14 로테이션'},ideal:{min:28,max:32,km:15},block:{contact:true,co:'A사'},
one:{},oneMode:'pick',match:null,mreq:[{id:'r1',who:'익명 회원 J',a:34,j:'IT 직군',when:'주말 오후',memo:'조용한 카페 선호'}],
rev:[{id:'v1',n:'익명 신청자 A',a:29,g:'여',r:'수성구',co:'OO초등학교',dept:'교사',j:'교육 직군'},{id:'v2',n:'익명 신청자 B',a:33,g:'남',r:'경산',co:'OO연구소',dept:'선임연구원',j:'연구 직군'}],
posts:[{id:'q1',t:'수성못 근처 첫 만남 하기 좋은 카페 추천해 주세요.',rep:false},{id:'q2',t:'로테이션 처음인데 복장은 어느 정도로 가면 될까요?',rep:false},{id:'q3',t:'지난 회차에 나온 A사 다니는 분 실명 아시는 분?',rep:'hold'}],
noti:[],chat:[],day:null,sheet:null,seq:1});
const S=init();
const $=id=>document.getElementById(id);
const won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<i class="ti ti-${n}" aria-hidden="true"></i>`;
const opts=(a,v)=>a.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('');
const fmt=t=>'0:'+String(t).padStart(2,'0');
const getS=id=>S.ss.find(x=>x.id===id);
const age=()=>2026-S.me.by;
const now=()=>{const d=new Date();return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const isAcq=id=>!!((S.block.contact&&P[id].contact)||(S.block.co&&P[id].co===S.block.co));
const isIdeal=id=>{const p=P[id],i=S.ideal;return p.a>=i.min&&p.a<=i.max&&p.km<=i.km};
const info=s=>({acq:s.w.filter(isAcq).length,met:s.w.filter(x=>S.met[x]).length,ideal:s.w.filter(x=>isIdeal(x)&&!isAcq(x)&&!S.met[x]).length});
const myWait=()=>S.pays.find(p=>p.who==='me'&&p.st==='wait');
const unread=()=>S.noti.filter(x=>!x.read).length;
const cnt=()=>({rev:S.rev.length+(S.me.st==='pending'?1:0),dep:S.pays.filter(p=>p.st==='wait').length,one:S.mreq.length+(S.match&&S.match.st==='req'?1:0),rep:S.posts.filter(p=>p.rep==='hold').length+S.preps.length,mn:mrows().filter(u=>grade(u)==='주의'&&!u.ban).length});
const mrows=()=>[{id:'me',n:S.me.n,a:2026-S.me.by,g:'남',...S.rcv,tags:S.rcvTags,warn:S.me.warn,ban:S.me.ban,me:1},...S.mlist];
const empty=t=>`<div class="card"><div class="s">${t}</div></div>`;
function price(kind,cid){let p=PRICE[kind];const c=S.cp.find(x=>x.id===cid);if(c)p=c.pct?Math.round(p*(100-c.pct)/100):Math.max(0,p-c.won);return p}
const tt={};
function toast(w,m){const o=$(w==='m'?'mo':'ao');if(!o)return;o.querySelectorAll('.toast').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;o.appendChild(t);clearTimeout(tt[w]);tt[w]=setTimeout(()=>{const a=t.animate?.([{opacity:1},{opacity:0,transform:'translateY(6px) scale(.98)',filter:'blur(4px)'}],{duration:220,easing:'ease-in'});a?a.onfinish=()=>t.remove():t.remove()},2600)}
function notify(t){S.noti.unshift({t,at:now(),read:false});toast('m',t)}
const RV=[['good','좋았어요','mood-smile'],['ok','보통','mood-empty'],['bad','아쉬웠어요','mood-sad']];
const TG=['시간을 잘 지켰어요','대화가 편했어요','프로필과 같았어요'],TB=['늦거나 연락 없이 불참','프로필과 달랐어요','무례한 태도','불쾌한 언행(신고)'];
const grade=r=>{const t=r.good+r.ok+r.bad;return !t?'평가 없음':r.bad/t>=.3?'주의':r.good/t>=.7?'아주 좋음':'좋음'};
const toRateAdd=id=>{if(!S.toRate.includes(id)&&!S.rated[id])S.toRate.push(id)};
function ok(){if(S.me.st==='ok'&&S.me.ban){toast('m','매너 평가 누적으로 이용이 제한된 상태예요.');return false}if(S.me.st==='ok')return true;toast('m',S.me.st==='new'?'가입을 먼저 마쳐 주세요.':'가입 심사가 끝나면 이용할 수 있어요.');return false}
const chips=s=>{const f=info(s);return (f.ideal?`<span class="chip i">${ic('heart')}이상형 ${f.ideal}명</span>`:'')+(f.acq?`<span class="chip w">${ic('user-off')}아는 분 있음</span>`:'')+(f.met?`<span class="chip w">${ic('history')}전에 만난 분 ${f.met}명</span>`:'')+(s.disc===true?`<span class="chip n">${ic('discount-2')}남성 할인 중</span>`:'')+(s.isNew?`<span class="chip n">${ic('sparkles')}희망 시간대로 열린 회차</span>`:'')};
function sessCard(s){const st=s.st==='cancel'?'<span class="chip w">취소됨</span>':s.done?'<span class="chip o">참가 완료</span>':s.ap?'<span class="chip o">신청 완료</span>':'';
const act=s.st==='cancel'||s.done?'':s.ap?`<button class="btn p sm" data-act="enter" data-id="${s.id}">${ic('qrcode')}${S.day&&S.day.sid===s.id?'진행 화면으로':'당일 입장'}</button><button class="btn sm" data-act="cancel" data-id="${s.id}">신청 취소</button>`:s.m>=7?'<span class="s">남성 정원이 찼어요</span>':`<button class="btn p sm" data-act="apply" data-id="${s.id}">신청하기</button>`;
return `<div class="card"><div class="row"><div class="grow"><div class="t">${s.d}</div><div class="s">${s.pl} · ${s.age} · 남 ${s.m}/7 · 여 ${s.wn}/7</div></div>${st}</div><div class="row">${chips(s)}</div>${act?`<div class="row">${act}</div>`:''}</div>`}

/* ---------- 회원 앱 ---------- */
const M={
join(){const m=S.me,st=m.step;
const head=`<h2>위밋 가입</h2><div class="steps">${['기본 정보','직장 정보','사진·서류','이상형·차단'].map((x,i)=>`<span class="${i+1<=st?'on':''}">${x}</span>`).join('')}</div>`;
if(st===1)return head+`<div class="card form">
<label>닉네임<input id="fn" value="${esc(m.n)}" maxlength="10"></label>
<div class="two"><label>출생연도<input id="fby" type="number" value="${m.by}" min="1960" max="2007"></label><label>키(cm)<input id="fh" type="number" value="${m.h}" min="140" max="210"></label></div>
<div class="two"><label>거주지<select id="fr">${opts(REG,m.r)}</select></label><label>성별<select id="fg" disabled><option>남</option></select></label></div>
<div class="two"><label>흡연<select id="fsm">${opts(['비흡연','흡연'],m.smoke)}</select></label><label>음주<select id="fdr">${opts(['안 마심','가끔','자주'],m.drink)}</select></label></div>
</div><div class="s">실제 앱에서는 이 단계 앞에 휴대폰 본인인증이 들어갑니다. 데모에서 성별은 남으로 고정입니다.</div><button class="btn p" data-act="j1">다음</button>`;
if(st===2)return head+`<div class="card form">
<label>직장명<input id="fco" value="${esc(m.co)}" maxlength="30"></label>
<label>부서·직무·직책<input id="fdept" value="${esc(m.dept)}" maxlength="30"></label>
<label>직군 (다른 회원에게 보이는 유일한 직장 정보)<select id="fj">${opts(JOB,m.j)}</select></label>
</div><div class="card note">${ic('lock')}<div><div class="t">직장명과 직무는 운영진만 봅니다</div><div class="s">다음 단계에서 올리는 재직증명서와 대조해 인증하고, 다른 회원에게는 직군만 보입니다. 직장명은 같은 회사 사람 차단에도 쓰입니다.</div></div></div>
<div class="row"><button class="btn grow" data-act="jback">이전</button><button class="btn p grow" data-act="j2">다음</button></div>`;
if(st===3){const D=[['face','얼굴 사진','user'],['body','전신 사진','user-square'],['job','재직증명서','file-certificate']];
return head+(m.reason?`<div class="card note">${ic('alert-triangle')}<div><div class="t">반려 사유: ${esc(m.reason)}</div><div class="s">해당 항목을 다시 올려 주세요.</div></div></div>`:'')+`<div class="card">${D.map(([k,n,i])=>`<div class="li"><div class="ph">${ic(i)}${m.docs[k]?'제출됨':''}</div><div class="grow"><div class="t">${n}</div><div class="s">${k==='job'?`직장명 "${esc(m.co)}"이 서류와 같아야 합니다. 발급 1개월 이내.`:k==='face'?'정면, 보정 없는 사진':'최근 3개월 이내'}</div></div>${m.docs[k]?`<span class="chip o">${ic('check')}제출됨</span>`:`<button class="btn sm" data-act="jdoc" data-id="${k}">올리기 (예시)</button>`}</div>`).join('')}</div>
<div class="s">데모에서는 실제 파일을 올리지 않습니다. 사진은 운영진이 사진 기준으로 심사합니다.</div><div class="row"><button class="btn grow" data-act="jback">이전</button><button class="btn p grow" data-act="j3">다음</button></div>`}
return head+`<div class="card form"><div class="t">이상형 조건</div>
<div class="two"><label>최소 나이<input id="jmin" type="number" value="${S.ideal.min}" min="20" max="50"></label><label>최대 나이<input id="jmax" type="number" value="${S.ideal.max}" min="20" max="50"></label></div>
<label>거리 (km 이내)<input id="jkm" type="number" value="${S.ideal.km}" min="1" max="100"></label></div>
<div class="card form"><div class="t">아는 사람 차단</div>
<label class="ck"><input type="checkbox" id="jct" ${S.block.contact?'checked':''}>내 연락처에 있는 사람과 매칭하지 않기</label>
<label>추가로 차단할 직장·학교<input id="jbco" value="${esc(S.block.co)}" maxlength="30"></label>
<div class="s">내 직장 "${esc(m.co)}" 사람은 자동으로 차단됩니다.</div></div>
<div class="row"><button class="btn grow" data-act="jback">이전</button><button class="btn p grow" data-act="j4">심사 요청</button></div>`},
home(){const m=S.me,ap=S.ss.filter(s=>s.ap&&!s.done&&s.st!=='cancel');let h='';
if(m.st==='pending')h+=`<div class="card note">${ic('hourglass')}<div><div class="t">가입 심사 중이에요</div><div class="s">운영진이 사진과 재직증명서를 확인하고 있어요. 관리자 앱 → 가입 심사에서 승인해 보세요.</div></div></div>`;
if(m.st==='rejected')h+=`<div class="card note">${ic('alert-triangle')}<div class="grow"><div class="t">가입이 반려되었어요</div><div class="s">사유: ${esc(m.reason)}</div><div class="row" style="margin-top:6px"><button class="btn p sm" data-act="resubmit">다시 제출하기</button></div></div></div>`;
if(m.ban)h+=`<div class="card note">${ic('ban')}<div><div class="t">이용이 제한되었어요</div><div class="s">매너 평가 누적으로 30일간 회차 신청과 1대1 이용이 제한됩니다.</div></div></div>`;
if(S.toRate.length)h+=`<div class="card note">${ic('mood-smile')}<div class="grow"><div class="t">매너 평가할 분이 ${S.toRate.length}명 있어요</div><div class="s">익명으로 남겨지고, 추천과 운영에 반영됩니다.</div><div class="row" style="margin-top:6px"><button class="btn p sm" data-tab="rate">평가하기</button></div></div></div>`;
const nn=S.noti.filter(x=>!x.read).slice(0,3);
if(nn.length)h+=`<div class="card"><div class="row"><div class="t grow">${ic('bell')} 새 알림 ${unread()}개</div><button class="btn sm" data-act="noti">모두 보기</button></div>${nn.map(x=>`<div class="s">${esc(x.t)}</div>`).join('')}</div>`;
const best=S.ss.filter(s=>!s.ap&&!s.done&&s.st==='open'&&s.m<7).sort((a,b)=>{const x=info(a),y=info(b);return (y.ideal-y.acq*5-y.met*5)-(x.ideal-x.acq*5-x.met*5)})[0];
h+=`<div class="tiles"><div class="tile"><b>${S.tk.rot+S.tk.one}</b><span>보유 신청권</span></div><div class="tile"><b>${S.ss.filter(s=>s.st==='open'&&!s.done&&info(s).ideal).length}</b><span>이상형 있는 회차</span></div><div class="tile"><b>${Object.keys(S.met).length}</b><span>만남 기록</span></div></div>`;
h+=`<h2>신청한 회차</h2>${ap.length?ap.map(sessCard).join(''):empty('아직 신청한 회차가 없습니다.')}`;
if(best)h+=`<h2>나에게 맞는 회차</h2>${sessCard(best)}`;
h+=`<div class="card"><div class="t">이 데모에서 해볼 것</div><div class="s">1. 가입 → 관리자 앱 "가입 심사"에서 승인<br>2. 신청권 결제 (계좌이체는 관리자 앱 "결제·입금"에서 확인)<br>3. 회차 신청 → 당일 입장 → 라운드마다 호감 표시 → 최종 선택 제출<br>4. 관리자 앱 "회차 운영"에서 입장 확인과 결과 공개<br>5. 만남 후 매너 평가 → 관리자 앱 "매너 관리"·"신고"</div></div>`;
return h},
rot(){return `<h2>로테이션 회차</h2><div class="s">알림은 내 차단 목록, 만남 기록, 이상형 조건으로 계산됩니다. 누가 아는 사람인지는 알려드리지 않습니다.</div>${S.ss.filter(s=>s.st!=='cancel'||s.ap).map(sessCard).join('')}
<h2>원하는 시간대가 없나요?</h2><div class="card"><div class="s">희망 시간대를 등록해 두면, 같은 시간대 희망자가 모였을 때 운영진이 회차를 엽니다. 열리면 먼저 알려드려요.</div>${S.slots.map(x=>`<div class="li"><div class="grow">${x.t} · ${x.pl}</div><button class="btn sm ${S.hope[x.id]?'p':''}" data-act="hope" data-id="${x.id}" aria-pressed="${!!S.hope[x.id]}">${S.hope[x.id]?ic('check')+'등록함':'등록'}</button></div>`).join('')||'<div class="s">지금 등록할 수 있는 시간대가 없습니다.</div>'}</div>`},
one(){const seg=`<div class="seg" role="group" aria-label="1대1 방식"><button data-act="omode" data-id="pick" aria-pressed="${S.oneMode==='pick'}">직접 고르기</button><button data-act="omode" data-id="mgr" aria-pressed="${S.oneMode==='mgr'}">매니저 주선</button></div>`;
if(S.oneMode==='pick'){const list=Object.keys(P).filter(id=>!isAcq(id)&&!S.met[id]).sort((a,b)=>(isIdeal(b)-isIdeal(a))||P[a].km-P[b].km);
return seg+`<div class="s">아는 분과 전에 만난 분은 빠지고, 이상형 일치와 가까운 거리 순으로 보입니다. 직장은 직군만 보입니다.</div>${list.map(id=>{const p=P[id],o=S.one[id];
return `<div class="card"><div class="row"><div class="av">${p.n[0]}</div><div class="grow"><div class="t">${p.n} · ${p.a}세</div><div class="s">${p.j} · ${p.r} · ${p.km}km</div></div>${isIdeal(id)?`<span class="chip i">${ic('heart')}이상형 일치</span>`:''}</div>
${o==='done'?`<span class="chip o">${ic('check')}만남 완료</span>`:o==='ok'?`<div class="row"><span class="chip o">${ic('calendar-check')}약속 확정 · 12/21(일) 15:00 수성구 카페</span><button class="btn sm" data-act="meet" data-id="${id}">(데모) 만남 완료</button></div>`:o==='wait'?`<div class="row"><span class="chip">상대 수락 대기</span><button class="btn sm" data-act="accept" data-id="${id}">(데모) 상대가 수락</button></div>`:`<div class="row"><button class="btn p sm" data-act="req" data-id="${id}">만남 신청 · 1대1권 1장</button></div>`}</div>`}).join('')}`}
const m=S.match;
if(!m)return seg+`<div class="s">운영진이 프로필과 이상형 조건을 보고 상대를 골라 제안합니다. 아는 분과 전에 만난 분은 빠집니다.</div><div class="card form"><label>가능한 시간<select id="owhen">${opts(['평일 저녁','주말 오후','주말 저녁'],'주말 오후')}</select></label><label>매니저에게 남길 말<textarea id="omemo" maxlength="100" placeholder="예: 대화가 편한 분이면 좋겠어요"></textarea></label><button class="btn p" data-act="oreq">주선 요청 · 1대1권 1장</button></div>`;
if(m.st==='req')return seg+`<div class="card note">${ic('hourglass')}<div><div class="t">매니저가 상대를 찾고 있어요</div><div class="s">가능한 시간: ${esc(m.when)}${m.memo?` · "${esc(m.memo)}"`:''}<br>관리자 앱 → 1대1 주선에서 상대를 제안해 보세요.</div></div></div>`;
const p=P[m.cand];
if(m.st==='prop')return seg+`<h2>매니저 제안이 도착했어요</h2><div class="card"><div class="row"><div class="av">${p.n[0]}</div><div class="grow"><div class="t">${p.n} · ${p.a}세</div><div class="s">${p.j} · ${p.r}</div></div>${isIdeal(m.cand)?`<span class="chip i">${ic('heart')}이상형 일치</span>`:''}</div><span class="chip n">${ic('calendar')}${m.at}</span><div class="row"><button class="btn grow" data-act="orej">다른 분 요청</button><button class="btn p grow" data-act="oacc">수락</button></div></div>`;
return seg+`<div class="card"><div class="row"><div class="av">${p.n[0]}</div><div class="grow"><div class="t">${p.n}님과 ${m.st==='done'?'만남을 마쳤어요':'약속이 확정되었어요'}</div><div class="s">${m.at}</div></div></div><div class="row">${m.st==='ok'?'<button class="btn sm" data-act="meetm">(데모) 만남 완료</button>':''}<button class="btn sm" data-act="onew">새 주선 요청</button></div></div>`},
com(){return `<h2>자유게시판</h2><div class="card"><label class="s" for="newpost">인증 회원만 쓸 수 있습니다. 특정인을 알아볼 수 있는 글은 신고되면 바로 가려집니다.</label><textarea id="newpost" maxlength="300" placeholder="글을 입력하세요"></textarea><div class="row"><button class="btn p sm" data-act="post">올리기</button></div></div>${S.posts.map(p=>p.rep==='hold'?`<div class="card"><div class="s">${ic('eye-off')} 신고되어 운영진이 검토 중인 글입니다.</div></div>`:`<div class="card"><div class="row"><div class="s grow">${p.mine?'나':'익명 회원'}</div>${p.mine?'':`<button class="btn sm" data-act="report" data-id="${p.id}">${ic('flag')}신고</button>`}</div><div>${esc(p.t)}</div></div>`).join('')}`},
me(){const m=S.me,w=myWait();
const badge=m.st==='ok'?['본인인증','재직 인증','사진 승인'].map(x=>`<span class="chip o">${ic('check')}${x}</span>`).join(''):`<span class="chip w">${m.st==='pending'?'심사 중':'반려됨'}</span>`;
return `<h2>다른 회원에게 보이는 프로필</h2><div class="card"><div class="row"><div class="av">${esc(m.n[0]||'나')}</div><div class="grow"><div class="t">${esc(m.n)} · ${age()}세</div><div class="s">${esc(m.j)} · ${esc(m.r)} · ${m.h}cm · ${esc(m.smoke)}</div></div></div><div class="row">${badge}</div></div>
<div class="card lock"><div class="t">${ic('lock')} 운영진만 보는 정보</div><div class="s">직장명 ${esc(m.co)} · ${esc(m.dept)}<br>재직증명서 ${m.st==='ok'?'인증 완료':'확인 전'} · 같은 직장 회원 자동 차단</div></div>
<h2>내 매너 평가</h2><div class="card"><div class="row"><div class="grow"><div class="s">받은 평가 ${S.rcv.good+S.rcv.ok+S.rcv.bad}건 · 누가 남겼는지는 보이지 않아요</div><div class="big">${grade(S.rcv)}</div></div>${m.warn?`<span class="chip w">경고 ${m.warn}회</span>`:''}${m.ban?'<span class="chip w">이용 제한 중</span>':''}</div>${RV.map(([k,n])=>{const t=S.rcv.good+S.rcv.ok+S.rcv.bad;return `<div class="row"><span class="s" style="width:64px">${n}</span><div class="bar ${k==='bad'?'f':''}"><i style="width:${t?S.rcv[k]/t*100:0}%"></i></div><b style="width:24px;text-align:right">${S.rcv[k]}</b></div>`}).join('')}<div class="s">자주 받은 말: ${S.rcvTags.map(esc).join(', ')}</div></div>
<h2>신청권·쿠폰</h2><div class="card"><div class="row"><div class="grow">로테이션 ${S.tk.rot}장 · 1대1 ${S.tk.one}장</div><button class="btn p sm" data-act="buy">구매</button></div>${w?`<span class="chip w">${ic('clock')}계좌이체 입금 확인 대기 · ${KIND[w.kind]} ${won(w.price)} · 입금자명 뒤 ${w.code}</span>`:''}<div class="row">${S.cp.map(c=>`<span class="chip ${c.used?'':'n'}">${esc(c.n)}${c.used?' · 사용함':''}</span>`).join('')||'<span class="s">쿠폰이 없습니다.</span>'}</div></div>
<h2>이상형 조건</h2><div class="card"><div class="row"><label for="imin">나이</label><input class="n" type="number" id="imin" value="${S.ideal.min}" min="20" max="50"><span>~</span><input class="n" type="number" id="imax" value="${S.ideal.max}" min="20" max="50" aria-label="최대 나이"><span>세</span></div><div class="row"><label for="ikm">거리</label><input class="n" type="number" id="ikm" value="${S.ideal.km}" min="1" max="100"><span>km 이내</span></div><div class="s">바꾸면 회차 알림과 1대1 추천이 바로 바뀝니다.</div></div>
<h2>차단</h2><div class="card"><div class="row">${S.block.contact?`<span class="chip">${ic('address-book')}연락처</span>`:''}<span class="chip">${ic('building')}내 직장</span>${S.block.co?`<span class="chip">${ic('building')}${esc(S.block.co)}</span>`:''}</div><div class="s">차단한 분이 신청한 회차에는 알림이 뜨고, 누구인지는 보이지 않습니다.</div></div>
<h2>만남 기록</h2><div class="card">${Object.keys(S.met).map(id=>`<div class="li"><div class="grow">${P[id].n} · ${P[id].a}세</div><span class="s">${S.met[id]}</span></div>`).join('')}<div class="s">기록된 분은 다음 회차와 1대1 추천에서 빠집니다.</div></div>
${S.chat.length?`<h2>열린 채팅</h2><div class="card">${S.chat.map(id=>`<div class="li"><div class="grow">${P[id].n}님과 서로 선택</div><span class="chip o">7일간 열림</span></div>`).join('')}</div>`:''}`},
rate(){const L=S.toRate;if(!L.length)return `<h2>매너 평가</h2>`+empty('평가할 분이 없어요. 만남이 끝나면 여기에 나타납니다.');
return `<h2>매너 평가</h2><div class="s">평가는 익명이고, 누가 남겼는지 상대에게 보이지 않습니다. 쌓인 평가는 추천 순서에 반영되고, 아쉬운 평가가 쌓이면 운영진이 검토합니다.</div>`+L.map(id=>{const r=S.rd[id]||{v:null,tags:[]},p=P[id];
return `<div class="card"><div class="row"><div class="av">${p.n[0]}</div><div class="grow"><div class="t">${p.n} · ${p.a}세</div><div class="s">${S.met[id]||'1대1 만남'}</div></div></div>
<div class="row">${RV.map(([k,n,i])=>`<button class="btn sm grow ${r.v===k?'p':''}" data-act="rv" data-id="${id}|${k}" aria-pressed="${r.v===k}">${ic(i)}${n}</button>`).join('')}</div>
${r.v?`<div class="row">${(r.v==='bad'?TB:TG).map(t=>`<button class="chip ${r.tags.includes(t)?'i':''}" data-act="rt" data-id="${id}|${t}" aria-pressed="${r.tags.includes(t)}">${t}</button>`).join('')}</div>`:''}
<button class="btn p sm" data-act="rsend" data-id="${id}" ${r.v?'':'disabled'}>평가 보내기</button></div>`}).join('')},
noti(){return `<h2>알림</h2>${S.noti.length?`<div class="card">${S.noti.map(x=>`<div class="li"><div class="grow">${esc(x.t)}</div><span class="s">${x.at}</span></div>`).join('')}</div>`:empty('아직 알림이 없습니다.')}`},
day(){const d=S.day;if(!d)return M.home();const s=getS(d.sid);
if(!s.in)return `<h2>${s.d} · 입장</h2><div class="card hero"><div class="qr">${ic('qrcode')}</div><div class="t">현장 스태프에게 보여 주세요</div><div class="s">스태프가 스캔하면 입장이 확인되고 라운드가 시작됩니다.<br>관리자 앱 → 회차 운영 → 당일 진행에서 입장 확인을 눌러 보세요.</div></div><button class="btn" data-act="mexit">나가기</button>`;
if(d.i<s.w.length){const id=s.w[d.i],p=P[id],on=d.picks.includes(id);
return `<h2>라운드 ${d.i+1}/${s.w.length}</h2><div class="card hero"><div class="av">${p.n[0]}</div><div class="big">${p.n}</div><div class="s">${p.a}세 · ${p.j} · ${p.r}</div><span class="chip">${ic('clock')}<span id="timer">${fmt(d.t)}</span> 남음 (실제 10분)</span></div><div class="row"><button class="btn grow ${on?'p':''}" data-act="like" aria-pressed="${on}">${ic('heart')}${on?'호감 표시함':'호감 표시'}</button><button class="btn grow" data-act="next">${d.i+1<s.w.length?'다음 라운드':'최종 선택으로'}</button></div><div class="s">호감 표시는 상대에게 알려지지 않습니다. 마지막에 한 번 더 고릅니다.</div>`}
if(!d.sent)return `<h2>최종 호감 선택</h2><div class="s">최대 3명까지 고를 수 있어요. 서로 선택한 경우에만 결과가 공개됩니다.</div>${s.w.map(id=>`<button class="card pick" data-act="pick" data-id="${id}" aria-pressed="${d.picks.includes(id)}"><div class="av">${P[id].n[0]}</div><div class="grow"><div class="t">${P[id].n} · ${P[id].a}세</div><div class="s">${P[id].j}</div></div>${ic('heart')}</button>`).join('')}<button class="btn p" data-act="send">선택 제출 (${d.picks.length}명)</button>`;
if(!s.pub)return `<h2>결과 공개를 기다리는 중</h2><div class="card note">${ic('hourglass')}<div><div class="t">선택을 제출했어요</div><div class="s">모든 참가자가 제출하면 운영진이 결과를 공개합니다. 관리자 앱 → 회차 운영에서 결과 공개를 눌러 보세요.</div></div></div>`;
const mu=d.picks.filter(x=>s.likes.includes(x));
return `<h2>매칭 결과</h2><div class="card">${mu.length?mu.map(id=>`<div class="li"><div class="av">${P[id].n[0]}</div><div class="grow"><div class="t">${P[id].n}님과 서로 선택했어요</div><div class="s">채팅이 7일간 열립니다.</div></div></div>`).join(''):'<div class="t">이번에는 서로 선택한 분이 없어요</div><div class="s">만난 분은 기록되어 다음 회차에서 다시 만나지 않습니다.</div>'}</div><button class="btn p" data-act="finish">만남 기록에 저장하고 닫기</button>`}};
function sheetHTML(){const h=S.sheet;if(!h)return '';
if(h.type==='apply'){const s=getS(h.sid),f=info(s);
return `<div class="t">${s.d} · ${s.pl}</div>${f.acq?`<span class="chip w">${ic('user-off')}이 회차에 아는 분이 있을 수 있어요. 누구인지는 알려드리지 않습니다.</span>`:''}${f.met?`<span class="chip w">${ic('history')}전에 만난 분 ${f.met}명이 신청한 회차예요.</span>`:''}${f.ideal?`<span class="chip i">${ic('heart')}이상형 조건에 맞는 분이 ${f.ideal}명 있어요.</span>`:''}<div class="s">신청하면 로테이션 신청권 1장을 씁니다. 회차가 취소되면 신청권은 돌아옵니다.</div><div class="row"><button class="btn grow" data-act="close">다른 회차 보기</button><button class="btn p grow" data-act="doapply" data-id="${s.id}">신청권 써서 신청</button></div>`}
const p=price(h.kind,h.cp);
return `<div class="t">신청권 구매</div><div class="row">${['rot','one'].map(k=>`<button class="btn sm ${h.kind===k?'p':''}" data-act="kind" data-id="${k}" aria-pressed="${h.kind===k}">${KIND[k]}</button>`).join('')}</div>
<div class="s">할인 쿠폰</div><div class="row">${S.cp.filter(c=>!c.used).map(c=>`<button class="btn sm ${h.cp===c.id?'p':''}" data-act="cp" data-id="${c.id}" aria-pressed="${h.cp===c.id}">${esc(c.n)}</button>`).join('')||'<span class="s">쓸 수 있는 쿠폰이 없습니다.</span>'}</div>
<div class="s">결제 수단</div><div class="pay">${PAY.map(x=>`<button data-act="pm" data-id="${x.k}" aria-pressed="${h.m===x.k}">${ic(x.i)}${x.n}</button>`).join('')}</div>
<div class="row"><div class="grow s">결제 금액 (예시 가격)</div><div class="big">${won(p)}</div></div>
<div class="s">${h.m==='bank'?'계좌이체는 입금자명 뒤에 회원 코드를 붙여 보내면 운영진이 확인 후 신청권을 넣어 드립니다.':'실제 앱에서는 결제사 결제창이 열리고 승인되면 바로 신청권이 들어옵니다. 데모에서는 실제 결제가 일어나지 않습니다.'}</div>
<div class="row"><button class="btn grow" data-act="close">닫기</button><button class="btn p grow" data-act="dopay">${h.m==='bank'?'입금 요청하기':PN[h.m]+'로 결제'}</button></div>`}
function renderM(){const joining=S.me.st==='new';
$('mm').innerHTML=joining?M.join():(M[S.mtab]||M.home)();
$('mn').hidden=joining;
document.querySelectorAll('#mn button').forEach(b=>b.setAttribute('aria-current',String(b.dataset.tab===S.mtab)));
const u=unread();$('mbell').innerHTML=ic('bell')+(u?`<span class="dot">${u}</span>`:'');$('mbell').setAttribute('aria-label',`알림 ${u}개`);
$('mtk').textContent='신청권 '+(S.tk.rot+S.tk.one)+'장';
const o=$('mo'),old=o.querySelector('.back:not(.closing)');
if(S.sheet&&old)old.firstChild.innerHTML=GRAB+sheetHTML();
else if(S.sheet)openSheet(o);
else if(old)shut(old)}

/* ---------- 바텀 시트 모션 (Apple Fluid Interfaces 원칙) ---------- */
const GRAB='<div class="grab" aria-hidden="true"></div>',RM=matchMedia('(prefers-reduced-motion: reduce)');
// 스프링: Apple의 damping(감쇠비)·response(초) 매개변수. 현재 위치·속도에서 출발하므로 움직이는 중에 잡아도 튀지 않는다.
function spring(m,to,{damping=1,response=.35,apply,done}){cancelAnimationFrame(m.raf);
if(RM.matches){m.x=to;m.v=0;apply(to);done&&done();return}
const k=(2*Math.PI/response)**2,c=4*Math.PI*damping/response;let t=performance.now();
const step=n=>{const dt=Math.min(.064,(n-t)/1000)/4;t=n;for(let i=0;i<4;i++){m.v+=(-k*(m.x-to)-c*m.v)*dt;m.x+=m.v*dt}
if(Math.abs(m.x-to)<.5&&Math.abs(m.v)<8){m.x=to;m.v=0;apply(to);done&&done()}else{apply(m.x);m.raf=requestAnimationFrame(step)}};
m.raf=requestAnimationFrame(step)}
const project=v=>v/1000*.998/(1-.998); // 손을 뗀 속도로 멈출 위치 예측
const rubber=(d,h)=>d*h*.55/(h+.55*d); // 경계 밖으로 끌면 점점 덜 따라옴
function setY(b,y){const sh=b.firstChild,h=sh.offsetHeight||1;sh.style.transform=`translateY(${y}px)`;b.style.background=`rgba(0,0,0,${(.32*Math.min(1,Math.max(0,1-y/h))).toFixed(3)})`}
function openSheet(o){const b=document.createElement('div');b.className='back';b.dataset.act='close';
b.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="시트">'+GRAB+sheetHTML()+'</div>';o.appendChild(b);
const m=b._m={x:b.firstChild.offsetHeight,v:0};setY(b,m.x);spring(m,0,{response:.38,apply:y=>setY(b,y)});dragSheet(b,m)}
function shut(b){b.classList.add('closing');b.firstChild.removeAttribute('aria-modal');spring(b._m,b.firstChild.offsetHeight,{response:.3,apply:y=>setY(b,y),done:()=>b.remove()})}
// 손잡이를 1:1로 끌고, 놓을 때 속도로 닫힘·복귀를 정한 뒤 그 속도를 그대로 스프링에 넘긴다
function dragSheet(b,m){const sh=b.firstChild;
sh.addEventListener('pointerdown',e=>{const g=e.target.closest('.grab');if(e.button||!g||b.classList.contains('closing'))return;
cancelAnimationFrame(m.raf);g.setPointerCapture(e.pointerId);const y0=e.clientY,st=m.x,hist=[[e.timeStamp,y0]];
const mv=ev=>{hist.push([ev.timeStamp,ev.clientY]);if(hist.length>5)hist.shift();const y=st+ev.clientY-y0;m.x=y<0?-rubber(-y,sh.offsetHeight):y;setY(b,m.x)};
const up=()=>{g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up);g.removeEventListener('pointercancel',up);
const[t0,p0]=hist[0],[t1,p1]=hist[hist.length-1];m.v=t1>t0?(p1-p0)/(t1-t0)*1000:0;
if(m.x+project(m.v)>sh.offsetHeight/2){S.sheet=null;render()}else spring(m,0,{damping:.8,response:.3,apply:y=>setY(b,y)})};
g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up)})}
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.sheet&&$('mo')){S.sheet=null;render()}});

/* ---------- 관리자 앱 ---------- */
const AN=[['dash','현황','layout-dashboard'],['rev','가입 심사','id-badge-2'],['dep','결제·입금','building-bank'],['ses','회차 운영','calendar-event'],['one','1대1 주선','heart-handshake'],['mn','매너 관리','mood-smile'],['rep','신고','flag'],['cp','할인 쿠폰','ticket']];
const bars=s=>`<div class="bars"><div class="row"><span class="s">남 ${s.m}/7</span><div class="bar"><i style="width:${s.m/7*100}%"></i></div></div><div class="row"><span class="s">여 ${s.wn}/7</span><div class="bar f"><i style="width:${s.wn/7*100}%"></i></div></div></div>`;
const hopeRows=()=>S.slots.map(x=>`<div class="li"><div class="grow"><div class="t">${x.t} · ${x.pl}</div><div class="s">희망 남 ${x.m}명 · 여 ${x.w}명${S.hope[x.id]?' · 데모 회원 포함':''}</div></div><button class="btn sm" data-act="open" data-id="${x.id}">${ic('calendar-plus')}회차 개설</button></div>`).join('')||'<div class="s">등록된 희망 시간대가 없습니다.</div>';
function livePanel(s){const d=S.day&&S.day.sid===s.id?S.day:null;
const step=(n,t,b,done)=>`<div class="li"><span class="num ${done?'on':''}">${done?ic('check'):n}</span><div class="grow"><div class="t">${t}</div><div class="s">${b}</div></div></div>`;
return `<div class="card live"><div class="row"><div class="grow"><div class="t">${s.d} · ${s.pl} 당일 진행</div><div class="s">예시 회원은 자동 처리되고, 데모 회원만 직접 진행합니다.</div></div><button class="btn sm" data-act="unlive">닫기</button></div>
${step(1,'입장 확인 (QR)',s.in?`예시 회원 ${s.m+s.wn-1}명 · 데모 회원 입장 완료`:`예시 회원 ${s.m+s.wn-1}명 입장 완료 · <button class="btn p sm" data-act="checkin" data-id="${s.id}">${ic('scan')}데모 회원 입장 확인</button>`,s.in)}
${step(2,'라운드 진행',!s.in?'입장 확인 후 시작합니다':d&&d.i<s.w.length?`회원 앱에서 라운드 ${d.i+1}/${s.w.length} 진행 중`:d?'라운드 종료':'회원 앱에서 당일 입장 화면을 열어 주세요',!!d&&d.i>=s.w.length)}
${step(3,'호감 선택 제출',d&&d.sent?`데모 회원 제출 완료 (${d.picks.length}명 선택) · 예시 회원 전원 제출`:'회원 앱에서 최종 선택을 제출하면 표시됩니다',!!d&&d.sent)}
${step(4,'결과 공개',s.pub?'공개 완료 · 서로 선택한 쌍에게만 결과와 채팅이 열립니다':`<button class="btn p sm" data-act="pubres" data-id="${s.id}" ${d&&d.sent?'':'disabled'}>${ic('send')}결과 공개</button>`,s.pub)}</div>`}
const AV={
dash(){const c=cnt(),T=[['rev','가입 심사',c.rev,'id-badge-2'],['dep','입금 확인',c.dep,'building-bank'],['one','1대1 주선',c.one,'heart-handshake'],['mn','매너 검토',c.mn,'mood-smile'],['rep','신고',c.rep,'flag']];
const sales=S.pays.filter(p=>p.st==='done').reduce((a,p)=>a+p.price,0);
return `<h2>오늘 처리할 일</h2><div class="tiles four">${T.map(([k,n,v,i])=>`<button class="tile" data-atab="${k}">${ic(i)}<b>${v}</b><span>${n}</span></button>`).join('')}</div>
<div class="card"><div class="row"><div class="grow"><div class="s">결제 완료 합계 (예시)</div><div class="big">${won(sales)}</div></div><button class="btn sm" data-atab="dep">결제 내역</button></div></div>
<h2>다가오는 회차 성비</h2><div class="card">${S.ss.filter(s=>s.st==='open'&&!s.done).map(s=>`<div class="li"><div style="width:150px"><div class="t">${s.d}</div><div class="s">${s.pl}</div></div>${bars(s)}</div>`).join('')}</div>
<h2>희망 시간대 수요</h2><div class="card">${hopeRows()}</div>`},
rev(){const L=[...(S.me.st==='pending'?[{id:'me',n:S.me.n,a:age(),g:'남',r:S.me.r,co:S.me.co,dept:S.me.dept,j:S.me.j,me:1}]:[]),...S.rev];
return `<h2>가입 심사</h2><div class="s">재직증명서의 직장명과 입력한 직장명을 대조합니다. 직장명·직무는 운영진만 보고, 회원에게는 직군만 공개됩니다.</div>`+(L.map(v=>`<div class="card"><div class="row"><div class="ph">${ic('user')}얼굴</div><div class="ph">${ic('user-square')}전신</div><div class="ph">${ic('file-certificate')}재직</div><div class="grow"><div class="t">${esc(v.n)} · ${v.a}세 · ${v.g}${v.me?' <span class="chip i">데모 회원</span>':''}</div><div class="s">${esc(v.r)}</div></div></div>
<div class="scroll"><table class="tbl"><tr><th>항목</th><th>입력값</th><th>공개</th></tr><tr><td>직장명</td><td>${esc(v.co)}</td><td>${ic('lock')} 비공개</td></tr><tr><td>부서·직무</td><td>${esc(v.dept)}</td><td>${ic('lock')} 비공개</td></tr><tr><td>직군</td><td>${esc(v.j)}</td><td>${ic('eye')} 공개</td></tr></table></div>
<div class="row"><span class="chip o">${ic('check')}본인인증</span><span class="chip">재직증명서 직장명 대조 필요</span></div>
<div class="row"><button class="btn p sm" data-act="vok" data-id="${v.id}">${ic('check')}승인</button><button class="btn sm" data-act="vnop" data-id="${v.id}">사진 반려</button><button class="btn sm" data-act="vnoj" data-id="${v.id}">재직 서류 반려</button></div></div>`).join('')||empty('심사 대기 중인 신청이 없어요. 회원 앱에서 가입을 마치면 여기에 나타납니다.'))},
dep(){const W=S.pays.filter(p=>p.st==='wait'),who=p=>p.who==='me'?esc(S.me.n)+' <span class="chip i">데모 회원</span>':esc(p.who);
const by=PAY.map(x=>[x.n,S.pays.filter(p=>p.st==='done'&&p.m===x.k).length]),mx=Math.max(1,...by.map(x=>x[1]));
return `<h2>계좌이체 입금 확인</h2><div class="s">통장 입금 내역의 입금자명 코드와 대조한 뒤 확인을 누르면 신청권이 지급됩니다. 카드·간편결제·휴대폰 결제는 결제사 승인으로 자동 지급됩니다.</div>${W.length?`<div class="card">${W.map(p=>`<div class="li"><div class="grow"><div class="t">${who(p)}</div><div class="s">${KIND[p.kind]} · ${won(p.price)} · 입금자명 코드 ${p.code}</div></div><button class="btn p sm" data-act="dok" data-id="${p.id}">입금 확인</button><button class="btn sm" data-act="dno" data-id="${p.id}">내역 없음</button></div>`).join('')}</div>`:empty('입금 확인을 기다리는 건이 없습니다.')}
<h2>결제 수단별 완료 건수</h2><div class="card">${by.map(([n,v])=>`<div class="li"><span style="width:110px">${n}</span><div class="bar"><i style="width:${v/mx*100}%"></i></div><b style="width:28px;text-align:right">${v}</b></div>`).join('')}</div>
<h2>결제 내역</h2><div class="card scroll"><table class="tbl"><tr><th>시각</th><th>회원</th><th>상품</th><th>수단</th><th>금액</th><th>상태</th></tr>${S.pays.map(p=>`<tr><td>${p.at}</td><td>${who(p)}</td><td>${KIND[p.kind]}</td><td>${PN[p.m]}</td><td class="r">${won(p.price)}</td><td>${p.st==='done'?'<span class="chip o">완료</span>':p.st==='wait'?'<span class="chip w">입금 대기</span>':'<span class="chip">취소</span>'}</td></tr>`).join('')}</table></div>`},
ses(){let h='';const L=S.live&&getS(S.live);if(L)h+=livePanel(L);
h+=`<h2>회차 목록</h2>`+S.ss.map(s=>{const st=s.st==='cancel'?'취소':s.done?'종료':s.pub?'결과 공개':s.in?'진행 중':'모집 중',lack=s.m<s.wn-1?'m':s.wn<s.m-1?'f':'';
return `<div class="card"><div class="row"><div class="grow"><div class="t">${s.d} · ${s.pl}</div><div class="s">${s.age}${s.ap?' · 데모 회원 신청함':''}</div></div><span class="chip">${st}</span></div>${bars(s)}
${s.st==='cancel'||s.done?'':`<div class="row">${s.ap?`<button class="btn p sm" data-act="live" data-id="${s.id}">${ic('player-play')}당일 진행</button>`:''}${lack&&!s.disc?`<button class="btn sm" data-act="${lack==='m'?'disc':'fdisc'}" data-id="${s.id}">${ic('discount-2')}${lack==='m'?'남성':'여성'} 할인 쿠폰 보내기</button>`:''}${s.disc?'<span class="chip n">할인 쿠폰 보냄</span>':''}<button class="btn sm" data-act="scancel" data-id="${s.id}">회차 취소</button></div>`}</div>`}).join('');
if(!S.ss.some(s=>s.ap))h+=`<div class="s">당일 진행은 데모 회원이 신청한 회차에서 해 볼 수 있습니다.</div>`;
return h+`<h2>희망 시간대 수요</h2><div class="card">${hopeRows()}</div>`},
one(){const m=S.match;let h=`<h2>1대1 주선 요청</h2><div class="s">후보는 지인·이전 만남을 빼고 이상형 일치 순으로 보입니다. 직장명은 주선 판단에만 쓰고 상대에게는 직군만 알립니다.</div>`,n=0;
if(m&&m.st==='req'){n++;const cands=Object.keys(P).filter(id=>!isAcq(id)&&!S.met[id]&&!m.skip.includes(id)).sort((a,b)=>(isIdeal(b)-isIdeal(a))||P[a].km-P[b].km).slice(0,3);
h+=`<div class="card"><div class="row"><div class="grow"><div class="t">${esc(S.me.n)} · ${age()}세 · ${esc(S.me.j)} <span class="chip i">데모 회원</span></div><div class="s">${esc(S.me.co)} ${esc(S.me.dept)} · 가능: ${esc(m.when)}${m.memo?` · "${esc(m.memo)}"`:''}</div></div></div>${cands.map(id=>`<div class="li"><div class="av sm">${P[id].n[0]}</div><div class="grow">${P[id].n} · ${P[id].a}세 · ${P[id].j} · ${P[id].r}</div>${isIdeal(id)?'<span class="chip i">이상형 일치</span>':''}<button class="btn p sm" data-act="prop" data-id="${id}">제안</button></div>`).join('')||'<div class="s">조건에 맞는 후보가 없어요.</div>'}</div>`}
h+=S.mreq.map(r=>(n++,`<div class="card"><div class="row"><div class="grow"><div class="t">${r.who} · ${r.a}세 · ${r.j}</div><div class="s">가능: ${r.when} · "${r.memo}"</div></div><button class="btn sm" data-act="rprop" data-id="${r.id}">후보 제안 (예시)</button></div></div>`)).join('');
return n?h:h+empty('주선 요청이 없습니다. 회원 앱 → 1대1 → 매니저 주선에서 요청해 보세요.')},
rep(){const L=S.posts.filter(p=>p.rep==='hold');
return `<h2>만남 후 회원 신고</h2><div class="s">매너 평가에서 "불쾌한 언행"을 고르면 신고로 접수됩니다. 신고한 사람은 상대에게 알려지지 않습니다.</div>${S.preps.map(r=>{const p=P[r.pid];return `<div class="card"><div class="t">${p.n} · ${p.a}세 · ${p.j}</div><div class="s">신고자: 데모 회원 · 평가 내용: ${r.tags.map(esc).join(', ')}</div><div class="row"><button class="btn sm" data-act="prok" data-id="${r.id}">문제 없음</button><button class="btn p sm" data-act="prwarn" data-id="${r.id}">${ic('alert-triangle')}경고 보내기</button></div></div>`}).join('')||empty('접수된 회원 신고가 없습니다.')}
<h2>신고된 글</h2><div class="s">신고되면 바로 가려지고, 운영진이 복구하거나 삭제합니다. 특정인을 알아볼 수 있는 글은 삭제 기준입니다.</div>${L.map(p=>`<div class="card"><div>${esc(p.t)}</div><div class="row"><button class="btn sm" data-act="rok" data-id="${p.id}">복구</button><button class="btn p sm" data-act="rdel" data-id="${p.id}">${ic('trash')}삭제</button></div></div>`).join('')||empty('처리할 신고가 없습니다.')}`},
mn(){return `<h2>매너 관리</h2><div class="s">기준(예시): 아쉬웠어요 비율이 30% 이상이면 검토 대상, 경고 2회면 30일 이용 제한. 평가한 사람은 운영진에게도 익명입니다.</div>`+mrows().map(u=>{const g=grade(u);return `<div class="card"><div class="row"><div class="grow"><div class="t">${esc(u.n)} · ${u.a}세 · ${u.g}${u.me?' <span class="chip i">데모 회원</span>':''}</div><div class="s">좋았어요 ${u.good} · 보통 ${u.ok} · 아쉬웠어요 ${u.bad}</div><div class="s">${u.tags.map(esc).join(', ')}</div></div><span class="chip ${g==='주의'?'w':'o'}">${g}</span></div>${u.warn||u.ban?`<div class="row">${u.warn?`<span class="chip w">경고 ${u.warn}회</span>`:''}${u.ban?'<span class="chip w">이용 제한 중</span>':''}</div>`:''}<div class="row"><button class="btn sm" data-act="mwarn" data-id="${u.id}" ${u.ban?'disabled':''}>${ic('alert-triangle')}경고 보내기</button>${u.ban?`<button class="btn sm" data-act="mfree" data-id="${u.id}">제한 해제</button>`:`<button class="btn p sm" data-act="mban" data-id="${u.id}">${ic('ban')}30일 이용 제한</button>`}</div></div>`}).join('')},
cp(){return `<h2>할인 쿠폰 발급</h2><div class="s">포인트 대신 신청권 결제 때 쓰는 할인 쿠폰을 줍니다.</div><div class="card">${CPT.map((c,i)=>`<div class="li"><div class="grow">${c.n}</div><button class="btn sm" data-act="cpi" data-id="${i}">데모 회원에게 발급</button></div>`).join('')}</div>
<h2>데모 회원 보유 쿠폰</h2><div class="card">${S.cp.map(c=>`<div class="li"><div class="grow">${esc(c.n)}</div><span class="chip ${c.used?'':'o'}">${c.used?'사용함':'사용 가능'}</span></div>`).join('')||'<div class="s">없음</div>'}</div>`}};
function renderA(){const c=cnt();
$('an').innerHTML=AN.map(([k,n,i])=>`<button data-atab="${k}" aria-current="${S.atab===k}">${ic(i)}${n}${c[k]?`<span class="dot">${c[k]}</span>`:''}</button>`).join('');
$('am').innerHTML=AV[S.atab]()}
/* 회원 앱(member.html)과 관리자 앱(admin.html)은 같은 브라우저의 localStorage로 상태를 나눠 씁니다.
   shortcut: 기기·사용자 간 공유는 안 됨, 실서비스는 서버 DB(API)로 save/load만 교체 */
const KEY='wemeet-demo-v1',LOCAL=['mtab','atab','sheet','live','view','rd'];
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(!d||!d.me)return;const keep={};LOCAL.forEach(k=>keep[k]=S[k]);for(const k in S)delete S[k];Object.assign(S,init(),d,keep)}catch(e){}}
function render(store=true){if($('mm'))renderM();if($('am'))renderA();
const q=$('oq');if(q){const c=cnt(),n=$('mm')?c.rev+c.dep+c.one+c.mn+c.rep:unread();q.textContent=n?n:'';q.hidden=!n}
if(store)save()}
addEventListener('storage',e=>{if(e.key!==KEY)return;const before=unread();load();render(false);if($('mo')&&unread()>before)toast('m',S.noti[0].t)});

/* ---------- 동작 ---------- */
const val=id=>$(id).value.trim(),num=id=>parseInt($(id).value,10);
const A={
j1(){const by=num('fby'),h=num('fh');if(!val('fn'))return toast('m','닉네임을 입력해 주세요.');if(!(by>=1960&&by<=2007))return toast('m','출생연도를 확인해 주세요.');if(!(h>=140&&h<=210))return toast('m','키를 확인해 주세요.');
Object.assign(S.me,{n:val('fn'),by,h,r:val('fr'),smoke:val('fsm'),drink:val('fdr'),step:2})},
j2(){if(!val('fco')||!val('fdept'))return toast('m','직장명과 직무를 모두 입력해 주세요. 운영진만 봅니다.');Object.assign(S.me,{co:val('fco'),dept:val('fdept'),j:val('fj'),step:3})},
jdoc(k){S.me.docs[k]=true},
j3(){const d=S.me.docs;if(!(d.face&&d.body&&d.job))return toast('m','사진 2장과 재직증명서를 모두 올려 주세요.');S.me.step=4},
j4(){const a=num('jmin'),b=num('jmax'),k=num('jkm');if(!(a>=20&&b<=60&&a<=b&&k>0))return toast('m','이상형 나이와 거리를 확인해 주세요.');S.ideal={min:a,max:b,km:k};S.block={contact:$('jct').checked,co:val('jbco')};S.me.st='pending';S.me.reason='';S.mtab='home';toast('m','심사를 요청했어요. 관리자 앱에서 승인해 보세요.')},
jback(){S.me.step--},
resubmit(){S.me.st='new';S.me.step=3},
noti(){S.mtab='noti';S.noti.forEach(x=>x.read=true)},
buy(){if(ok())S.sheet={type:'buy',kind:'rot',cp:null,m:'card'}},
kind(k){S.sheet.kind=k},cp(id){S.sheet.cp=S.sheet.cp===id?null:id},pm(k){S.sheet.m=k},close(){S.sheet=null},
dopay(){const h=S.sheet,p=price(h.kind,h.cp),c=S.cp.find(x=>x.id===h.cp);
if(h.m==='bank'){if(myWait())return toast('m','입금 확인을 기다리는 건이 이미 있어요.');S.pays.unshift({id:'y'+S.seq,who:'me',kind:h.kind,price:p,m:'bank',st:'wait',cp:h.cp,code:'WM-'+(1000+S.seq++),at:now()});S.sheet=null;S.mtab='me';toast('m','입금 요청을 보냈어요. 관리자 앱 → 결제·입금에서 확인해 보세요.');return}
S.pays.unshift({id:'y'+S.seq++,who:'me',kind:h.kind,price:p,m:h.m,st:'done',at:now()});if(c)c.used=true;S.tk[h.kind]++;S.sheet=null;toast('m',`${PN[h.m]}로 ${won(p)} 결제했어요. ${KIND[h.kind]} 1장이 들어왔어요. (데모: 실제 결제 없음)`)},
apply(id){if(!ok())return;if(S.tk.rot<1){S.sheet={type:'buy',kind:'rot',cp:null,m:'card'};return toast('m','로테이션 신청권이 없어요. 먼저 구매해 주세요.')}S.sheet={type:'apply',sid:id}},
doapply(id){const s=getS(id);S.tk.rot--;s.ap=true;s.m++;S.sheet=null;toast('m','신청했어요. 신청권 1장을 썼습니다.')},
cancel(id){const s=getS(id);s.ap=false;s.m--;S.tk.rot++;if(S.day&&S.day.sid===id)S.day=null;toast('m','신청을 취소하고 신청권을 돌려받았어요.')},
enter(id){if(!S.day||S.day.sid!==id)S.day={sid:id,i:0,picks:[],t:10,sent:false};S.mtab='day'},
mexit(){S.mtab='home'},
like(){const d=S.day,id=getS(d.sid).w[d.i],i=d.picks.indexOf(id);i<0?d.picks.push(id):d.picks.splice(i,1)},
next(){S.day.i++;S.day.t=10},
pick(id){const p=S.day.picks,i=p.indexOf(id);if(i>=0)p.splice(i,1);else if(p.length>=3)toast('m','최대 3명까지 고를 수 있어요.');else p.push(id)},
send(){S.day.sent=true;toast('m','선택을 제출했어요.')},
finish(){const d=S.day,s=getS(d.sid);s.w.forEach(id=>{if(!S.met[id])S.met[id]=s.d.split(' ')[0]+' 로테이션'});d.picks.filter(x=>s.likes.includes(x)).forEach(id=>{if(!S.chat.includes(id))S.chat.push(id)});s.done=true;S.day=null;s.w.forEach(toRateAdd);S.rcv.good+=2;S.rcv.ok+=1;S.mtab='rate';notify('이번 회차 참가자들이 내 매너 평가를 남겼어요.');toast('m','만난 분이 기록되었어요. 매너 평가를 남겨 주세요.')},
meet(id){S.one[id]='done';S.met[id]='1대1 만남';toRateAdd(id);S.mtab='rate'},
meetm(){const m=S.match;m.st='done';S.met[m.cand]='1대1 주선';toRateAdd(m.cand);S.mtab='rate'},
rv(x){const [id,k]=x.split('|');const r=S.rd[id]||(S.rd[id]={v:null,tags:[]});if(r.v!==k){r.v=k;r.tags=[]}},
rt(x){const [id,t]=x.split('|'),r=S.rd[id],i=r.tags.indexOf(t);i<0?r.tags.push(t):r.tags.splice(i,1)},
rsend(id){const r=S.rd[id];if(!r||!r.v)return;S.rated[id]=r;delete S.rd[id];S.toRate=S.toRate.filter(x=>x!==id);
if(r.tags.includes('불쾌한 언행(신고)')){S.preps.push({id:'pr'+S.seq++,pid:id,tags:r.tags});toast('m','평가와 신고가 접수되었어요. 운영진이 확인합니다.')}else toast('m','평가를 보냈어요.')},
mwarn(id){const u=id==='me'?S.me:S.mlist.find(x=>x.id===id);u.warn++;if(u.warn>=2)u.ban=true;
if(id==='me')notify(u.ban?'매너 경고가 2회 누적되어 30일간 이용이 제한되었어요.':`매너 평가 관련 경고를 받았어요. (${u.warn}회)`);toast('a',u.ban?'경고 2회 누적으로 이용을 제한했습니다.':'경고를 보냈습니다.')},
mban(id){const u=id==='me'?S.me:S.mlist.find(x=>x.id===id);u.ban=true;if(id==='me')notify('매너 평가 누적으로 30일간 회차 신청과 1대1 이용이 제한되었어요.');toast('a','이용을 제한했습니다.')},
mfree(id){const u=id==='me'?S.me:S.mlist.find(x=>x.id===id);u.ban=false;u.warn=0;if(id==='me')notify('이용 제한이 풀렸어요.');toast('a','제한을 해제했습니다.')},
prok(id){S.preps=S.preps.filter(r=>r.id!==id);toast('a','문제 없음으로 처리했습니다.')},
prwarn(id){S.preps=S.preps.filter(r=>r.id!==id);toast('a','신고된 회원에게 경고를 보냈습니다. (예시)')},
hope(id){if(!ok())return;const x=S.slots.find(y=>y.id===id);if(S.hope[id]){delete S.hope[id];x.m--}else{S.hope[id]=true;x.m++;toast('m','희망 시간대를 등록했어요.')}},
omode(k){S.oneMode=k},
req(id){if(!ok())return;if(S.tk.one<1){S.sheet={type:'buy',kind:'one',cp:null,m:'card'};return toast('m','1대1 신청권이 없어요. 먼저 구매해 주세요.')}S.tk.one--;S.one[id]='wait';toast('m','만남을 신청했어요.')},
accept(id){S.one[id]='ok';toast('m','약속이 확정되었어요.')},
oreq(){if(!ok())return;if(S.tk.one<1){S.sheet={type:'buy',kind:'one',cp:null,m:'card'};return toast('m','1대1 신청권이 없어요. 먼저 구매해 주세요.')}S.tk.one--;S.match={st:'req',when:val('owhen'),memo:val('omemo'),skip:[]};toast('m','주선을 요청했어요. 관리자 앱 → 1대1 주선에서 제안해 보세요.')},
oacc(){S.match.st='ok';toast('m','약속이 확정되었어요.')},
orej(){const m=S.match;m.skip.push(m.cand);m.cand=null;m.st='req';toast('m','다른 분을 요청했어요.')},
onew(){S.match=null},
post(){if(!ok())return;const t=val('newpost');if(!t)return toast('m','글을 입력해 주세요.');S.posts.unshift({id:'q'+S.seq++,t,rep:false,mine:true})},
report(id){S.posts.find(p=>p.id===id).rep='hold';toast('m','신고했어요. 운영진 확인 전까지 가려집니다.')},
reset(){const v=S.view;for(const k in S)delete S[k];Object.assign(S,init(),{view:v})},
/* 관리자 */
vok(id){if(id==='me'){S.me.st='ok';notify('가입이 승인되었어요. 이제 신청권을 사고 회차를 신청할 수 있어요.')}else S.rev=S.rev.filter(v=>v.id!==id);toast('a','승인했습니다.')},
vnop(id){if(id==='me'){Object.assign(S.me,{st:'rejected',reason:'사진이 선명하지 않아요'});S.me.docs.face=S.me.docs.body=false;notify('가입이 반려되었어요. 사유: 사진이 선명하지 않아요')}else S.rev=S.rev.filter(v=>v.id!==id);toast('a','반려했습니다.')},
vnoj(id){if(id==='me'){Object.assign(S.me,{st:'rejected',reason:'재직증명서의 직장명이 입력한 직장명과 달라요'});S.me.docs.job=false;notify('가입이 반려되었어요. 사유: 재직증명서의 직장명이 입력한 직장명과 달라요')}else S.rev=S.rev.filter(v=>v.id!==id);toast('a','반려했습니다.')},
dok(id){const p=S.pays.find(x=>x.id===id);p.st='done';if(p.who==='me'){S.tk[p.kind]++;const c=S.cp.find(x=>x.id===p.cp);if(c)c.used=true;notify(`입금이 확인되어 ${KIND[p.kind]} 1장이 들어왔어요.`)}toast('a','입금 확인 처리했습니다.')},
dno(id){const p=S.pays.find(x=>x.id===id);p.st='fail';if(p.who==='me')notify('입금 내역을 찾지 못했어요. 입금자명과 코드를 확인해 주세요.');toast('a','내역 없음으로 처리했습니다.')},
open(id){const x=S.slots.find(y=>y.id===id);S.ss.push({id:'n'+S.seq++,d:x.t,pl:x.pl,age:'28~36세',m:x.m,wn:x.w,w:['p3','p5','p8'],likes:['p3'],st:'open',ap:false,in:false,pub:false,disc:false,done:false,isNew:true});S.slots=S.slots.filter(y=>y!==x);
if(S.hope[id]){delete S.hope[id];notify(`희망하신 ${x.t} ${x.pl} 회차가 열렸어요. 먼저 신청할 수 있어요.`)}toast('a','회차를 열고 희망자에게 알렸습니다.')},
disc(id){const s=getS(id);s.disc=true;S.cp.push({id:'c'+S.seq++,n:`${s.d.split(' ')[0]} 회차 남성 20% 할인`,pct:20,used:false});notify(`남성 참가자가 부족한 ${s.d.split(' ')[0]} 회차 20% 할인 쿠폰이 도착했어요.`);toast('a','남성 회원에게 쿠폰을 보냈습니다.')},
fdisc(id){getS(id).disc='f';toast('a','여성 회원에게 쿠폰을 보냈습니다. (예시)')},
live(id){S.live=id},unlive(){S.live=null},
checkin(id){const s=getS(id);s.in=true;if(S.day&&S.day.sid===id)S.day.t=10;notify(`${s.d} 회차 입장이 확인되었어요. 라운드를 시작합니다.`);toast('a','입장 확인했습니다.')},
pubres(id){const s=getS(id);s.pub=true;notify(`${s.d.split(' ')[0]} 회차 결과가 공개되었어요.`);toast('a','결과를 공개했습니다.')},
scancel(id){const s=getS(id);s.st='cancel';if(s.ap){S.tk.rot++;notify(`${s.d.split(' ')[0]} 회차가 취소되어 신청권 1장을 돌려드렸어요.`)}if(S.day&&S.day.sid===id){S.day=null;if(S.mtab==='day')S.mtab='home'}if(S.live===id)S.live=null;toast('a','회차를 취소했습니다.')},
prop(id){Object.assign(S.match,{st:'prop',cand:id,at:'12/21(일) 15:00 · 수성구 제휴 카페'});notify('매니저가 1대1 상대를 제안했어요.');toast('a','제안을 보냈습니다.')},
rprop(id){S.mreq=S.mreq.filter(r=>r.id!==id);toast('a','제안을 보냈습니다. (예시)')},
rok(id){S.posts.find(p=>p.id===id).rep='ok';toast('a','글을 복구했습니다.')},
rdel(id){S.posts=S.posts.filter(p=>p.id!==id);toast('a','글을 삭제했습니다.')},
cpi(i){const c=CPT[+i];S.cp.push({id:'c'+S.seq++,...c,used:false});notify(`${c.n} 쿠폰이 도착했어요.`);toast('a','쿠폰을 발급했습니다.')}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-atab],[data-view],[data-act]');if(!t)return;
if(t.dataset.tab){S.mtab=t.dataset.tab;S.sheet=null}
else if(t.dataset.atab)S.atab=t.dataset.atab;
else{if(t.classList.contains('back')&&e.target!==t)return;const f=A[t.dataset.act];if(!f)return;f(t.dataset.id)}
render()});
$('mm')?.addEventListener('change',e=>{const k={imin:'min',imax:'max',ikm:'km'}[e.target.id];if(!k)return;const v=parseInt(e.target.value,10);if(isNaN(v)||v<1){toast('m','숫자를 입력해 주세요.');render();return}S.ideal[k]=v;if(S.ideal.min>S.ideal.max)toast('m','최소 나이가 최대 나이보다 큽니다.');render()});
setInterval(()=>{const d=S.day;if(!d||S.mtab!=='day')return;const s=getS(d.sid);if(!s||!s.in||d.i>=s.w.length||d.t<=0)return;d.t--;const el=$('timer');if(el)el.textContent=fmt(d.t)},1000);
console.assert(price('rot','c1')===24500&&info(S.ss[0]).ideal===4&&info(S.ss[1]).acq===1&&info(S.ss[2]).met===1,'demo self-check failed');
load();render();
}
