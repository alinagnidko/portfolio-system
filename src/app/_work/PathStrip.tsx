"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Picture } from "./CaseText";
import "./case.css";

/** The screens of a path on a film strip. A frame is chosen by a click and grows. */
export function PathStrip({ screens }: { screens: (Picture & { caption?: string })[] }) {
  const described = screens.findIndex((screen) => screen.caption);
  const [active, setActive] = useState(described >= 0 ? described : Math.floor(screens.length / 2));

  // The chosen frame stands in the middle of the window, the film moves under it.
  const strip = useRef<HTMLDivElement>(null);
  const opened = useRef(false);
  useEffect(() => {
    const centre = (behavior: ScrollBehavior) => {
      const box = strip.current;
      const frame = box?.querySelector<HTMLElement>(".cf-frameActive");
      if (!box || !frame) return;
      const offset = frame.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - frame.offsetWidth) / 2;
      box.scrollTo({ left: box.scrollLeft + offset, behavior });
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    centre(opened.current && !calm ? "smooth" : "auto");
    opened.current = true;

    const resized = () => centre("auto");
    window.addEventListener("resize", resized);
    return () => window.removeEventListener("resize", resized);
  }, [active]);

  return (
    <div className="cf-strip" ref={strip}>
      <ol className="cf-frames">
        {screens.map((screen, index) => (
          <li className={`${index === active ? "cf-frameActive" : "cf-frame"}${screen.size && screen.size.width < 800 && screen.size.height > screen.size.width * 1.5 ? " cf-tall" : ""}`} key={screen.src}>
            <button className="cf-frameButton" type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <span className="cf-shot">
                <Image src={screen.src} alt="" fill sizes="(min-width: 64rem) 30vw, 80vw" />
              </span>
              <span className="cf-frameLabel">
                <span className="cf-frameName">{screen.alt}</span>
                {index === active && screen.caption && <span className="cf-frameCaption">{screen.caption}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
