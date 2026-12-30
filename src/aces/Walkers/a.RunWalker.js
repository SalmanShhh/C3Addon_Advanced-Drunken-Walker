export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Run walker",
  displayText: "Run walker {0}",
  description: "Old version. Use Run walkers with the ID instead.",
  params: [
    {
      id: "walkerId",
      name: "ID",
      desc: "ID of the walker to run.",
      type: "string",
      initialValue: '"main"',
    },
  ],
};

export const expose = true;

export default function (walkerId) {
  this._runWalker(walkerId);
}
