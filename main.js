// Obtener el canvas
var canvas = document.getElementById("canvas");

// Obtener el contexto para saber que formato usare si 2d o 3d
var ctx = canvas.getContext("2d");

//hacer un ajuste automatico a la mitad de la pantalla
// canvas.width=window.innerWidth/2;
// canvas.height=window.innerHeight/2;


// Color del rectángulo
ctx.fillStyle = "purple";

// Dibujar rectángulo (x,y,ancho,alto)
ctx.fillRect(180, 10, 250, 150);
