export function getColor(n) {
  if (n <= 10) return "#fbc400";
  if (n <= 20) return "#69c8f2";
  if (n <= 30) return "#ff7272";
  return "#aaa";
}

export function generateNumbers() {
  let nums = [];

  while (nums.length < 6) {
    let n = Math.floor(Math.random() * 45) + 1;
    if (!nums.includes(n)) nums.push(n);
  }

  nums.sort((a,b)=>a-b);

  let bonus;
  do {
    bonus = Math.floor(Math.random() * 45) + 1;
  } while (nums.includes(bonus));

  return { nums, bonus };
}