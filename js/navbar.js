
document.addEventListener("DOMContentLoaded", () => {
  const navbarContainer = document.getElementById("navbar");

  if (navbarContainer) {
    fetch("navbar.html")
      .then(response => response.text())
      .then(html => {
        navbarContainer.innerHTML = html;
      })
      .catch(error => {
        console.error("Error al cargar el navbar:", error);
      });
  }
});

//problema 1
function notaFinal() {
    const parcial1 = parseInt(document.getElementById("nota1").value);
    const parcial2 = parseInt(document.getElementById("nota2").value);
    const parcial3 = parseInt(document.getElementById("nota3").value);

    if (isNaN(parcial1) || isNaN(parcial2) || isNaN(parcial3) || parcial1 < 0 || parcial1 > 100 || parcial2 < 0 || parcial2 > 100 || parcial3 < 0 || parcial3 > 100) {
        alert('Por favor ingrese numeros validos (0-100).');
        return;
    }

    let total = (parcial1 + parcial2 + parcial3)/3;
    let tparcial = total * 0.6;
    let a = " y es imposible obtener una A.";
    let b = ", es imposible obtener una B";
    let c = ", es imposible obtener una C";
    let d = "";
    let mensaje = "";
    let semestral = 100;
    let necesario;

    if (tparcial > 0.4) {
        mensaje = "Es imposible obtener una calificación aprobatoria. F";
    }
    if (tparcial > 0.3) {
        d = `${necesario} para obtener una D`;
    }
    if (tparcial > 0.2) {
        c = `, ${necesario} para obtener una C`;
    }
    if (tparcial > 0.1) {
        b = `, ${necesario} para obtener una B`;
    }
    if (tparcial <= 0.1) {
        a = `y ${necesario} para obtener una A.`;
    }
    if (total> 40){
      alert(mensaje);
    } else {
      alert(`Necesita un mínimo de ${d}${c}${b}${a}`);
    }
}

//problema 2
function generarMatriz() {
    const n = parseInt(document.getElementById("dimension").value);
    if (isNaN(n) || n <= 0) {
        alert('Por favor ingrese un numero valido para la dimension.');
        return;
}
    let matriz = [];
    for (let i = 0; i < n; i++) {
        matriz[i] = [];
        for (let j = 0; j < n; j++) {
            matriz[i][j] = Math.floor(Math.random() * 100);
        }
    }

    let resultado = "Matriz Generada:<br>";
    for (let i = 0; i < n; i++) {
        resultado += matriz[i].join(" ") + "<br>";
    }

    document.getElementById("resultadoMatriz").innerHTML = resultado;
}