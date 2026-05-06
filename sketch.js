let video;
let prevFrame;
let size = 10;
let threshold = 80;
let pixelSizes = [];
let img;

function preload(){
  img = loadImage("bkg3.jpg");
}
function setup() {
  createCanvas(640, 480);
  pixelDensity(3);
  video = createCapture(VIDEO);
  video.size(width / size, height / size);
  video.hide();
  img.resize(width, height);
  prevFrame = createImage(video.width, video.height);

  for (let i = 0; i < (video.width * video.height); i++) {
    pixelSizes[i] = size;
  }
}

function draw() {
  background(255);
  image(img,0,0);
  video.loadPixels();
  prevFrame.loadPixels();

  for (let y = 0; y < video.height; y++) {
    for (let x = 0; x < video.width; x++) {
      let index = (x + y * video.width);
      let pIndex = index * 4;

      let r1 = video.pixels[pIndex + 0];
      let g1 = video.pixels[pIndex + 1];
      let b1 = video.pixels[pIndex + 2];

      let r2 = prevFrame.pixels[pIndex + 0];
      let g2 = prevFrame.pixels[pIndex + 1];
      let b2 = prevFrame.pixels[pIndex + 2];

      let diff = dist(r1, g1, b1, r2, g2, b2);

      if (diff > threshold) {
        pixelSizes[index] = 0; 
      } else {
        pixelSizes[index] = lerp(pixelSizes[index], size, 0.05);
      }

      fill(r1, g1, b1);
      noStroke();
      rectMode(CENTER);
      rect(x * size + size/2, y * size + size/2, pixelSizes[index], pixelSizes[index]);
    }
  }

  prevFrame.copy(video, 0, 0, video.width, video.height, 0, 0, video.width, video.height);
}