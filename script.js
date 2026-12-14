const TEAMS = ["India", "Australia", "England", "New Zealand",
               "South Africa", "Pakistan", "Sri Lanka", "West Indies"];
const TOTAL_BALLS = 120;

const $ = (id) => document.getElementById(id);

// Fill both team dropdowns
for (const id of ["batting", "bowling"]) {
  for (const team of TEAMS) {
    $(id).add(new Option(team, team));
  }
}
$("bowling").selectedIndex = 1;

// "10.3" means 10 overs and 3 balls, which is 63 balls
function oversToBalls(overs) {
  const whole = Math.floor(overs);
  const extra = Math.round((overs - whole) * 10);
  const valid = extra <= 5 && Math.abs(overs * 10 - Math.round(overs * 10)) < 1e-9;
  return valid ? whole * 6 + extra : null;
}

function validate(batting, bowling, overs, runs, wickets) {
  if (batting === bowling) return "Choose two different teams.";
  if ([overs, runs, wickets].some(Number.isNaN)) return "Fill in overs, runs and wickets.";
  if (overs <= 0 || overs > 20) return "Overs must be between 0.1 and 20.";
  if (oversToBalls(overs) === null) return "After the decimal point, use 0 to 5 balls (e.g. 10.3).";
  if (!Number.isInteger(runs) || runs < 0 || runs > 400) return "Runs must be a whole number from 0 to 400.";
  if (!Number.isInteger(wickets) || wickets < 0 || wickets > 10) return "Wickets must be a whole number from 0 to 10.";
  return "";
}

function predict(balls, runs, wickets, parScore) {
  const remaining = wickets === 10 ? 0 : TOTAL_BALLS - balls;
  const currentRate = (runs * 6) / balls;
  const parRate = parScore / 20;

  // Trust the current run rate more as the innings goes on
  const weight = balls / (balls + 36);
  const blendedRate = weight * currentRate + (1 - weight) * parRate;

  // Fewer wickets in hand means slower scoring
  const wicketFactor = Math.max(0.5, 1.15 - 0.07 * wickets);

  const score = Math.round(runs + (blendedRate * wicketFactor * remaining) / 6);
  const margin = Math.round(remaining * 0.15);
  return { score, low: Math.max(runs, score - margin), high: score + margin, currentRate };
}

$("match-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const batting = $("batting").value;
  const bowling = $("bowling").value;
  const overs = $("overs").valueAsNumber;
  const runs = $("runs").valueAsNumber;
  const wickets = $("wickets").valueAsNumber;

  const error = validate(batting, bowling, overs, runs, wickets);
  $("error").textContent = error;
  $("result").hidden = Boolean(error);
  if (error) return;

  const r = predict(oversToBalls(overs), runs, wickets, Number($("pitch").value));
  $("match-title").textContent = `${batting} vs ${bowling}`;
  $("score").textContent = r.score;
  $("range").textContent = `Likely range: ${r.low} to ${r.high}`;
  $("rate").textContent = `Current run rate: ${r.currentRate.toFixed(2)}`;
});
