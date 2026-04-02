// Austin Dinh April 1, 2024 //
//Adapted from https://javascript30.com/ Java Script Clock //
//New: Using back ticks and "Template Literals"//
//changed the selector method to use getElementById//
//const secondHand = document.getElementById('second-hand');
//const minsHand = document.getElementById('min-hand');
//const hourHand = document.getElementById('hour-hand')//

const secondHand = document.getElementById('second-hand');
const minsHand = document.getElementById('min-hand');
const hourHand = document.getElementById('hour-hand');

function setDate() {
  const now = new Date();

  const seconds = now.getSeconds();
  const secondsDegrees = ((seconds / 60) * 360) + 90;
  secondHand.style.transform = `rotate(${secondsDegrees}deg)`;

  const mins = now.getMinutes();
  const minsDegrees = ((mins / 60) * 360) + ((seconds/60)*6) + 90;
  minsHand.style.transform = `rotate(${minsDegrees}deg)`;

  const hour = now.getHours();
  const hourDegrees = ((hour / 12) * 360) + ((mins/60)*30) + 90;
  hourHand.style.transform = `rotate(${hourDegrees}deg)`;
// By adding this if else statement used to figure out if the hour will produce am or pm//
  let suffix="";
  if(hour < 12){
    suffix="am";
  } else{
    suffix="pm";
  }
//added the actual time of the clock as a digital clock
  digitalTime.textContent= hour + ":"  + mins +":" + seconds + "" + suffix;
}



setInterval(setDate, 1000);

setDate();
