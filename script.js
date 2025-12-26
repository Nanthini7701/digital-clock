// script.js - Digital Clock
function pad(n){return n.toString().padStart(2,'0')}

function updateClock(){
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const isAM = hours < 12;

  // 12-hour conversion
  const displayHour = ((hours + 11) % 12) + 1; // 1-12

  const timeStr = `${pad(displayHour)}:${pad(minutes)}:${pad(seconds)}`;
  document.getElementById('time').firstChild && (document.getElementById('time').childNodes[0].textContent = timeStr + ' ');

  document.getElementById('ampm').textContent = isAM ? 'AM' : 'PM';

  // Date display: Weekday, Mon Day, Year
  const dateOptions = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString(undefined, dateOptions);
}

// Initialize and update every second
updateClock();
setInterval(updateClock, 1000);

// Make time text node stable so updates only replace text rather than innerHTML
(function ensureTextNode(){
  const timeEl = document.getElementById('time');
  if(timeEl){
    const t = timeEl.textContent;
    timeEl.textContent = '';
    const txt = document.createTextNode(t);
    timeEl.appendChild(txt);
    const span = document.getElementById('ampm');
    if(span) timeEl.appendChild(span);
  }
})();