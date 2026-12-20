"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Picture } from "./CaseText";
import "./case.css";

/** The screens of a path on a film strip. A frame is chosen by a click and grows. */
export function PathStrip({ screens }: { screens: (Picture & { caption?: string })[] }) {
  const described = screens.findIndex((screen) => screen.caption);
  const [active, setActive] = useState(described >= 0 ? described : Math.floor(screens.length / 2));

  // On a narrow screen the strip opens on the chosen frame.
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = strip.current;
    const frame = box?.querySelector<HTMLElement>(".cf-frameActive");
    if (box && frame) box.scrollLeft += frame.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - frame.offsetWidth) / 2;
  }, []);

  return (
    <div className="cf-strip" ref={strip}>
      <ol className="cf-frames">
        {screens.map((screen, index) => (
          <li className={`${index === active ? "cf-frameActive" : "cf-frame"}${screen.size && screen.size.height > screen.size.width ? " cf-tall" : ""}`} key={screen.src}>
            <button className="cf-frameButton" type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <span className="cf-shot">
                <Image src={screen.src} alt="" fill sizes="(min-width: 64rem) 30vw, 80vw" />
              </span>
              <span className="cf-frameName">{screen.alt}</span>
            </button>
            {index === active && screen.caption && <p className="cf-frameCaption">{screen.caption}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
