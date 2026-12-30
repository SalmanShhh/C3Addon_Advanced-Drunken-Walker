export const config = {
  highlight: false,
  isDeprecated: false,
  listName: "Cell has mark",
  displayText: "Cell ({0}, {1}) has a {2} mark",
  description:
    "True if there is a mark on the cell.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "The column of the cell. 0 is the left side of the grid.",
      type: "number",
      initialValue: "0",
    },
    {
      id: "y",
      name: "Y",
      desc: "The row of the cell. 0 is the top of the grid.",
      type: "number",
      initialValue: "0",
    },
    {
      id: "tag",
      name: "Tag",
      desc: "The tag to look for. Leave blank for any mark.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "mark-tag",
    },
  ],
};

export const expose = true;

export default function (x, y, tag) {
  return this._hasMarkAt(x, y, tag);
}
