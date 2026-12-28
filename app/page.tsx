"use client";
import Tools from "./Tools";
import { Labels } from "./Marker";
import { Chapters, Daily, Passage } from "./Chapters";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, Component, ReactNode } from "react";
import {
  Search,
  ChevronDown,
  Maximize,
  Settings2,
  Scan,
  Compass,
  X,
  Shuffle,
  Bookmark,
  History,
  Pause,
  Play,
  RotateCcw,
  Calculator,
  BookOpen,
  Orbit,
  CircleHelp,
  Camera,
  Volume2,
} from "lucide-react";
import { Lang, titles, slug, World } from "./types";
import { library } from "./library";
import { Article } from "./Article";
import { audioState, fx } from "./sound";
import { motion } from "framer-motion";
const Stage = dynamic(() => import("./Stage"), { ssr: false });
const routes = titles.map(([x]) => slug(x));
const items = library.flatMap((list, s) =>
  list.map((entry, i) => ({
    s,
    i,
    entry,
    key: routes[s] + "/" + slug(entry.title[0]),
  })),
);
function read(key: string) {
  try {
    return JSON.parse(
      localStorage.getItem("beyond-" + key) || "[]",
    ) as string[];
  } catch {
    return [];
  }
}
function write(key: string, value: string[]) {
  try {
    localStorage.setItem("beyond-" + key, JSON.stringify(value));
  } catch {}
}
class Boundary extends Component<
  { children: ReactNode; l: Lang },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="error" role="alert">
        <p>
          {this.props.l
            ? "3D prikaz nije dostupan. Proverite WebGL i vezu sa serverom."
            : "3D view unavailable. Check WebGL and the server connection."}
        </p>
        <button className="primary" onClick={() => location.reload()}>
          {this.props.l ? "Pokušaj ponovo" : "Try again"}
        </button>
      </div>
    );
  }
}
export default function Page() {
  const [l, lang] = useState<Lang>(0),
    [progress, setProgress] = useState(0),
    [loaded, ready] = useState(false),
    [leaving, leave] = useState(false),
    [[s, i], route] = useState([0, -1]),
    [sound, mute] = useState(false),
    [vol, volume] = useState(0.58),
    [cinema, hide] = useState(false),
    [panel, show] = useState(""),
    [quality, setQ] = useState(0),
    [fps, report] = useState(0);
  const [labels, names] = useState(true),
    [real, scale] = useState(false),
    [speed, run] = useState(1),
    [orbits, lines] = useState(true),
    [trip, travel] = useState(false),
    [depth, approach] = useState(0),
    [focus, select] = useState(0),
    [reset, recenter] = useState(0);
  const lastSpeed = useRef(1);
  const [favs, star] = useState<string[]>([]),
    [past, log] = useState<string[]>([]),
    [q, query] = useState(""),
    [tool, setTool] = useState(0);
  const timer = useRef(0);
  const tr = (a: string, b: string) => (l ? b : a);
  const key = items.find((x) => x.s === s && x.i === i)?.key;
  const saved = !!key && favs.includes(key);
  function save() {
    if (key) {
      const a = saved ? favs.filter((x) => x !== key) : [key, ...favs];
      star(a);
      write("saved", a);
    }
  }
  function go(n: number, j = -1) {
    if (n === 3 && j >= 0) select(j);
    show("");
    query("");
    travel(false);
    hide(false);
    clearTimeout(timer.current);
    if (s !== n) {
      if (n !== 3 || j < 0) select(0);
      approach(0);
    }
    if (n === 2 && s === 2 && j < 0) recenter((x) => x + 1);
    const change = () => {
      route([n, j]);
      leave(false);
      const hash =
        "#" + (items.find((x) => x.s === n && x.i === j)?.key || routes[n]);
      if (location.hash !== hash) history.pushState(null, "", hash);
    };
    if (s === 0 && n) {
      leave(true);
      timer.current = window.setTimeout(change, 1360);
    } else change();
  }
  function random() {
    const item = items[Math.floor(Math.random() * items.length)];
    go(item.s, item.i);
  }
  function modal(name: string) {
    show(panel === name ? "" : name);
    query("");
  }
  function tools(n: number) {
    setTool(n);
    show("tools");
  }
  useEffect(() => {
    const readRoute = () => {
      clearTimeout(timer.current);
      const hash = location.hash.slice(1),
        it = items.find((x) => x.key === hash);
      route(it ? [it.s, it.i] : [Math.max(0, routes.indexOf(hash)), -1]);
      show("");
      travel(false);
      leave(false);
      select(0);
      hide(false);
    };
    readRoute();
    star(read("saved"));
    log(read("past"));
    lang(read("language")[0] === "sr" ? 1 : 0);
    window.addEventListener("popstate", readRoute);
    return () => window.removeEventListener("popstate", readRoute);
  }, []);
  useEffect(() => {
    document.documentElement.lang = l ? "sr-Latn" : "en";
    document.title = "BEYOND · " + (library[s][i]?.title[l] || titles[s][l]);
    if (key) {
      const a = [key, ...read("past").filter((k) => k !== key)].slice(0, 100);
      log(a);
      write("past", a);
    }
  }, [l, key, s]);
  useEffect(() => audioState(sound, vol, s), [s, sound, vol]);
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (panel) show("");
        else if (cinema) hide(false);
        else if (trip) travel(false);
        else if (i >= 0) go(s);
        else if (s) go(s === 1 ? 0 : 1);
      }
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if (!cinema && !trip && e.key === "/") {
        e.preventDefault();
        modal("find");
      }
      if (!panel && e.key === "c") hide(!cinema);
    };
    const scroll = (e: WheelEvent) => {
      if (!s && loaded && !panel && !leaving && !cinema && e.deltaY > 12) go(1);
    };
    window.addEventListener("keydown", keys);
    window.addEventListener("wheel", scroll);
    return () => {
      window.removeEventListener("keydown", keys);
      window.removeEventListener("wheel", scroll);
    };
  });
  const p: World = {
    s,
    i,
    l,
    go,
    labels,
    real,
    speed,
    orbits,
    quality: quality || 3,
    trip,
    depth,
    cinema,
    focus,
    reset,
  };
  const norm = (x: string) =>
    x
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "dj")
      .replace(/[^a-z0-9]/g, "");
  const lookup =
    panel === "find"
      ? items.filter((x) => norm(x.entry.title.join(" ")).includes(norm(q)))
      : (panel === "saved" ? favs : past)
          .map((k) => items.find((x) => x.key === k)!)
          .filter(Boolean);
  const full = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (document.fullscreenEnabled)
      document.documentElement.requestFullscreen().catch(() => hide(true));
    else hide(true);
  };
  return (
    <main
      className={
        (loaded ? "live " : "") +
        (s ? "inner " : "") +
        (key && !cinema ? "detail " : "") +
        "s" +
        s
      }
      onClickCapture={(e) => {
        if (sound && (e.target as Element).closest("button")) fx();
      }}
    >
      {s === 7 && (
        <div
          className="negative"
          key={i >= 0 ? i : focus}
          style={{
            backgroundImage:
              "url(" + library[7][i >= 0 ? i : focus].photo + ")",
          }}
        />
      )}
      <div className="stage">
        <Boundary l={l}>
          <Stage
            {...p}
            auto={!quality}
            report={report}
            leaving={leaving}
            ready={() => ready(true)}
            progress={setProgress}
          />
        </Boundary>
        <Labels {...p} />
      </div>
      {!cinema && !trip && (
        <>
          <header>
            <button className="brand" onClick={() => go(0)}>
              <svg
                viewBox="0 0 48 44"
                width="46"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="24" cy="22" r="16.4" strokeWidth="2.3" />
                <path
                  d="M14 14C-16 40 4 44 33 24S44 8 35 9C58 1 34 21 14 29S9 18 14 14"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              BEYOND
            </button>
            <nav>
              {[0, 1, 2, 3, 4].map((j) => (
                <button
                  key={j}
                  onClick={() => (j === 4 ? modal("menu") : go(j))}
                  className={(j === 4 ? s >= 4 : s === j) ? "active" : ""}
                >
                  {j === 4 ? tr("More", "Više") : titles[j][l]}
                  {j === 4 && <ChevronDown size={14} />}
                </button>
              ))}
            </nav>
            <div className="controls">
              <button
                aria-label={tr("Search", "Pretraga")}
                onClick={() => modal("find")}
              >
                <Search />
              </button>
              <button onClick={() => modal("lang")}>
                {l ? "SR" : "EN"} <ChevronDown size={14} />
              </button>
              <i />
              <button
                onClick={() => modal("menu")}
                aria-label={tr("Menu", "Meni")}
                className="hamb"
              >
                <span />
                <span />
              </button>
            </div>
          </header>
          {!s && (
            <div className={"intro " + (leaving ? "out" : "")}>
              <h1>BEYOND</h1>
              <p>
                {tr(
                  "How much do we really know about our universe?",
                  "Koliko zaista znamo o našem svemiru?",
                )}
              </p>
              <button className="primary" onClick={() => go(1)}>
                <Compass size={19} />
                {tr("Begin exploration", "Započni istraživanje")}
              </button>
            </div>
          )}
          {s > 0 && (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="worldUI"
            >
              {!key && (
                <div className="heading">
                  {s !== 1 && (
                    <button className="label" onClick={() => go(1)}>
                      <Orbit size={16} />
                      {titles[1][l]}
                    </button>
                  )}
                  <h2>
                    {s === 7
                      ? tr("Classified Archives", "Poverljive arhive")
                      : titles[s][l]}
                  </h2>
                </div>
              )}
              {s === 1 && (
                <div className="directory">
                  {titles.slice(2).map((t, j) => (
                    <button key={j} onClick={() => go(j + 2)}>
                      {t[l]}
                    </button>
                  ))}
                  <button className="random" onClick={random}>
                    <Shuffle size={18} />
                    {tr("Random destination", "Nasumično odredište")}
                  </button>
                </div>
              )}
              {s === 2 && !key && (
                <div className="dock glass">
                  <select
                    aria-label={tr("Choose body", "Izbor tela")}
                    value=""
                    onChange={(e) => go(2, +e.target.value)}
                  >
                    <option value="" disabled>
                      {tr("Focus on…", "Približi…")}
                    </option>
                    {library[2].map((a, j) => (
                      <option key={j} value={j}>
                        {a.title[l]}
                      </option>
                    ))}
                  </select>
                  <button
                    title={tr("Pause / Play", "Pauza / Pokreni")}
                    onClick={() => {
                      if (speed) lastSpeed.current = speed;
                      run(speed ? 0 : lastSpeed.current);
                    }}
                  >
                    {speed ? <Pause /> : <Play />}
                  </button>
                  <select
                    aria-label={tr("Speed", "Brzina")}
                    value={speed}
                    onChange={(e) => run(+e.target.value)}
                  >
                    {[0, 0.01, 0.1, 1, 5, 30, 365].map((x) => (
                      <option key={x} value={x}>
                        {x} {tr("d/s", "dan/s")}
                      </option>
                    ))}
                  </select>
                  <button aria-pressed={labels} onClick={() => names(!labels)}>
                    {tr("Names", "Nazivi")}
                  </button>
                  <button aria-pressed={orbits} onClick={() => lines(!orbits)}>
                    {tr("Orbits", "Orbite")}
                  </button>
                  <button aria-pressed={real} onClick={() => scale(!real)}>
                    {tr("True scale", "Prava razmera")}
                  </button>
                  <button onClick={() => tools(1)}>
                    {tr("Compare", "Uporedi")}
                  </button>
                  <button
                    title={tr("Reset camera", "Vrati kameru")}
                    onClick={() => go(2)}
                  >
                    <RotateCcw />
                  </button>
                </div>
              )}
              <Chapters {...p} {...{ select, tools, show, travel, approach }} />
            </motion.div>
          )}
          {key && <Article {...p} key={key + l} saved={saved} save={save} />}
          <footer>
            <button
              className={"sound " + (sound ? "playing" : "")}
              onClick={() => {
                audioState(!sound, vol, s);
                mute(!sound);
              }}
            >
              <span className="wave">
                {[5, 12, 19, 9, 23, 15, 7, 13, 5].map((h, i) => (
                  <b key={i} style={{ height: h }} />
                ))}
              </span>
              {sound
                ? tr("Sound on", "Zvuk uključen")
                : tr("Sound off", "Zvuk isključen")}
            </button>
            {!s && (
              <button className="scroll" onClick={() => go(1)}>
                <span />
                {tr("Scroll to explore", "Istraži skrolovanjem")}
              </button>
            )}
            <div className="controls">
              <button
                title={tr("Settings", "Podešavanja")}
                onClick={() => modal("settings")}
              >
                <Settings2 />
              </button>
              <button
                title={tr("Cinematic mode", "Filmski režim")}
                onClick={() => hide(true)}
              >
                <Scan />
              </button>
              <button title={tr("Fullscreen", "Ceo ekran")} onClick={full}>
                <Maximize />
              </button>
            </div>
          </footer>
          {panel && (
            <div className="shade" onClick={() => show("")}>
              <motion.aside
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className={"glass " + panel}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="close"
                  onClick={() => show("")}
                  aria-label={tr("Close", "Zatvori")}
                >
                  <X />
                </button>
                {panel === "tools" && <Tools l={l} go={go} start={tool} />}
                {panel === "daily" && <Daily l={l} />}
                {panel === "found" && (
                  <>
                    <h3>1958 · NASA</h3>
                    <p>
                      {tr(
                        "Congress established NASA in July. On October 1, it began operations, absorbing the research centers and staff of the National Advisory Committee for Aeronautics.",
                        "Kongres je u julu osnovao agenciju NASA. Prvog oktobra je počela da radi i preuzela istraživačke centre i zaposlene Nacionalnog savetodavnog odbora za aeronautiku.",
                      )}
                    </p>
                    <a
                      className="link"
                      href="https://www.nasa.gov/history/65-years-ago-nasa-begins-operations/"
                      target="_blank"
                    >
                      NASA History
                    </a>
                  </>
                )}
                {panel === "artemis" && (
                  <>
                    <h3>2026 · Artemis II</h3>
                    <p>
                      {tr(
                        "Four astronauts flew around the Moon in Orion and returned to Earth. The flight tested life support and navigation with a crew on board.",
                        "Četiri astronauta su u Orionu obletela Mesec i vratila se na Zemlju. Tokom leta sa posadom provereni su sistemi za održavanje života i navigaciju.",
                      )}
                    </p>
                    <a
                      className="link"
                      href="https://www.nasa.gov/mission/artemis-ii/"
                      target="_blank"
                    >
                      NASA · Artemis II
                    </a>
                  </>
                )}
                {panel === "topics" && (
                  <>
                    <h3>{titles[s][l]}</h3>
                    {library[s].map((a, j) => (
                      <button className="link" key={j} onClick={() => go(s, j)}>
                        {a.title[l]}
                      </button>
                    ))}
                  </>
                )}
                {panel === "lang" &&
                  ["English", "Srpski"].map((x, j) => (
                    <button
                      key={x}
                      className="link"
                      onClick={() => {
                        lang(j as Lang);
                        write("language", [j ? "sr" : "en"]);
                        show("");
                      }}
                    >
                      {x}
                    </button>
                  ))}
                {panel === "menu" && (
                  <>
                    <h3>{tr("Navigation", "Navigacija")}</h3>
                    {titles.map((t, n) => (
                      <button key={n} onClick={() => go(n)} className="link">
                        {t[l]}
                      </button>
                    ))}
                    <div className="stack">
                      <button onClick={() => modal("saved")}>
                        <Bookmark />
                        {tr("Favorites", "Omiljeno")}
                      </button>
                      <button onClick={() => modal("history")}>
                        <History />
                        {tr("History", "Istorija")}
                      </button>
                      <button onClick={() => tools(0)}>
                        <Calculator />
                        {tr("Calculators & quiz", "Kalkulatori i kviz")}
                      </button>
                      <button onClick={random}>
                        <Shuffle />
                        {tr("Random destination", "Nasumično odredište")}
                      </button>
                      <button onClick={() => tools(5)}>
                        <BookOpen />
                        {tr("Random fact", "Zanimljivost")}
                      </button>
                      <button onClick={() => modal("settings")}>
                        <Settings2 />
                        {tr("Settings & credits", "Podešavanja i autori")}
                      </button>
                    </div>
                  </>
                )}
                {["saved", "history", "find"].includes(panel) && (
                  <>
                    <h3>
                      {panel === "saved"
                        ? tr("Favorites", "Omiljeno")
                        : panel === "history"
                          ? tr("History", "Istorija")
                          : tr("Search", "Pretraga")}
                    </h3>
                    {panel === "find" && (
                      <input
                        type="search"
                        autoFocus
                        placeholder={tr(
                          "Search the universe",
                          "Pretraži svemir",
                        )}
                        value={q}
                        onChange={(e) => query(e.target.value)}
                      />
                    )}
                    {lookup.length === 0 ? (
                      <p>{tr("No topics found.", "Nema tema.")}</p>
                    ) : (
                      lookup.map((x) => (
                        <button
                          key={x.key}
                          className="link"
                          onClick={() => go(x.s, x.i)}
                        >
                          {x.entry.title[l]}
                          <small>{titles[x.s][l]}</small>
                        </button>
                      ))
                    )}
                  </>
                )}
                {panel === "settings" && (
                  <>
                    <h3>
                      {tr("Graphics", "Grafika")} · {fps} FPS
                    </h3>
                    <div className="row wrap">
                      {(l
                        ? ["Auto", "Nisko", "Srednje", "Visoko", "Ultra"]
                        : ["Auto", "Low", "Medium", "High", "Ultra"]
                      ).map((x, n) => (
                        <button
                          aria-pressed={quality === n}
                          key={n}
                          onClick={() => setQ(n)}
                        >
                          {x}
                        </button>
                      ))}
                    </div>
                    <h3>{tr("Volume", "Jačina zvuka")}</h3>
                    <div className="row">
                      <button onClick={() => mute(!sound)}>
                        <Volume2 />
                        {sound ? "ON" : "OFF"}
                      </button>
                      <input
                        type="range"
                        aria-label={tr("Volume", "Jačina")}
                        min={0}
                        max={1}
                        step={0.01}
                        value={vol}
                        onChange={(e) => {
                          volume(+e.target.value);
                          mute(+e.target.value > 0);
                        }}
                      />
                    </div>
                    <h3>{tr("Controls", "Kontrole")}</h3>
                    <p>
                      {tr(
                        "Drag to orbit, pinch or scroll to zoom in 3D views. C toggles cinema. Press / to search and Esc to return.",
                        "Prevucite za rotaciju, koristite dva prsta ili točkić za zumiranje 3D objekata. C skriva komande, / otvara pretragu, Esc vraća nazad.",
                      )}
                    </p>
                    <h3>{tr("Credits", "Autori")}</h3>
                    <a
                      className="link"
                      href="/models/credits.txt"
                      target="_blank"
                    >
                      NASA · 3D
                    </a>
                    <a
                      className="link"
                      href="https://www.solarsystemscope.com/textures/"
                      target="_blank"
                    >
                      Solar System Scope · CC BY 4.0
                    </a>
                    <a
                      className="link"
                      href="https://creativecommons.org/licenses/by/4.0/"
                      target="_blank"
                    >
                      Creative Commons · BY 4.0
                    </a>
                    <a
                      className="link"
                      href="https://science.nasa.gov/resource/pluto-global-color-map/"
                      target="_blank"
                    >
                      Pluto · NASA/JHUAPL/SwRI
                    </a>
                    <small>
                      {tr(
                        "Maps resized and compressed. Circular orbits use average distances and periods. Positions, axial rotations and the asteroid belt are illustrative. Sky art and sound generated for BEYOND. Independent educational project.",
                        "Mape su smanjene i komprimovane. Kružne orbite koriste srednja rastojanja i periode. Položaji, rotacije oko ose i asteroidni pojas su ilustrativni. Nebo i zvuk generisani su za BEYOND. Nezavisni edukativni projekat.",
                      )}
                    </small>
                  </>
                )}
              </motion.aside>
            </div>
          )}
        </>
      )}
      {trip && (
        <Passage s={s} l={l} end={() => (s === 9 ? go(0) : travel(false))} />
      )}
      {cinema && (
        <button
          title="Exit cinema"
          className="exit"
          onClick={() => hide(false)}
        >
          <Scan />
        </button>
      )}
      {!loaded && (
        <div className="loading">
          BEYOND <small>{Math.round(progress)}%</small>
        </div>
      )}
    </main>
  );
}
