
const tiers = ["HT1","HT2","HT3","HT4","HT5","LT1","LT2","LT3","LT4","LT5"];

const gamemodes = [
  "Sword","Axe","Crystal","UHC","NethPot","DiaPot",
  "SMP","Lifesteal","Vanilla","Mace","Cart PvP",
  "Bow","Trident","Bedrock","Pot","OP"
];

const board = document.getElementById("tierboard");
const grid = document.getElementById("modesgrid");

if (board) {
  board.innerHTML = tiers.map(tier => `
    <div class="tier">
      <strong>${tier}</strong>
      <div>No players ranked yet</div>
    </div>
  `).join("");
}

if (grid) {
  grid.innerHTML = gamemodes.map(mode => `
    <a class="mode" href="gamemode.html?mode=${encodeURIComponent(mode)}">
      <b>${mode} Tiers ↗</b>
      <p>Explore the ${mode} competitive rankings.</p>
    </a>
  `).join("");
}
