export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set random source",
  displayText: "Set random source to {0}",
  description: "Old version. Use Set seed instead.",
  params: [
    {
      id: "source",
      name: "Source",
      desc: "Which stream drives generation.",
      type: "combo",
      initialValue: "internal_seeded",
      // Item order defines the numeric value the runtime receives - it must
      // match RANDOM_SOURCE in src/runtime/constants.js.
      items: [{ internal_seeded: "Internal seeded" }, { injected: "Injected" }],
    },
  ],
};

export const expose = true;

export default function (source) {
  this._setRandomSource(source);
}
