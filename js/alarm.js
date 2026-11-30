/* =====================================================
   БУДИЛЬНИК
   ===================================================== */
function saveAlarm(){
  const btn = document.getElementById('saveAlarm');
  if(!btn) return;
  const old = btn.textContent;
  btn.textContent = 'Сохранено';
  setTimeout(()=>{ btn.textContent = old; }, 1500);
}

function handleAlarmTimeChange(){
  const input = document.getElementById('alarmTime');
  const display = document.getElementById('alarmDisplay');
  if(!input || !display) return;
  display.textContent = input.value;
  display.classList.remove('flip');
  void display.offsetWidth;
  display.classList.add('flip');
}

function handleWindowRangeChange(){
  const range = document.getElementById('windowRange');
  const label = document.getElementById('windowLabel');
  if(!range || !label) return;
  label.textContent = range.value + ' мин';
}

function initAlarm(){
  [1,2,3,4,5].forEach(i=>{
    const el = document.querySelector(`#daysBox .day[data-day="${i}"]`);
    if(el) el.classList.add('on');
  });
}