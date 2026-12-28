import { useState } from "react";
import { World, Pair } from "./types";
import { bodies, diam, facts, year } from "./planets";
import { RotateCcw, Shuffle } from "lucide-react";
const tabs: Pair[] = [
  ["Distance", "Rastojanje"],
  ["Size comparison", "Poređenje veličina"],
  ["Your age", "Tvoje godine"],
  ["Drake equation", "Drejkova jednačina"],
  ["Universe quiz", "Kviz o svemiru"],
  ["Random fact", "Zanimljivost"],
];
const drake: Pair[] = [
  ["R* · Stars born per year", "R* · Nove zvezde godišnje"],
  ["fₚ · Fraction with planets", "fₚ · Udeo sa planetama"],
  ["nₑ · Suitable worlds per system", "nₑ · Pogodni svetovi po sistemu"],
  ["fₗ · Fraction developing life", "fₗ · Udeo na kojem nastaje život"],
  ["fᵢ · Fraction developing intelligence", "fᵢ · Udeo sa inteligencijom"],
  [
    "f꜀ · Fraction emitting detectable signals",
    "f꜀ · Udeo sa uočljivim signalima",
  ],
  ["L · Detectable lifetime in years", "L · Trajanje signala u godinama"],
];
const quiz: [string, string, number[], number][] = [
  [
    "Which planet is hottest on average?",
    "Koja planeta je u proseku najtoplija?",
    [1, 2, 5],
    2,
  ],
  [
    "Where is the Great Red Spot?",
    "Gde se nalazi Velika crvena pega?",
    [6, 7, 8],
    6,
  ],
  [
    "Which world has a moon named Charon?",
    "Čiji je satelit Haron?",
    [5, 9, 10],
    10,
  ],
  [
    "Which planet rotates almost on its side?",
    "Koja se planeta okreće gotovo na boku?",
    [3, 8, 1],
    8,
  ],
  ["Where is the Jezero delta?", "Gde je delta kratera Jezero?", [2, 4, 5], 5],
  [
    "Which planet does Enceladus orbit?",
    "Oko koje planete kruži Enkelad?",
    [6, 7, 9],
    7,
  ],
  [
    "Which body produces energy from hydrogen fusion?",
    "Koje telo dobija energiju fuzijom vodonika?",
    [0, 6, 3],
    0,
  ],
  [
    "Which planet has the shortest year?",
    "Koja planeta ima najkraću godinu?",
    [1, 2, 3],
    1,
  ],
];
const initial = [2, 0.8, 0.2, 0.5, 0.01, 0.2, 10000];
export default function Tools({
  l,
  go,
  start,
}: Pick<World, "l" | "go"> & { start: number }) {
  const [tab, change] = useState(start),
    [unit, u] = useState(2),
    [distance, setD] = useState(4.2465),
    [age, setAge] = useState(25),
    [one, setOne] = useState(3),
    [two, setTwo] = useState(6),
    [vals, set] = useState(initial),
    [step, next] = useState(0),
    [ans, pick] = useState(-1),
    [score, points] = useState(0),
    [fact, roll] = useState(() => Math.floor(Math.random() * facts.length));
  const t = (en: string, sr: string) => (l ? sr : en);
  const fmt = (num: number) =>
    num.toLocaleString(l ? "sr-Latn" : "en", { maximumSignificantDigits: 6 });
  const units = ["km", "AU", t("light years", "svetlosne godine"), "pc"],
    ratio = [1, 149597870.7, 9460730472580.8, 30856775814913.67];
  const km = distance * ratio[unit];
  function choose(i: number, f: (n: number) => void) {
    return (
      <select
        aria-label={bodies[i][l]}
        value={i}
        onChange={(e) => f(+e.target.value)}
      >
        {bodies.slice(0, 11).map(([en, sr], j) => (
          <option key={j} value={j}>
            {l ? sr : en}
          </option>
        ))}
      </select>
    );
  }
  const amount = vals.reduce((a, b) => a * b, 1);
  return (
    <>
      <h3>{t("Explorer tools", "Alati za istraživanje")}</h3>
      <select
        className="w-full mb-6"
        value={tab}
        aria-label={t("Tool", "Alat")}
        onChange={(e) => change(+e.target.value)}
      >
        {tabs.map((x, j) => (
          <option key={j} value={j}>
            {x[l]}
          </option>
        ))}
      </select>
      {tab === 0 && (
        <>
          <label>{t("Distance", "Rastojanje")}</label>
          <div className="row mb-6 mt-2">
            <input
              type="number"
              aria-label={tabs[0][l]}
              min={0}
              step="any"
              value={distance}
              onChange={(e) => setD(Math.max(0, +e.target.value))}
            />
            <select
              value={unit}
              aria-label={t("Unit", "Jedinica")}
              onChange={(e) => u(+e.target.value)}
            >
              {units.map((x, i) => (
                <option key={x} value={i}>
                  {x}
                </option>
              ))}
            </select>
          </div>
          {units.map((x, j) => (
            <div className="link" key={j}>
              {x}
              <span>{fmt(km / ratio[j])}</span>
            </div>
          ))}
          <h3>{t("Light travel time", "Vreme putovanja svetlosti")}</h3>
          <p>{fmt(km / 299792.458)} s</p>
          <small>
            {t(
              "Travel in vacuum at 299,792.458 km/s.",
              "Kretanje u vakuumu brzinom 299.792,458 km/s.",
            )}
          </small>
        </>
      )}
      {tab === 1 && (
        <>
          <div className="row">
            {choose(one, setOne)}
            {choose(two, setTwo)}
          </div>
          <div className="comparison">
            {[one, two].map((n, j) => (
              <div key={j}>
                <div
                  className="ball"
                  style={{
                    width:
                      (diam[n] / Math.max(diam[one], diam[two])) * 100 + "%",
                    backgroundImage:
                      "url(/img/" +
                      (n === 3
                        ? "day-s.jpg"
                        : bodies[n][0].toLowerCase() + ".webp") +
                      ")",
                  }}
                />
                <br />
                {bodies[n][l]}
                <small className="block">{fmt(diam[n])} km</small>
              </div>
            ))}
          </div>
          <p>
            {t("Diameter ratio", "Odnos prečnika")} ·{" "}
            {fmt(diam[one] / diam[two])} ∶ 1
          </p>
        </>
      )}
      {tab === 2 && (
        <>
          <label>
            {t("Age in Earth years", "Starost u zemaljskim godinama")}
            <input
              type="number"
              min={0}
              className="w-full my-3"
              value={age}
              onChange={(e) => setAge(Math.max(0, +e.target.value))}
            />
          </label>
          <small>
            {t(
              "Number of orbits around the Sun, including fractions.",
              "Broj obilazaka oko Sunca, uključujući deo orbite.",
            )}
          </small>
          {year.map(
            (y, j) =>
              j > 0 &&
              j !== 4 && (
                <button key={j} className="link" onClick={() => go(2, j)}>
                  {bodies[j][l]}
                  <span>{fmt((age * 365.256) / y)}</span>
                </button>
              ),
          )}
        </>
      )}
      {tab === 3 && (
        <>
          <p>R* × fₚ × nₑ × fₗ × fᵢ × f꜀ × L</p>
          <output>N ≈ {fmt(amount)}</output>
          <small>
            {t(
              "Illustrative assumptions for detectable Milky Way civilizations. This is an expected value, with no measured probability of life.",
              "Ilustrativne pretpostavke o uočljivim civilizacijama Mlečnog puta. Rezultat je očekivana vrednost. Verovatnoća nastanka života nije poznata.",
            )}
          </small>
          {drake.map((x, j) => (
            <label className="factor" key={j}>
              {x[l]}
              <input
                type="number"
                step="any"
                min={0}
                max={[100, 1, 100, 1, 1, 1, 1e10][j]}
                value={vals[j]}
                onChange={(e) =>
                  set(
                    vals.map((z, k) =>
                      j === k
                        ? Math.max(0, Math.min(+e.target.max, +e.target.value))
                        : z,
                    ),
                  )
                }
              />
            </label>
          ))}
          <button onClick={() => set(initial)} className="link">
            <RotateCcw size={18} />
            {t("Reset assumptions", "Vrati pretpostavke")}
          </button>
          <button className="link" onClick={() => go(8, 9)}>
            {t("About the equation", "O jednačini")}
          </button>
        </>
      )}
      {tab === 4 &&
        (step === quiz.length ? (
          <>
            <output>
              {score} / {step}
            </output>
            <button
              className="primary"
              onClick={() => {
                next(0);
                pick(-1);
                points(0);
              }}
            >
              {t("Play again", "Ponovi kviz")}
            </button>
          </>
        ) : (
          <>
            <small>
              {step + 1} / {quiz.length}
            </small>
            <h3>{quiz[step][l]}</h3>
            {quiz[step][2].map((j) => (
              <button
                className={
                  "link " +
                  (ans < 0
                    ? ""
                    : j === quiz[step][3]
                      ? "c0"
                      : ans === j
                        ? "c4"
                        : "")
                }
                key={j}
                onClick={() => {
                  if (ans < 0) {
                    pick(j);
                    if (j === quiz[step][3]) points(score + 1);
                  }
                }}
              >
                {bodies[j][l]}
              </button>
            ))}
            {ans >= 0 && (
              <>
                <h3>
                  {ans === quiz[step][3]
                    ? t("Correct", "Tačno")
                    : t("Answer", "Odgovor") + " · " + bodies[quiz[step][3]][l]}
                </h3>
                <p>{facts[quiz[step][3]][l]}</p>
                <button
                  className="link"
                  onClick={() => {
                    next(step + 1);
                    pick(-1);
                  }}
                >
                  {t("Continue", "Nastavi")}
                </button>
              </>
            )}
          </>
        ))}
      {tab === 5 && (
        <>
          <h3>{bodies[fact][l]}</h3>
          <p>{facts[fact][l]}</p>
          <button className="link" onClick={() => go(2, fact)}>
            {t("View in 3D", "Prikaži u 3D")}
          </button>
          <button
            className="link"
            onClick={() =>
              roll(
                (fact + 1 + Math.floor(Math.random() * (facts.length - 1))) %
                  facts.length,
              )
            }
          >
            <Shuffle />
            {t("Another fact", "Još jedna zanimljivost")}
          </button>
        </>
      )}
    </>
  );
}
