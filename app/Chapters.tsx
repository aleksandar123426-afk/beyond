import { useState, useEffect } from "react";
import {
  Camera,
  ChevronRight,
  ChevronLeft,
  Orbit,
  Shuffle,
  BookOpen,
  X,
  Play,
} from "lucide-react";
import { World, titles } from "./types";
import { library } from "./library";
import { years } from "./missions";
import { fx } from "./sound";
export function Daily({ l }: { l: number }) {
  const [a, set] = useState<{
    link: string;
    name: string;
    src: string;
    credit: string;
  }>();
  const [failed, error] = useState(false);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const r = await fetch(
          "https://science.nasa.gov/wp-json/wp/v2/image-article?categories=22766&per_page=1&_embed=1",
          { signal: AbortSignal.timeout(9000) },
        );
        const [entry] = await r.json(),
          media = entry._embedded?.["wp:featuredmedia"]?.[0];
        const parse = (text: string) => {
          const template = document.createElement("template");
          template.innerHTML = text;
          return (
            template.content.textContent?.replace(/\s+/g, " ").trim() || ""
          );
        };
        const text = parse(entry.content.rendered),
          credit =
            text
              .match(
                /(?:Image Credit|Image & Copyright|Credit & Copyright|Image and Copyright|Credit:).{0,140}/i,
              )?.[0]
              ?.split(/Tomorrow|Discuss|About|Authors/)[0] || "";
        if (active && entry.link.startsWith("https://science.nasa.gov/"))
          set({
            link: entry.link,
            name: parse(entry.title.rendered),
            src: media?.source_url || "",
            credit,
          });
      } catch {
        if (active) error(true);
      }
    }
    load();
    const id = setInterval(load, 3600000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);
  return (
    <>
      <h3>{l ? "Astronomska slika dana" : "Astronomy Picture of the Day"}</h3>
      {a ? (
        <>
          <a href={a.link} target="_blank" rel="noreferrer">
            {a.src && !failed && (
              <img
                src={a.src}
                alt={a.name}
                className="w-full mb-4"
                onError={() => error(true)}
              />
            )}
            {a.name}
          </a>
          <p className="my-4">{a.credit}</p>
        </>
      ) : (
        !failed && <p>{l ? "Učitavanje…" : "Loading…"}</p>
      )}
      <a
        href="https://science.nasa.gov/apod/"
        target="_blank"
        rel="noreferrer"
        className="link"
      >
        NASA Science · APOD
      </a>
    </>
  );
}
type Props = World & {
  show: (x: string) => void;
  select: (n: number) => void;
  tools: (n: number) => void;
  travel: (b: boolean) => void;
  approach: (n: number) => void;
};
export function Chapters(p: Props) {
  const { s, i, focus, go, select, l, tools, show, travel, depth, approach } =
    p;
  const t = (a: string, b: string) => (l ? b : a);
  const entries = library[s];
  if (i >= 0 || s < 3) return null;
  if (s === 3)
    return (
      <>
        <div className="nasaCopy">
          <span className="label">NASA · {years[focus]}</span>
          <h2>{entries[focus].title[l]}</h2>
          <div className="row">
            <button
              title={t("Previous model", "Prethodni model")}
              onClick={() => select((focus + 10) % 11)}
            >
              <ChevronLeft />
            </button>
            <button onClick={() => go(3, focus)}>
              {t("Mission details", "O misiji")}
            </button>
            <button
              title={t("Next model", "Sledeći model")}
              onClick={() => select((focus + 1) % 11)}
            >
              <ChevronRight />
            </button>
          </div>
          <button onClick={() => show("daily")}>
            <Camera size={18} />
            {t("Astronomy Picture of the Day", "Astronomska slika dana")}
          </button>
        </div>
        <div className="timeline glass">
          {[-1, 0, 1, 7, 6, 2, 5, 3, 8, 4, 9, 10, -2].map((n) => (
            <button
              key={n}
              aria-pressed={focus === n}
              onClick={() =>
                n < 0 ? show(n === -1 ? "found" : "artemis") : select(n)
              }
            >
              <span>{n === -1 ? "1958" : n === -2 ? "2026" : years[n]}</span>
              {n === -1
                ? "NASA"
                : n === -2
                  ? "Artemis II"
                  : [
                      "Saturn V",
                      "Apollo 11",
                      "Shuttle",
                      "ISS",
                      "Webb",
                      "Hubble",
                      "Voyager 1",
                      "Voyager 2",
                      "Mars",
                      "SLS",
                      "Orion",
                    ][n]}
            </button>
          ))}
        </div>
      </>
    );
  if (s === 4) {
    const r = 1.006 + 6 * (1 - depth) ** 2;
    return (
      <>
        <div className="blackInfo">
          <button onClick={() => show("topics")}>
            <BookOpen size={18} />
            {t("Field notes", "Beleške")}
          </button>
        </div>
        <div className="approach">
          <div className="row">
            <span>{t("Approach", "Približavanje")}</span>
            <input
              aria-label={t("Approach", "Približavanje")}
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={depth}
              onChange={(e) => approach(+e.target.value)}
            />
            <span>{r.toFixed(3)} Rₛ</span>
          </div>
          <small>
            {t(
              "For 60 s far away, a hovering clock reads",
              "Za 60 s u daljini, sat koji miruje ovde meri",
            )}{" "}
            {(60 * Math.sqrt(1 - 1 / r)).toFixed(1)} s ·{" "}
            {t("Schwarzschild model", "Švarcšildov model")}
          </small>
          <button
            className="primary"
            onClick={() => {
              fx(52, 6);
              travel(true);
            }}
          >
            {t("Enter the black hole", "Uđi u crnu rupu")}
          </button>
        </div>
      </>
    );
  }
  if (s === 7)
    return (
      <div className="files list">
        <p>
          {t(
            "Explore the claims. Examine the evidence. Decide what holds up.",
            "Istraži tvrdnje. Ispitaj dokaze. Zaključi šta je održivo.",
          )}
        </p>
        <small>
          {t(
            "Editorial collection of public records",
            "Urednički izbor javno dostupnih izvora",
          )}
        </small>
        {entries.map((a, j) => (
          <button
            className="link"
            onPointerEnter={() => select(j)}
            onFocus={() => select(j)}
            onClick={() => go(s, j)}
            key={j}
          >
            <span className={"status c" + a.status} />
            {a.title[l]}
          </button>
        ))}
      </div>
    );
  return (
    <>
      {s === 8 && (
        <div className="mapnote">
          {t(
            "Schematic map · surfaces are artistic interpretations",
            "Šematska mapa · umetnički prikazi površina",
          )}
        </div>
      )}
      {(s === 6 || s === 9) && (
        <div className="list subject">
          {entries.map((a, j) => (
            <button
              key={j}
              className="link"
              onPointerEnter={() => select(j)}
              onFocus={() => select(j)}
              onClick={() => go(s, j)}
            >
              {a.title[l]}
            </button>
          ))}
        </div>
      )}
      <div className="dock glass">
        {(s === 5 || s === 8) && (
          <button onClick={() => show("topics")}>
            <BookOpen />
            {t("All topics", "Sve teme")}
          </button>
        )}
        {s === 5 && (
          <button onClick={() => go(s, 13)}>
            {t("Rotate tesseract", "Rotiraj teserakt")}
          </button>
        )}
        {s === 8 && (
          <button onClick={() => tools(3)}>
            {t("Drake equation", "Drejkova jednačina")}
          </button>
        )}
        {s === 9 && (
          <button onClick={() => travel(true)}>
            <Play />
            {t("Final journey", "Završno putovanje")}
          </button>
        )}
        {s === 6 && (
          <button
            onClick={() => go(s, Math.floor(Math.random() * entries.length))}
          >
            <Shuffle />
            {t("Random mystery", "Nasumična misterija")}
          </button>
        )}
      </div>
    </>
  );
}
export function Passage({
  s,
  l,
  end,
}: {
  s: number;
  l: number;
  end: () => void;
}) {
  const [time, tick] = useState(0);
  useEffect(() => {
    let id = 0;
    const update = () => {
      tick(Number(document.documentElement.dataset.tripTime || 0));
      id = requestAnimationFrame(update);
    };
    update();
    return () => {
      cancelAnimationFrame(id);
      delete document.documentElement.dataset.tripTime;
    };
  }, []);
  const last = s === 9 && time >= 20;
  return (
    <div className={"sequence " + (last ? "final" : "")}>
      <button className="close" onClick={end} title={l ? "Izlaz" : "Exit"}>
        <X />
      </button>
      {s === 4 ? (
        <div className="caption" key={time < 3 ? 1 : 2}>
          {time < 3
            ? l
              ? "Prilaz horizontu · ilustrativna simulacija"
              : "Approaching the horizon · visual approximation"
            : l
              ? "Naučna spekulacija · zamišljeni prolazak iza horizonta"
              : "Scientific speculation · imagined passage beyond the horizon"}
        </div>
      ) : last ? (
        <h2>
          {l
            ? "TEK SMO POČELI DA RAZUMEMO."
            : "WE HAVE ONLY JUST BEGUN TO UNDERSTAND."}
        </h2>
      ) : (
        <div className="caption">
          {
            (l
              ? [
                  "Zemlja",
                  "Sunčev sistem",
                  "Mlečni put",
                  "Lokalna grupa",
                  "Vidljivi svemir",
                ]
              : [
                  "Earth",
                  "Solar System",
                  "Milky Way",
                  "Local Group",
                  "Observable universe",
                ])[Math.floor(time / 4)]
          }
        </div>
      )}
      {(last || (s === 4 && time > 9)) && (
        <button className="primary" onClick={end}>
          {l ? "Povratak" : "Return"}
        </button>
      )}
    </div>
  );
}
