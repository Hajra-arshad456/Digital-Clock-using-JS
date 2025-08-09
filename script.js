function updateClock()
{
const a = new Date();   
let h = a.getHours();
let m = a.getMinutes();
let s = a.getSeconds();



  let ampm = h >= 12 ? 'PM':'AM';


  
  h = h % 12;
  h = h ? h : 12; // the hour '0' should be '12'

  // Add 0 before single digit ( like 9 will be 09)
hours = (h < 10) ? "0" + h : h;
  minutes = (m < 10) ? "0" + m : m;
  seconds = (s < 10) ? "0" + s : s;

 

  document.querySelector(".hour-val").textContent = hours;
  document.querySelector(".minute-val").textContent = minutes;
  document.querySelector(".second-val").textContent = seconds;
  document.querySelector(".ampm").textContent = ampm;
}


setInterval(updateClock, 1000)

updateClock()