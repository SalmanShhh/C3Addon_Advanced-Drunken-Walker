export const config = {
  highlight: false,
  isDeprecated: true,
  isTrigger: true,
  listName: "On walkers by tag complete",
  displayText: "On walkers tagged {0} complete",
  description: "Old version. Use On generation complete with the tag instead.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "Batch tag to match, or empty for any batch.",
      type: "string",
      initialValue: '""',
    },
  ],
};

export const expose = true;

export default function (tag) {
  return this._batchFilterMatches(tag);
}
