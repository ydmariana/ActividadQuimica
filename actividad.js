document.addEventListener("DOMContentLoaded", function () {
  const niveles = ["K = 1", "L = 2", "M = 3", "N = 4", "O = 5", "P = 6", "Q = 7"];
  const subniveles = ["s", "p", "d", "f"];
  const tbody = document.querySelector("#tabla tbody");

  for (let i = 0; i < niveles.length; i++) {
    const fila = document.createElement("tr");

    const celdaNivel = document.createElement("td");
    celdaNivel.textContent = niveles[i];
    fila.appendChild(celdaNivel);

    for (let j = 0; j < subniveles.length; j++) {
      const celda = document.createElement("td");
      celda.classList.add(subniveles[j]);

      if (j === 0) {
        celda.textContent = `${i + 1}${subniveles[j]}`;
      } else if (j === 1 && i >= 1) {
        celda.textContent = `${i + 1}${subniveles[j]}`;
      } else if (j === 2 && i >= 2) {
        celda.textContent = `${i + 1}${subniveles[j]}`;
      } else if (j === 3 && i >= 3) {
        celda.textContent = `${i + 1}${subniveles[j]}`;
      } else {
        celda.textContent = "-";
        celda.classList.add("empty");
      }

      fila.appendChild(celda);
    }

    tbody.appendChild(fila);
  }

  const orden = [
    "1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p",
    "5s", "4d", "5p", "6s", "4f", "5d", "6p",
    "7s", "5f", "6d", "7p"
  ];

});
