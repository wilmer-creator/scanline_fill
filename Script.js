// ======================================================
// OBTENER CANVAS
// ======================================================

const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

// ======================================================
// DEFINIR POLÍGONO
// ======================================================

const polygon = [
    { x: 100, y: 100 },
    { x: 300, y: 120 },
    { x: 350, y: 250 },
    { x: 250, y: 350 },
    { x: 120, y: 300 }
];

// ======================================================
// DIBUJAR CONTORNO
// ======================================================

ctx.beginPath();

ctx.moveTo(polygon[0].x, polygon[0].y);

for(let i = 1; i < polygon.length; i++){

    ctx.lineTo(
        polygon[i].x,
        polygon[i].y
    );

}

ctx.closePath();

// Corrección del color
ctx.strokeStyle = "red";

ctx.lineWidth = 2;

ctx.stroke();

// ======================================================
// PREPARACIÓN DEL ALGORITMO
// ======================================================

// Clase inicial
class ScanlineFill{

    constructor(ctx){

        this.ctx = ctx;

    }

}

console.log("Preparacion inicial de Scanline Fill");