export type TravelTicketProps = {
  /** Місце, великими літерами. */
  place: string;
  /** Рукописна примітка. */
  note: string;
  /** Нахил квитка. */
  tilt?: "left" | "right";
};

const tilts = { left: "-rotate-3", right: "rotate-3" };
const bite = "absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-canvas wide:size-5";

/** Маленький паперовий квиток на скотчі. Це елемент списку: ставте його всередину `ul`. */
export function TravelTicket({ place, note, tilt = "right" }: TravelTicketProps) {
  return (
    <li className={`relative flex flex-col items-center justify-center rounded-sign bg-ink px-4 py-4 text-center drop-shadow-card short:py-2 nav:mx-2 nav:px-2 wide:mx-0 wide:min-h-26 wide:justify-start wide:py-3.5 ${tilts[tilt]}`}>
      {/* A piece of tape on top and round bites on both sides */}
      <span className="absolute -top-3 h-6 w-1/4 rotate-3 bg-paper-line/60 wide:h-6.5" aria-hidden="true" />
      <span className={`-left-2 ${bite}`} aria-hidden="true" />
      <span className={`-right-2 ${bite}`} aria-hidden="true" />
      <p className="font-display text-heading font-bold uppercase text-canvas wide:text-place">{place}</p>
      <p className="font-hand text-heading font-bold text-curtain wide:leading-tight">{note}</p>
    </li>
  );
}
