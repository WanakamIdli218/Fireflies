let walkers = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < 50; i++) {
    walkers.push(createVector(random(width), random(height)));
    
    //.push() puts that vector at the end of the walkers array.
    
  }
}

function draw() {
  noStroke();
  fill(0, 20);
  rect(0, 0, width, height); 
  // fading background

  
  
  for (let p of walkers) {
    fill(255, 255, 150, 200);
    ellipse(p.x, p.y, 6, 6);
    p.x += random(-2, 2);
    p.y += random(-2, 2);
    
    //This means each frame, the walker takes a small random step in any direction.
    
  }
}
