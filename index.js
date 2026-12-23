let fah = new Audio("./fah.mp3");

document.getElementById('b').onclick = function(){
  document.getElementById('hid').style.display = "block";
  document.getElementById('hid1').style.display = "block";
  fah.play();
}
