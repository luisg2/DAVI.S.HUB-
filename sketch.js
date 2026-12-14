let avatar;
let BG;
let angleY = 0;

let items = [
  { x: 0, y: 0, z: 250, hitRadius: 65, name: "Early Projects", url: "https://luisg2.github.io/DAVI.S.HUB-/Early Projects/" },
  { x: 250, y: 0, z: 0, hitRadius: 65, name: "In Progress", url: "https://luisg2.github.io/DAVI.S.HUB-/In Progress/" },
  { x: 0, y: 0, z: -250, hitRadius: 50, name: "Works", url: "https://luisg2.github.io/DAVI.S.HUB-/WORKS/" },
  { x: -250, y: 0, z: 0, hitRadius: 80, name: "About", url: "https://luisg2.github.io/DAVI.S.HUB-/ABOUT/" }
];

async function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  fullscreen();

  for (let item of items) {
    item.link = createA(item.url, item.name || item.url, "_blank");
    
  }

  avatar = await loadModel("./Assets/avatar.obj");
  BG = await loadImage("./Assets/Pano.png");

  angleMode(DEGREES);
}

function mouseClicked() {
  for (let i = 0; i < items.length; i++) {
    
    let item = items[i];

    let isInFront = item.screenPos.z > 0 && item.screenPos.z < 1; // is it the geometry first? 
    if (isInFront && dist(mouseX, mouseY, item.screenPos.x, item.screenPos.y) < item.hitRadius) { 
      item.link.elt.click(); 
      break;
    }
  }
}

function draw() {
  rotateY(angleY);

  panorama(BG);
  imageLight(BG);

  for (let item of items) {
    item.screenPos = worldToScreen(item.x, item.y, item.z); // is the hit radius to the specific position of each item touching in x and y
  }

  strokeWeight(0.01);
  specularMaterial(255, 0, 0, 30);
  shininess(200);
  metalness(100);

  // 1. Yellow box
  push();
  fill(255, 255, 0, 50);
  translate(0, 0, 250);
  rotateWithFrameCount();
  box(70, 70, 70);
  pop();

  // 2. Cyan box
  push();
  fill(0, 255, 255, 80);
  translate(250, 0, 0);
  rotateWithFrameCount();
  box(70, 70, 70);
  pop();

  // 3. Red sphere
  push();
  fill(255, 0, 0, 80);
  translate(0, 0, -250);
  rotateWithFrameCount();
  sphere(45);
  pop();

  // 4. Avatar model
  push();
  fill(0, 255, 20, 80);
  translate(-250, 0, 0);
  rotateWithFrameCount();
  scale(0.3);
  model(avatar);
  pop();
}

function mouseWheel(event) { //scroll left and right
  angleY += (event.deltaX + event.deltaY) * 0.2;
  return false;
}

function rotateWithFrameCount() {
  rotateY(frameCount);
}
