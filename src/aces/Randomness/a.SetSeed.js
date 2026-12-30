export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Set seed",
  displayText: "Set seed to {0}",
  description:
    "The same seed always makes the same map. Use it before Run walkers, for example for a daily level.",
  params: [
    {
      id: "seed",
      name: "Seed",
      desc: "Any text or number as text. Leave blank for a new random map.",
      type: "string",
      initialValue: "\"\"",
    },
  ],
};

export const expose = true;

export default function (seed) {
  this._setSeed(seed);
}
