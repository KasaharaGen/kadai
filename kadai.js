const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function judgeHand([d1, d2, d3]) {
  const s = [d1, d2, d3].sort((a,b)=>a-b);

  if (s[0] === 1 && s[1] === 1 && s[2] === 1) return { name: "ピンゾロ", tone: "good" };
  if (s[0] === s[1] && s[1] === s[2])       return { name: "あらし",   tone: "good" };
  if (s[0] === 4 && s[1] === 5 && s[2] === 6) return { name: "しごろ", tone: "good" };
  if (s[0] === 1 && s[1] === 2 && s[2] === 3) return { name: "ヒフミ", tone: "bad" };

  if (s[0] === s[1] && s[1] !== s[2]) return { name: `${s[2]}の目`, tone: s[2] >= 5 ? "good" : s[2] >= 3 ? "mid" : "bad" };
  if (s[0] === s[2] && s[1] !== s[2]) return { name: `${s[1]}の目`, tone: s[1] >= 5 ? "good" : s[1] >= 3 ? "mid" : "bad" };
  if (s[1] === s[2] && s[0] !== s[1]) return { name: `${s[0]}の目`, tone: s[0] >= 5 ? "good" : s[0] >= 3 ? "mid" : "bad" };

  return { name: "役なし", tone: "mid" };
}

const DIE_LAYOUTS = {
  1: [[50,50]],
  2: [[25,25],[75,75]],
  3: [[25,25],[50,50],[75,75]],
  4: [[25,25],[25,75],[75,25],[75,75]],
  5: [[25,25],[25,75],[50,50],[75,25],[75,75]],
  6: [[25,20],[25,50],[25,80],[75,20],[75,50],[75,80]]
};

function renderDie(area, value){
  area.innerHTML = "";
  const layout = DIE_LAYOUTS[value];
  layout.forEach(([x,y])=>{
    const pip = document.createElement("span");
    pip.className = "pip";
    pip.style.left = `calc(${x}% - 6px)`;
    pip.style.top  = `calc(${y}% - 6px)`;
    area.appendChild(pip);
  });
}

const area1 = document.getElementById("area1");
const area2 = document.getElementById("area2");
const area3 = document.getElementById("area3");
const dieEls = [...document.querySelectorAll(".die")];
const roleEl = document.getElementById("roleNow");
const valsEl = document.getElementById("valsNow");
const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");

renderDie(area1, 1);
renderDie(area2, 2);
renderDie(area3, 3);
roleEl.textContent = "—";


function rollOnceUI(duration=900){
  dieEls.forEach(d=>d.classList.add("rolling"));
  const tick = 80;
  const inter = setInterval(()=>{
    renderDie(area1, randInt(1,6));
    renderDie(area2, randInt(1,6));
    renderDie(area3, randInt(1,6));
  }, tick);

  return new Promise(resolve=>{
    setTimeout(()=>{
      clearInterval(inter);
      dieEls.forEach(d=>d.classList.remove("rolling"));

      const d1 = randInt(1,6);
      const d2 = randInt(1,6);
      const d3 = randInt(1,6);
      [d1,d2,d3].forEach((v,i)=>renderDie([area1,area2,area3][i], v));

      const hand = judgeHand([d1,d2,d3]);
      roleEl.textContent = hand.name;
      roleEl.className = `role ${hand.tone}`;
      resolve();
    }, duration);
  });
}

rollBtn.addEventListener("click", async ()=>{
  rollBtn.disabled = true;
  await rollOnceUI();
  rollBtn.disabled = false;
});

resetBtn.addEventListener("click", ()=>{
  renderDie(area1, 1);
  renderDie(area2, 2);
  renderDie(area3, 3);
  roleEl.textContent = "—";
  roleEl.className = "role";
});
