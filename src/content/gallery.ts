export type Frame = {
  id: string;
  src: string;
  caption: string;
  meta: string;
  /** scattered postcard placement — x/y are % offsets from the tidy grid position */
  x: number;
  y: number;
  r: number;
  w: number;
  credit: string;
};

/**
 * Frames are stock placeholders wired for drag-scatter.
 * Replace `src` with real photographs before publishing — every
 * caption here describes the frame, not a claimed personal event.
 */
export const frames: Frame[] = [
  {
    id: "f1",
    src: "https://images.pexels.com/photos/5380607/pexels-photo-5380607.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Dark room, bright screens",
    meta: "Build night",
    x: -4, y: 3, r: -4, w: 34,
    credit: "Tima Miroshnichenko / Pexels",
  },
  {
    id: "f2",
    src: "https://images.pexels.com/photos/15470540/pexels-photo-15470540.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Wiring the node",
    meta: "Bench work",
    x: 3, y: -5, r: 3, w: 28,
    credit: "Chengxin Zhao / Pexels",
  },
  {
    id: "f3",
    src: "https://images.pexels.com/photos/33373082/pexels-photo-33373082.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Four heads, one board",
    meta: "Team table",
    x: -2, y: 6, r: -2, w: 32,
    credit: "Youn Seung Jin / Pexels",
  },
  {
    id: "f4",
    src: "https://images.pexels.com/photos/9275222/pexels-photo-9275222.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Front row, notebook open",
    meta: "Event day",
    x: 5, y: -3, r: 5, w: 36,
    credit: "Atlantic Ambience / Pexels",
  },
  {
    id: "f5",
    src: "https://images.pexels.com/photos/27128244/pexels-photo-27128244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Chennai, at street level",
    meta: "Home city",
    x: -6, y: 2, r: -6, w: 30,
    credit: "Alen J / Pexels",
  },
  {
    id: "f6",
    src: "https://images.pexels.com/photos/5473300/pexels-photo-5473300.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "One lamp, one commit",
    meta: "2 a.m.",
    x: 2, y: 5, r: 2, w: 27,
    credit: "cottonbro studio / Pexels",
  },
  {
    id: "f7",
    src: "https://images.pexels.com/photos/19895788/pexels-photo-19895788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Sensor bench",
    meta: "Hardware",
    x: -3, y: -6, r: -3, w: 31,
    credit: "ThisIsEngineering / Pexels",
  },
  {
    id: "f8",
    src: "https://images.pexels.com/photos/26975430/pexels-photo-26975430.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    caption: "Ride home through traffic",
    meta: "Evening",
    x: 4, y: 4, r: 4, w: 35,
    credit: "BHAGAVATHI D.M.E / Pexels",
  },
];
