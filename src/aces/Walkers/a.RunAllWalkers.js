export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Run walkers",
  displayText: "Run walkers {0}",
  description:
    "Make the map: the walkers walk all their steps at once. Then On generation complete triggers.",
  params: [
    {
      id: "tag",
      name: "Tag or ID",
      desc: "Which walkers to run. Leave blank for all of them.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "walker-tag",
    },
  ],
};

export const expose = true;

export default function (tag) {
  this._runAllWalkers(tag);
}
