// Denne siden lar brukeren gi en vurdering med stjerner
// Når brukeren klikker på en stjerne
// Oppdateres tekst og farge dynamisk ved hjelp av DOM


let knapper = document.querySelectorAll("button");
let resultat = document.getElementById("resultat");

for (let i = 0; i < knapper.length; i++) {
  knapper[i].addEventListener("click", function () {
    let verdi = Number(knapper[i].dataset.verdi);

    if (verdi <= 2) {
      resultat.textContent = "Lav vurdering: " + "⭐️".repeat(verdi);
      resultat.style.color = "red";
    } else if (verdi === 3) {
      resultat.textContent = "Middels vurdering: " + "⭐️".repeat(verdi);
      resultat.style.color = "orange";
    } else {
      resultat.textContent = "Høy vurdering: " + "⭐️".repeat(verdi);
      resultat.style.color = "green";
    }
  });
}

