const state = {
  events: [
    {time:'09:20', title:'간사이 국제공항', desc:'입국 완료 · 여행 시작 · 사진 5장'},
    {time:'11:10', title:'난카이 라피트', desc:'난바로 이동 · 교통비 1,490엔'},
    {time:'13:20', title:'이치란 라멘', desc:'AI 음식 인식: 돈코츠 라멘 · 1,180엔'},
    {time:'15:10', title:'도톤보리', desc:'글리코상과 운하 산책 · 사진 14장'},
    {time:'17:00', title:'오사카성', desc:'체류 2시간 13분 · 사진 18장'},
    {time:'20:00', title:'난바 야경 산책', desc:'오늘의 베스트 순간 · 4.2km 걷기'}
  ],
  expenses: [
    {name:'항공', amount:420000, note:'인천 ↔ 오사카'},
    {name:'호텔', amount:610000, note:'3박 · 난바'},
    {name:'교통', amount:87000, note:'공항철도·지하철'},
    {name:'음식', amount:214000, note:'라멘·카페·저녁'},
    {name:'쇼핑', amount:340000, note:'의류·기념품'}
  ]
};

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

function navigate(screen){
  $$('.screen').forEach(el=>el.classList.toggle('active', el.dataset.screen===screen));
  $$('.bottom-nav button[data-nav]').forEach(el=>el.classList.toggle('active', el.dataset.nav===screen));
  window.scrollTo({top:0,behavior:'smooth'});
}

$$('[data-nav]').forEach(btn=>btn.addEventListener('click',()=>navigate(btn.dataset.nav)));

function renderTimeline(){
  $('#fullTimeline').innerHTML = state.events.map(e=>`<article class="event-card"><time>${e.time}</time><div><strong>${e.title}</strong><p>${e.desc}</p></div></article>`).join('');
}

function renderExpenses(){
  const total = state.expenses.reduce((s,e)=>s+e.amount,0);
  $('#budgetTotal').textContent = total.toLocaleString('ko-KR')+'원';
  $('#expenseList').innerHTML = state.expenses.map(e=>`<div class="expense-row"><div><strong>${e.name}</strong><small>${e.note}</small></div><b>${e.amount.toLocaleString('ko-KR')}원</b></div>`).join('');
  const colors=['#4f8cff','#63d8ff','#f5c96a','#9c7cff','#56d49b'];
  $('#budgetLegend').innerHTML = state.expenses.map((e,i)=>`<div class="legend-row"><span style="--c:${colors[i]}">${e.name}</span><b>${Math.round(e.amount/total*100)}%</b></div>`).join('');
}

function openModal(html){ $('#modalContent').innerHTML=html; $('#modal').classList.add('show'); $('#modal').setAttribute('aria-hidden','false'); }
function closeModal(){ $('#modal').classList.remove('show'); $('#modal').setAttribute('aria-hidden','true'); }
$('#closeModal').onclick=closeModal;
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}

function generateDiary(tone='감성적인'){
  const variants={
    '감성적인':`<p>오늘은 낯선 도시가 천천히 익숙해지는 날이었다. 간사이 공항을 나선 순간부터 오사카의 공기와 소리가 여행의 시작을 알려주었다.</p><p>따뜻한 라멘 한 그릇으로 허기를 달랜 뒤 도톤보리의 빛나는 간판 사이를 걸었다. 오사카성에서는 해가 기울 때까지 머물렀고, 성에 하나둘 불이 켜지는 순간 오늘의 가장 아름다운 장면이 완성됐다.</p><p>19,200보, 12.8km, 84,300원. 숫자로 남은 하루보다 마음에 남은 장면이 더 많은 첫날이었다.</p>`,
    '간결한':`<p>오사카 여행 첫날. 간사이 공항에서 난바로 이동한 뒤 이치란 라멘에서 점심을 먹었다.</p><p>도톤보리와 오사카성을 방문했고 저녁에는 난바 야경을 걸었다. 총 이동 거리는 12.8km, 걸음 수는 19,200보, 지출은 약 84,300원이다.</p><p>오늘의 베스트 장소는 오사카성, 베스트 순간은 성에 조명이 켜진 저녁이었다.</p>`,
    '유쾌한':`<p>오사카 첫날의 결론: 라멘은 옳고, 야경은 더 옳다. 공항에 도착하자마자 난바로 달려가 든든하게 한 그릇을 비웠다.</p><p>도톤보리에서는 사진을 찍느라 바빴고, 오사카성에서는 계획보다 두 시간이나 오래 머물렀다. 그래도 야경을 봤으니 완벽한 선택이었다.</p><p>오늘 19,200보를 걸었지만 맛있는 걸 먹었으니 운동과 행복이 정확히 균형을 이뤘다.</p>`
  };
  $('#diaryText').innerHTML=variants[tone];
  navigate('diary'); toast(`${tone} 분위기의 여행일기를 만들었습니다.`);
}

$$('[data-action="generate-diary"]').forEach(b=>b.onclick=()=>generateDiary('감성적인'));
$$('[data-action="regenerate-diary"]').forEach(b=>b.onclick=()=>openModal(`<h3 class="form-title">어떤 분위기로 다시 쓸까요?</h3><div class="field"><select id="toneSelect"><option>감성적인</option><option>간결한</option><option>유쾌한</option></select></div><button class="modal-submit" id="toneSubmit">AI 일기 다시 생성</button>`));

document.addEventListener('click',e=>{
  if(e.target.id==='toneSubmit'){const tone=$('#toneSelect').value;closeModal();generateDiary(tone)}
  if(e.target.closest('[data-action="add-event"]')) addEventModal();
  if(e.target.closest('[data-action="add-expense"]')) addExpenseModal();
  if(e.target.closest('[data-action="quick-note"]')) quickNoteModal();
  if(e.target.closest('[data-action="share-diary"]')) toast('공유 링크가 준비되었습니다.');
});

function addEventModal(){
  openModal(`<h3 class="form-title">여행 기록 추가</h3><div class="field"><label>시간</label><input id="eventTime" type="time" value="21:30"></div><div class="field"><label>장소</label><input id="eventTitle" placeholder="예: 우메다 스카이빌딩"></div><div class="field"><label>메모</label><textarea id="eventDesc" rows="3" placeholder="기억하고 싶은 순간"></textarea></div><button class="modal-submit" id="saveEvent">타임라인에 추가</button>`);
  setTimeout(()=>{$('#saveEvent').onclick=()=>{const title=$('#eventTitle').value.trim();if(!title)return toast('장소를 입력해주세요.');state.events.push({time:$('#eventTime').value,title,desc:$('#eventDesc').value||'직접 추가한 여행 기록'});state.events.sort((a,b)=>a.time.localeCompare(b.time));renderTimeline();closeModal();toast('타임라인에 추가했습니다.')}},0);
}
function addExpenseModal(){
  openModal(`<h3 class="form-title">여행 비용 입력</h3><div class="field"><label>카테고리</label><select id="expenseName"><option>음식</option><option>교통</option><option>쇼핑</option><option>관광</option><option>기타</option></select></div><div class="field"><label>금액(원)</label><input id="expenseAmount" type="number" placeholder="25000"></div><div class="field"><label>메모</label><input id="expenseNote" placeholder="예: 우메다 카페"></div><button class="modal-submit" id="saveExpense">비용에 추가</button>`);
  setTimeout(()=>{$('#saveExpense').onclick=()=>{const amount=Number($('#expenseAmount').value);if(!amount)return toast('금액을 입력해주세요.');state.expenses.push({name:$('#expenseName').value,amount,note:$('#expenseNote').value||'직접 입력'});renderExpenses();closeModal();toast('여행비에 반영했습니다.')}},0);
}
function quickNoteModal(){
  openModal(`<h3 class="form-title">지금의 기억 남기기</h3><div class="field"><label>기분</label><select id="mood"><option>설렘</option><option>행복</option><option>평온</option><option>놀람</option><option>피곤함</option></select></div><div class="field"><label>메모</label><textarea id="noteText" rows="5" placeholder="지금 무엇이 가장 기억에 남나요?"></textarea></div><button class="modal-submit" id="saveNote">AI 기억에 추가</button>`);
  setTimeout(()=>{$('#saveNote').onclick=()=>{closeModal();toast(`${$('#mood').value} 감정과 메모를 저장했습니다.`)}},0);
}

$('#photoInput').addEventListener('change',e=>{
  const files=[...e.target.files];
  const gallery=$('#photoGallery');
  files.forEach(file=>{const img=document.createElement('img');img.src=URL.createObjectURL(file);gallery.prepend(img)});
  $('#photoCount').innerHTML=`${48+files.length}<small>장</small>`;
  $('#analysisCard').innerHTML=`<div class="scan-visual"><div class="scan-line"></div><span>AI</span></div><div><strong>${files.length}장의 사진 분석 완료</strong><p>장소 후보: 도톤보리 · 음식 후보: 일본식 요리 · 베스트 사진을 자동 선별했습니다.</p></div>`;
  toast('사진 분석이 완료되었습니다.');
});

$('#receiptInput').addEventListener('change',()=>{
  $('#analysisCard').innerHTML=`<div class="scan-visual"><div class="scan-line"></div><span>AI</span></div><div><strong>영수증 분석 완료</strong><p>이치란 라멘 · 1,180엔 · 음식 카테고리로 자동 분류했습니다.</p></div>`;
  toast('영수증에서 결제 내역을 추출했습니다.');
});

$('#detectLocation').onclick=()=>{
  const status=$('#locationStatus'); status.textContent='위치를 확인하는 중...';
  if(!navigator.geolocation){status.textContent='이 브라우저에서는 위치 기능을 지원하지 않습니다.';return}
  navigator.geolocation.getCurrentPosition(pos=>{
    $('#currentLocation').textContent=`위도 ${pos.coords.latitude.toFixed(3)}, 경도 ${pos.coords.longitude.toFixed(3)}`;
    status.textContent='GPS 위치를 방금 업데이트했습니다.';toast('현재 위치를 기록했습니다.');
  },()=>{status.textContent='위치 권한이 없어 데모 위치를 유지합니다.';toast('브라우저 위치 권한을 허용해주세요.');},{enableHighAccuracy:true,timeout:7000});
};

if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
renderTimeline();renderExpenses();
