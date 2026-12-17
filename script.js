function visSpådom() {
  document.getElementById("melding").style.color = "darkgreen";
  let spådom = "Nusa går til Arsenal i januar!";
  document.getElementById("melding").textContent = spådom;
}

function tilbakestill() {
  document.getElementById("melding").style.color = "darkred";
  document.getElementById("melding").textContent =
    "Trykk på knappen for min spådom.";
}

function visAntonioNusa() {
  document.getElementById("melding").textContent =
    "https://no.wikipedia.org/wiki/Fil:Antonio_Nusa_Norway.jpg";
}

let antallKlikk = 0;

function tellKlikk() {
  antallKlikk = antallKlikk + 1;
  document.getElementById("teller").textContent = antallKlikk;
}

function nullstillteller() {
  antallKlikk = 0;
  document.getElementById("teller").textContent = antallKlikk;
}
