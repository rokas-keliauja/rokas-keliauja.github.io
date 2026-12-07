// paspaudus ant nuotraukos ji parodoma per visa ekrana
function rodytiDidele(nuotrauka) {
  var langas = document.getElementById("didele");
  var img = document.getElementById("didele-img");
  img.src = nuotrauka.src;
  langas.style.display = "block";
}

function uzdarytiDidele() {
  document.getElementById("didele").style.display = "none";
}

// metai footeryje
var metai = new Date().getFullYear();
var vieta = document.getElementById("metai");
if (vieta) {
  vieta.innerHTML = metai;
}
