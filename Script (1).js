let noseconeLength = 35;
let wheelDiameter = 30;
let sidepodWidth = 45;
let haloPosition = 35;
let rearWingSize = 35;

let carCanvas;
let sliders = {};

function setup() {
  carCanvas = createCanvas(windowWidth, windowHeight, WEBGL);
  carCanvas.parent("ui");

  // Create sliders
  sliders.nose = createSlider(0, 70, noseconeLength);
  sliders.nose.position(20, 40);
  sliders.nose.input(() => noseconeLength = sliders.nose.value());

  sliders.wheel = createSlider(20, 40, wheelDiameter);
  sliders.wheel.position(20, 80);
  sliders.wheel.input(() => wheelDiameter = sliders.wheel.value());

  sliders.sidepod = createSlider(30, 60, sidepodWidth);
  sliders.sidepod.position(20, 120);
  sliders.sidepod.input(() => sidepodWidth = sliders.sidepod.value());

  sliders.halo = createSlider(0, 70, haloPosition);
  sliders.halo.position(20, 160);
  sliders.halo.input(() => haloPosition = sliders.halo.value());

  sliders.rearWing = createSlider(10, 60, rearWingSize);
  sliders.rearWing.position(20, 200);
  sliders.rearWing.input(() => rearWingSize = sliders.rearWing.value());
}

function draw() {
  background(220);
  orbitControl();
  directionalLight(255, 255, 255, 0.5, 1, -1);
  ambientLight(120);

  push();
  rotateY(frameCount * 0.005);
  drawCar();
  pop();
}

function drawCar() {
  // Nosecone
  push();
  translate(-noseconeLength / 2, 0, 0);
  box(noseconeLength, 20, 20);
  pop();

  // Sidepods
  push();
  translate(0, 15, -sidepodWidth / 2);
  box(60, 10, sidepodWidth);
  pop();

  // Halo
  push();
  translate(haloPosition - 35, -10, 0);
  torus(10, 2);
  pop();

  // Rear Wing
  push();
  translate(60, -10, 0);
  box(10, 5, rearWingSize);
  pop();

  // Wheels
  push();
  let wheelOffsetX = 20;
  let wheelOffsetZ = sidepodWidth / 2 + 10;
  drawWheel(-wheelOffsetX, 15, wheelOffsetZ);
  drawWheel(wheelOffsetX, 15, wheelOffsetZ);
  drawWheel(-wheelOffsetX, 15, -wheelOffsetZ);
  drawWheel(wheelOffsetX, 15, -wheelOffsetZ);
  pop();
}

function drawWheel(x, y, z) {
  push();
  translate(x, y, z);
  rotateX(HALF_PI);
  cylinder(wheelDiameter / 4, wheelDiameter);
  pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}