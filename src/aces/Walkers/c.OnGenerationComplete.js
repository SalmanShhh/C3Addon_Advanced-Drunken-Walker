export const config = {
  highlight: true,
  isDeprecated: false,
  isTrigger: true,
  listName: "On generation complete",
  displayText: "On generation complete {0}",
  description:
    "Triggers when Run walkers is done, or when Step walkers finishes the last walker of a group. Draw your map and place objects here.",
  params: [
    {
      id: "tag",
      name: "Tag or ID",
      desc: "The same text you used in Run walkers. Leave blank for any.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "walker-tag",
    },
  ],
};

export const expose = true;

export default function (tag) {
  return this._batchFilterMatches(tag);
}
