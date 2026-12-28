export type Pair = [string, string];
export type Entry = {
  title: Pair;
  status: 0 | 1 | 2 | 3 | 4;
  sections: [string, string, string, string][];
  sources: Pair[];
  photo?: string;
  caption?: Pair;
  credit?: string;
};
export type Lang = 0 | 1;
export const titles: Pair[] = [
  ["Home", "Početna"],
  ["Explore Universe", "Istraži svemir"],
  ["Solar System", "Sunčev sistem"],
  ["NASA", "NASA"],
  ["Black Holes", "Crne rupe"],
  ["Multiverse", "Multiverzum"],
  ["Space Mysteries", "Misterije svemira"],
  ["Conspiracy Theories", "Teorije zavere"],
  ["Extraterrestrial Life", "Vanzemaljski život"],
  ["Beyond Reality", "Izvan stvarnosti"],
];
export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export type World = {
  s: number;
  i: number;
  l: Lang;
  go: (s: number, i?: number) => void;
  labels: boolean;
  real: boolean;
  speed: number;
  orbits: boolean;
  quality: number;
  trip: boolean;
  depth: number;
  cinema: boolean;
  focus: number;
  reset: number;
};
