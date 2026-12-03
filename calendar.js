'use strict';
document.querySelectorAll('input[type="date"]').forEach(input=>{
  const label=document.querySelector(`label[for="${input.id}"]`);
  const wrap=document.createElement('div');
  wrap.className='date-picker';
  input.before(wrap);
  wrap.append(input);
  input.classList.add('date-source');
  input.tabIndex=-1;
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='date-trigger';
  trigger.id=input.id+'-trigger';
  trigger.setAttribute('aria-expanded','false');
  trigger.setAttribute('aria-controls',input.id+'-calendar');
  if(input.required)trigger.setAttribute('aria-required','true'); // 숨긴 날짜 입력 대신 이 버튼이 필수 입력임을 알린다
  label.htmlFor=trigger.id;
  const panel=document.createElement('div');
  panel.className='calendar';
  panel.id=input.id+'-calendar';
  panel.hidden=true;
  panel.innerHTML='<div class="calendar-heading"><span>날짜 선택</span><button type="button" class="calendar-close" aria-label="달력 닫기">×</button></div><div class="calendar-toolbar"><button type="button" class="calendar-prev" aria-label="이전 달">‹</button><div class="calendar-selects"><select class="calendar-year" aria-label="연도"></select><select class="calendar-month" aria-label="월"></select></div><button type="button" class="calendar-next" aria-label="다음 달">›</button></div><div class="calendar-week" aria-hidden="true"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div><div class="calendar-days" role="group" aria-label="날짜"></div><div class="calendar-footer"><span>원하는 날짜를 선택해 주세요</span><button type="button" class="calendar-today">오늘</button></div>';
  wrap.append(trigger,panel);
  const year=panel.querySelector('.calendar-year'),month=panel.querySelector('.calendar-month'),days=panel.querySelector('.calendar-days');
  const max=input.max||today(),min=input.min||'1900-01-01';
  for(let y=Number(max.slice(0,4));y>=Number(min.slice(0,4));y--)year.add(new Option(y+'년',y));
  for(let m=1;m<=12;m++)month.add(new Option(m+'월',m));
  function sync(){
    const value=input.value;
    trigger.innerHTML='<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/></svg>';
    trigger.firstChild.textContent=value?value.replace(/^(\d+)-(\d+)-(\d+)$/,'$1. $2. $3'):'연도 · 월 · 일을 선택해 주세요';
    trigger.classList.toggle('is-empty',!value);
    trigger.setAttribute('aria-label',label.textContent+': '+trigger.firstChild.textContent);
  }
  function render(){
    const y=Number(year.value),m=Number(month.value),prefix=y+'-'+String(m).padStart(2,'0');
    days.replaceChildren();
    for(let i=0;i<new Date(y,m-1,1).getDay();i++)days.append(document.createElement('span'));
    for(let d=1;d<=new Date(y,m,0).getDate();d++){
      const value=prefix+'-'+String(d).padStart(2,'0'),button=document.createElement('button');
      button.type='button';button.textContent=d;button.dataset.date=value;
      button.disabled=value<min||value>max;
      button.setAttribute('aria-label',`${y}년 ${m}월 ${d}일`);
      button.setAttribute('aria-pressed',String(value===input.value));
      if(value===today())button.setAttribute('aria-current','date');
      button.addEventListener('click',()=>{input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));close();});
      days.append(button);
    }
    panel.querySelector('.calendar-prev').disabled=prefix<=min.slice(0,7);
    panel.querySelector('.calendar-next').disabled=prefix>=max.slice(0,7);
    [...month.options].forEach(option=>{const p=y+'-'+String(option.value).padStart(2,'0');option.disabled=p<min.slice(0,7)||p>max.slice(0,7);});
  }
  function open(){
    const value=input.value||max;
    year.value=Number(value.slice(0,4));month.value=Number(value.slice(5,7));
    panel.hidden=false;trigger.setAttribute('aria-expanded','true');sync();render();
  }
  function close(){panel.hidden=true;trigger.setAttribute('aria-expanded','false');sync();trigger.focus();}
  trigger.addEventListener('click',()=>panel.hidden?open():close());
  panel.querySelector('.calendar-close').addEventListener('click',close);
  year.addEventListener('change',()=>{if(Number(year.value)===Number(max.slice(0,4))&&Number(month.value)>Number(max.slice(5,7)))month.value=Number(max.slice(5,7));render();});
  month.addEventListener('change',render);
  for(const [selector,step] of [['.calendar-prev',-1],['.calendar-next',1]])panel.querySelector(selector).addEventListener('click',()=>{const date=new Date(Number(year.value),Number(month.value)-1+step,1);year.value=date.getFullYear();month.value=date.getMonth()+1;render();});
  panel.querySelector('.calendar-today').addEventListener('click',()=>{year.value=Number(max.slice(0,4));month.value=Number(max.slice(5,7));render();days.querySelector('[aria-current="date"]')?.focus();});
  wrap.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){event.preventDefault();event.stopPropagation();close();}});
  input.addEventListener('change',sync);
  input.addEventListener('invalid',event=>{event.preventDefault();open();year.focus();});
  input.closest('dialog')?.addEventListener('toggle',()=>{sync();panel.hidden=true;trigger.setAttribute('aria-expanded','false');});
  sync();
});
