import { Marquee } from "@/components/Marquee";
import { Backstage } from "../_home/Backstage";
import { BoxOffice } from "../_home/BoxOffice";
import { NowShowing } from "../_home/NowShowing";
import { Showtimes } from "../_home/Showtimes";
import { Intro } from "../_home/Intro";
import { Motion } from "../_motion/Motion";

export default function Home() {
  return (
    <main>
      <Intro />
      <NowShowing />
      <Showtimes />
      <section className="anchor-section screen-block screen-fill px-4 py-section phone:px-6" id="principle" aria-label="Design principle">
        <Marquee
          lines={["A good interface is", "like good editing:", "you don’t notice it", "until it breaks"]}
        />
      </section>
      <Backstage />
      <BoxOffice />
      <Motion />
    </main>
  );
}
