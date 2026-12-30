export const config = {
  highlight: true,
  isDeprecated: false,
  isLooping: true,
  isInvertible: false,
  listName: "For each mark",
  displayText: "For each {0} mark",
  description:
    "Repeat the event for every mark. Use CurX, CurY, CurLayoutX, CurLayoutY and CurTag to get the mark.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "Only marks with this tag. Leave blank for all marks.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "mark-tag",
    },
  ],
};

export const expose = true;

export default function (tag) {
  return this._forEachMark(tag);
}
