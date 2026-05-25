import "bootstrap";
import "./style.css";
import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

// 👉 Función que genera una carta nueva
function generateCard() {
  // Lista de palos
  const cardEmojis = ["♦", "♥", "♠", "♣"];

  // Lista de números/letras
  const cardNumber = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  // Número aleatorio
  const ramdomNumber = cardNumber[Math.floor(Math.random() * cardNumber.length)];

  // Palo aleatorio
  const ramdomEmojis = cardEmojis[Math.floor(Math.random() * cardEmojis.length)];

  console.log(ramdomNumber);
  console.log(ramdomEmojis);

  // Elementos del DOM
  const palosArriba = document.getElementById("palosArriba");
  const paloNumero = document.getElementById("paloNumero");
  const palosAbajo = document.getElementById("palosAbajo");

  // Pongo los valores en la carta
  palosArriba.innerHTML = ramdomEmojis;
  paloNumero.innerHTML = ramdomNumber;
  palosAbajo.innerHTML = ramdomEmojis;

  // Colores según el palo
  if (ramdomEmojis === "♥" || ramdomEmojis === "♦") {
    paloNumero.style.color = "black";
    palosArriba.style.color = "red";
    palosAbajo.style.color = "red";
  } else {
    paloNumero.style.color = "black";
    palosArriba.style.color = "black";
    palosAbajo.style.color = "black";
  }
}

// Función que se llama al hacer clic en el botón
window.hacerClick = function () { generateCard(); };

// Cuando la página carga por primera vez, genera una carta
window.onload = function () {
  generateCard();
};

