import { getColor, generateNumbers } from "./utils.js";

let current = [];

document.getElementById("drawBtn").onclick = () => {
  const result = generateNumbers();
  current = result.nums;
  render(result.nums, result.bonus);
};

document.getElementById("saveBtn").onclick = save;

document.getElementById("simBtn").onclick = simulate;

function render(nums, bonus) {
  document.getElementById("numbers").innerHTML =
    `<div class="row">${nums.map(n =>
      `<div class="ball" style="background:${getColor(n)}">${n}</div>`
    ).join("")}</div>`;

  document.getElementById("bonus").innerHTML =
    `<div class="row">
      <div class="ball" style="border:2px solid black;background:${getColor(bonus)}">${bonus}</div>
    </div>`;
}

function save() {
  let saved = JSON.parse(localStorage.getItem("lotto") || "[]");
  saved.push(current);
  localStorage.setItem("lotto", JSON.stringify(saved));

  document.getElementById("saved").innerHTML =
    saved.map(s => s.join(", ")).join("<br>");
}

function simulate() {
  let tries = 10000;
  let win = 0;

  for (let i=0;i<tries;i++) {
    let test = generateNumbers().nums;
    let match = test.filter(n => current.includes(n)).length;
    if (match >= 3) win++;
  }

  document.getElementById("stats").innerText =
    `${(win/tries*100).toFixed(2)}% 확률`;
}