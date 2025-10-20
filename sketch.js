let data;
let url =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQROEpc2qdf7lboumAa2no7GlLI7e1BMj5zr9egLEpWDOJV2E8uiGZfHQAGSl9ygtg-aiTPRtczs8_5/pub?gid=130585834&single=true&output=csv";

let index = 0;
let maxValues = {};

function preload() {
  data = loadTable(url, "csv", "header");
}

function setup() {
  createCanvas(500, 400);
  textAlign(CENTER);

  // max for each nutrient
  let nutrients = ["Calories", "Sugar", "Carbs", "Sodium", "Protein"];
  nutrients.forEach((n) => {
    let col = data.getColumn(n).map((v) => float(v));
    maxValues[n] = max(col);
  });
}

function draw() {
  background(0);

  let row = data.rows[index];
  let food = row.get("Food");

  let nutrients = ["Calories", "Sugar", "Carbs", "Sodium", "Protein"];
  let colors = ["red", "green", "blue", "yellow", "orange"];

  fill(255);
  textSize(20);
  text(food, width / 2, 40);

  let barWidth = 50;
  let totalBars = nutrients.length;
  let spacing = (width - 100) / totalBars;
  let baseY = height - 80;

  for (let i = 0; i < nutrients.length; i++) {
    let label = nutrients[i];
    let value = row.get(label);

    // scale by each max
    let h = map(value, 0, maxValues[label], 0, 200);
    let x = 60 + i * spacing;
    let y = baseY - h;

    fill(colors[i]);
    noStroke();
    rect(x, y, barWidth, h);

    fill(255);
    textSize(12);
    text(label, x + barWidth / 2, baseY + 15);
    text(value, x + barWidth / 2, y - 10);
  }

  textSize(14);
  text("Use ← and → to switch protein bars", width / 2, height - 25);
}

function keyPressed() {
  if (keyCode === RIGHT_ARROW) {
    index = (index + 1) % data.getRowCount();
  } else if (keyCode === LEFT_ARROW) {
    index = (index - 1 + data.getRowCount()) % data.getRowCount();
  }
}