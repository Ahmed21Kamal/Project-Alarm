let allSelect = document.querySelectorAll("select");
let time = document.querySelector("h2");
let button = document.querySelector("button");

let alarmTime = "";
let isAlarmSet = false;
let ringtone = new Audio("assets/audios/mixkit-happy-bells-notification-937.wav");

// 1️⃣ تحديث الوقت كل ثانية
function updateTime() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  let currentTime = `${hours}:${minutes}:${seconds} ${ampm}`;
  time.innerText = currentTime;

  // 4️⃣ تحقق من وقت المنبه
  if (alarmTime === `${hours}:${minutes} ${ampm}` && isAlarmSet) {
    ringtone.play();
    ringtone.loop = true;
  }
}

setInterval(updateTime, 1000);
updateTime();

// 2️⃣ تعبئة القوائم المنسدلة
for (let i = 12; i > 0; i--) {
  let value = i < 10 ? "0" + i : i;
  let option = `<option value="${value}">${value}</option>`;
  allSelect[0].insertAdjacentHTML("beforeend", option);
}

for (let i = 59; i >= 0; i--) {
  let value = i < 10 ? "0" + i : i;
  let option = `<option value="${value}">${value}</option>`;
  allSelect[1].insertAdjacentHTML("beforeend", option);
}

["AM", "PM"].forEach(period => {
  let option = `<option value="${period}">${period}</option>`;
  allSelect[2].insertAdjacentHTML("beforeend", option);
});

// 3️⃣ ضبط وتشغيل المنبه
button.addEventListener("click", function() {
  if (isAlarmSet) {
    alarmTime = "";
    ringtone.pause();
    button.innerText = "شغلي يا عم";
    isAlarmSet = false;
    allSelect.forEach(sel => sel.disabled = false);
    return;
  }

  let timeValue = `${allSelect[0].value}:${allSelect[1].value} ${allSelect[2].value}`;
  
  if (timeValue.includes("Hour") || timeValue.includes("Minute") || timeValue.includes("AM/PM")) {
    alert("اختار وقت المنبه الأول!");
    return;
  }

  alarmTime = timeValue;
  isAlarmSet = true;
  button.innerText = "وقف المنبه";
  allSelect.forEach(sel => sel.disabled = true);
});
