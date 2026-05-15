// Obtener canvas
const canvas = document.getElementById("canvas");

// Obtener contexto 2D
const ctx = canvas.getContext("2d");

// Tamaño inicial del canvas
canvas.width = 800;
canvas.height = 600;

// Color de prueba
ctx.fillStyle = "red";

// Dibujar cuadrado de prueba
ctx.fillRect(100, 100, 150, 150);

console.log("Inicio del proyecto Scanline Fill");