// 🚀 Jogo de Nave - p5.js
let nave;
let tiros = [];
let asteroides = [];
let pontos = 0;
let vidas = 3;
let gameOver = false;

function setup() {
  createCanvas(800, 600);
  nave = new Nave();
  angleMode(DEGREES);

  // Criar asteroides iniciais
  for (let i = 0; i < 5; i++) {
    asteroides.push(new Asteroide());
  }
}

function draw() {
  background(0);

  // Mostrar pontuação e vidas
  fill(255);
  textSize(20);
  text("Pontos: " + pontos, 20, 30);
  text("Vidas: " + vidas, 20, 60);

  if (gameOver) {
    textSize(50);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width / 2, height / 2);
    return;
  }

  nave.mostrar();
  nave.mover();

  // Mostrar e mover tiros
  for (let i = tiros.length - 1; i >= 0; i--) {
    tiros[i].mostrar();
    tiros[i].mover();

    // Remove tiro se sair da tela
    if (tiros[i].y < 0) {
      tiros.splice(i, 1);
    }
  }

  // Mostrar e mover asteroides
  for (let i = asteroides.length - 1; i >= 0; i--) {
    asteroides[i].mostrar();
    asteroides[i].mover();

    // Colisão nave x asteroide
    if (dist(nave.x, nave.y, asteroides[i].x, asteroides[i].y) < 30) {
      vidas--;
      asteroides.splice(i, 1);
      asteroides.push(new Asteroide());
      if (vidas <= 0) {
        gameOver = true;
      }
    }

    // Colisão tiro x asteroide
    for (let j = tiros.length - 1; j >= 0; j--) {
      if (dist(tiros[j].x, tiros[j].y, asteroides[i].x, asteroides[i].y) < 25) {
        pontos += 10;
        tiros.splice(j, 1);
        asteroides.splice(i, 1);
        asteroides.push(new Asteroide());
        break;
      }
    }
  }
}

// Classe Nave
class Nave {
  constructor() {
    this.x = width / 2;
    this.y = height - 40;
    this.vel = 7;
  }

  mostrar() {
    fill(200, 50, 50);
    noStroke();
    // corpo
    triangle(this.x, this.y - 20, this.x - 15, this.y + 20, this.x + 15, this.y + 20);
    // detalhes
    fill(180);
    rect(this.x - 5, this.y + 5, 10, 15);
  }

  mover() {
    if (keyIsDown(LEFT_ARROW) && this.x > 20) {
      this.x -= this.vel;
    }
    if (keyIsDown(RIGHT_ARROW) && this.x < width - 20) {
      this.x += this.vel;
    }
  }
}

// Classe Tiro
class Tiro {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vel = 10;
  }

  mostrar() {
    fill(0, 255, 0);
    rect(this.x - 2, this.y, 4, 15);
  }

  mover() {
    this.y -= this.vel;
  }
}

// Classe Asteroide
class Asteroide {
  constructor() {
    this.x = random(20, width - 20);
    this.y = random(-200, -40);
    this.vel = random(2, 5);
  }

  mostrar() {
    fill(150);
    ellipse(this.x, this.y, 40);
  }

  mover() {
    this.y += this.vel;
    if (this.y > height + 20) {
      this.x = random(20, width - 20);
      this.y = random(-200, -40);
      this.vel = random(2, 5);
    }
  }
}

function keyPressed() {
  if (key === " ") {
    tiros.push(new Tiro(nave.x, nave.y - 20));
  }
}
    