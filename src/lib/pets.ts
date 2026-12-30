export type PetId =
  | "cat"
  | "corgi"
  | "duck"
  | "dinosaur"
  | "frog"
  | "penguin"
  | "ghost"
  | "robot"
  | "dragon"
  | "car"
  | "fox";

export type PetAnimation =
  | "idle"
  | "walk"
  | "run"
  | "sit"
  | "sleep"
  | "jump"
  | "eat"
  | "happy"
  | "scared"
  | "dance"
  | "stretch"
  | "wake";

export const ANIMATION_META: Record<
  PetAnimation,
  { frames: number; fps: number; loop: boolean }
> = {
  idle: { frames: 4, fps: 4, loop: true },
  walk: { frames: 6, fps: 10, loop: true },
  run: { frames: 6, fps: 12, loop: true },
  sit: { frames: 4, fps: 3, loop: true },
  sleep: { frames: 4, fps: 3, loop: true },
  jump: { frames: 4, fps: 10, loop: true },
  eat: { frames: 4, fps: 6, loop: false },
  happy: { frames: 4, fps: 8, loop: false },
  scared: { frames: 4, fps: 8, loop: false },
  dance: { frames: 6, fps: 8, loop: false },
  stretch: { frames: 4, fps: 6, loop: false },
  wake: { frames: 4, fps: 6, loop: false },
};

export type PetInfo = {
  id: PetId;
  name: string;
  blurb: string;
  habitat: string;
  habitatTitle: string;
  hover: PetAnimation;
};

export const PETS: PetInfo[] = [
  {
    id: "cat",
    name: "Cat",
    blurb: "Your cozy little companion.",
    habitat: "/habitats/cat.webp",
    habitatTitle: "Cozy cat room",
    hover: "happy",
  },
  {
    id: "corgi",
    name: "Corgi",
    blurb: "A bundle of endless energy.",
    habitat: "/habitats/corgi.webp",
    habitatTitle: "Corgi garden",
    hover: "run",
  },
  {
    id: "duck",
    name: "Duck",
    blurb: "A little waddling troublemaker.",
    habitat: "/habitats/duck.webp",
    habitatTitle: "Duck pond",
    hover: "walk",
  },
  {
    id: "dinosaur",
    name: "Dinosaur",
    blurb: "Prehistoric levels of cuteness.",
    habitat: "/habitats/dinosaur.webp",
    habitatTitle: "Prehistoric dinosaur jungle",
    hover: "jump",
  },
  {
    id: "frog",
    name: "Frog",
    blurb: "Just hopping through life.",
    habitat: "/habitats/frog.webp",
    habitatTitle: "Frog lily pad pond",
    hover: "jump",
  },
  {
    id: "penguin",
    name: "Penguin",
    blurb: "The coolest little pal.",
    habitat: "/habitats/penguin.webp",
    habitatTitle: "Penguin snowy landscape",
    hover: "dance",
  },
  {
    id: "ghost",
    name: "Ghost",
    blurb: "Friendly, not frightening.",
    habitat: "/habitats/ghost.webp",
    habitatTitle: "Ghost moonlit graveyard",
    hover: "happy",
  },
  {
    id: "robot",
    name: "Robot",
    blurb: "Your tiny technological buddy.",
    habitat: "/habitats/robot.webp",
    habitatTitle: "Robot futuristic laboratory",
    hover: "dance",
  },
];

export const PERSONALITIES = [
  {
    id: "lazy",
    name: "Lazy",
    blurb: "Professional nap taker.",
    pet: "cat" as PetId,
    animation: "sleep" as PetAnimation,
    accent: "#F3E4CF",
  },
  {
    id: "playful",
    name: "Playful",
    blurb: "Always ready for an adventure.",
    pet: "corgi" as PetId,
    animation: "jump" as PetAnimation,
    accent: "#F8D7C2",
  },
  {
    id: "curious",
    name: "Curious",
    blurb: "Needs to investigate everything.",
    pet: "duck" as PetId,
    animation: "walk" as PetAnimation,
    accent: "#E3EFD4",
  },
  {
    id: "calm",
    name: "Calm",
    blurb: "Just happy to be here.",
    pet: "frog" as PetId,
    animation: "sit" as PetAnimation,
    accent: "#D9E7F0",
  },
  {
    id: "chaotic",
    name: "Chaotic",
    blurb: "A tiny agent of chaos.",
    pet: "ghost" as PetId,
    animation: "run" as PetAnimation,
    accent: "#F3D5E0",
  },
  {
    id: "fierce",
    name: "Fierce",
    blurb: "Tiny wings, big attitude.",
    pet: "dragon" as PetId,
    animation: "dance" as PetAnimation,
    accent: "#F6D2C4",
  },
  {
    id: "speedy",
    name: "Speedy",
    blurb: "Always ready to zoom.",
    pet: "car" as PetId,
    animation: "run" as PetAnimation,
    accent: "#F8D0C8",
  },
  {
    id: "clever",
    name: "Clever",
    blurb: "Quick paws, curious mind.",
    pet: "fox" as PetId,
    animation: "walk" as PetAnimation,
    accent: "#F8DDB8",
  },
];

export const MACOS_REQUIREMENT = "macOS 14 Sonoma or later";
export const PRICE = "$4.99";
