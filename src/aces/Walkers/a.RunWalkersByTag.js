export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Run walkers by tag",
  displayText: "Run walkers tagged {0}",
  description: "Old version. Use Run walkers with the tag instead.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "Walker tag to run. Empty runs only untagged walkers.",
      type: "string",
      initialValue: '""',
    },
  ],
};

export const expose = true;

export default function (tag) {
  this._runWalkersByTag(tag);
}
