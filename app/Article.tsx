import { useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  X,
  ExternalLink,
} from "lucide-react";
import { World, titles } from "./types";
import { library } from "./library";
import { stats } from "./planets";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export const badges = [
  ["Confirmed", "Potvrđeno"],
  ["Scientific hypothesis", "Naučna hipoteza"],
  ["Unverified", "Nepotvrđeno"],
  ["Speculative", "Spekulacija"],
  ["Debunked", "Opovrgnuto"],
];
export function Article({
  s,
  i,
  l,
  go,
  saved,
  save,
}: World & { saved: boolean; save: () => void }) {
  const el = useRef<HTMLDivElement>(null!),
    list = library[s],
    entry = list[i];
  useEffect(() => {
    const wrapper = el.current;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      wrapper,
      content: wrapper.firstElementChild as HTMLElement,
      autoRaf: true,
      duration: 0.66,
    });
    const st = gsap.fromTo(
      wrapper.previousElementSibling,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          scroller: wrapper,
          trigger: wrapper.firstElementChild,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      },
    );
    return () => {
      lenis.destroy();
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, [s, i, l]);
  return (
    <article className="glass">
      <div className="row tools">
        <button title={l ? "Zatvori" : "Close"} onClick={() => go(s)}>
          <X />
        </button>
        <span className="flex-1 label">
          {i + 1} / {list.length}
        </span>
        <button title={l ? "Sačuvaj" : "Bookmark"} onClick={save}>
          <Bookmark fill={saved ? "currentColor" : "none"} />
        </button>
        <button
          aria-label={l ? "Prethodno" : "Previous"}
          onClick={() => go(s, (i + list.length - 1) % list.length)}
        >
          <ChevronLeft />
        </button>
        <button
          aria-label={l ? "Sledeće" : "Next"}
          onClick={() => go(s, (i + 1) % list.length)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="reading" />
      <div ref={el} className="pane">
        <div>
          <small className={"label status c" + entry.status}>
            {badges[entry.status][l]}
          </small>
          <h2>{entry.title[l]}</h2>
          {s === 8 && i < 8 && (
            <p className="note">
              {l
                ? "Umetnička vizualizacija. Život nije potvrđen."
                : "Artist’s impression. Life has not been confirmed."}
            </p>
          )}
          {s === 4 && (
            <p className="note">
              {l
                ? "Svetlosni lukovi i Doplerovo pojačanje prikazani su približno. Crna senka obuhvata i područje izvan horizonta."
                : "Light bending and Doppler brightening are approximated. The dark shadow extends beyond the horizon."}
            </p>
          )}
          {entry.photo && (
            <figure>
              <img src={entry.photo} alt={entry.caption?.[l]} />
              <figcaption>
                {entry.caption?.[l]} · {entry.credit}
              </figcaption>
            </figure>
          )}
          {s === 2 && i < 11 && (
            <>
              <dl>
                {stats(i, l).map(([a, b]) => (
                  <div key={a}>
                    <dt>{a}</dt>
                    <dd>{b}</dd>
                  </div>
                ))}
              </dl>
              <small>
                {l
                  ? "Približne vrednosti. Temperatura je za džinove data pri 1 bar, za Sunce u fotosferi, za Mesec kao raspon. ¹ Egzosfera. Broj satelita prema katalogu JPL (decembar 2026)."
                  : "Approximate values. Temperatures use 1 bar for giants, the photosphere for the Sun and a surface range for the Moon. ¹ Exosphere. Moon totals follow the JPL catalog (December 2026)."}
              </small>
            </>
          )}
          {entry.sections.map((row, k) => (
            <section key={k}>
              <h3>{row[l]}</h3>
              <p>{row[l + 2]}</p>
            </section>
          ))}
          <h3>{l ? "Izvori" : "References"}</h3>
          {entry.sources.map(([name, url]) => (
            <a
              className="link"
              key={url + name}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              {name}
              <ExternalLink size={15} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
