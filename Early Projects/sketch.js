// Click and drag the mouse to view the scene from different angles.

function setup() {
  createCanvas(500, 500, WEBGL);

  describe('Yellow City 3D');
}

function draw() {
  background(40,40,25);

  // Enable orbiting with the mouse.
  orbitControl();

  // Draw the plane.
  //plane([width], [height], [detailX], [detailY])
  //plane();

  //box([width], [height], [depth], [detailX], [detailY]);
  fill(235,235,235)
  //Walls
  push()
  translate(0,0,0);
  box(60,250,10)
  pop()

  fill(215,215,215)

    push()
translate(-10,0,-5);
  box(60,250,10)
  pop()

  fill(255)
  push()
translate(10,0,-5);
  box(60,250,10)
  pop()
  //translate(x,y,z)
  //box([width], [height], [depth]
  
  //cross
fill(100,102,0)
  push()
translate(0,-145,-5);
  box(10,45,10)
  pop()

  push()
translate(0,-150,-5);
  box(38,10,10)
  pop()


  //Backdrop building
  fill(18)
  push()
translate(0,-150,-200);
  box(500,500,10)
  pop()
//rightbrick
  push()
translate(50,-200,-200);
  box(400,500,10)
  pop()

//backdrop windows
fill(0)
push()
translate(-550,-400,-180)
rect(480,250,20,10)
rect(480,100,20,10)
rect(550,100,20,10)
fill(35,35,0)
rect(550,100,20,10)
rect(550,180,20,10)
rect(670,180,20,10)
rect(670,220,20,10)
rect(670,400,20,10)
rect(400,180,20,10)
pop()
///////////////////////////////

  fill(0)
  //leftWindows
  push()
translate(-15,-230,10);
rect(0,150,5,10)
rect(0,180,5,10)
rect(0,210,5,10)
rect(0,240,5,10)
rect(0,270,5,10)
pop()

//rightWindows
push()
translate(12,-200,10);
rect(0,150,5,10)
rect(0,180,5,10)
rect(0,210,5,10)
rect(0,240,5,10)
rect(0,270,5,10)
pop()

noStroke()
}