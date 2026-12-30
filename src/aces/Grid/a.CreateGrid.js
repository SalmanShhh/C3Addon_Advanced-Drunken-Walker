export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Create grid",
  displayText: "Create empty grid, {0} x {1} cells",
  description:
    "Start again with an empty grid. Removes all walkers and marks too. You only need this to make a new map, or to change the size.",
  params: [
    {
      id: "width",
      name: "Width",
      desc: "How many cells wide. -1 uses the Grid width property.",
      type: "number",
      initialValue: "-1",
    },
    {
      id: "height",
      name: "Height",
      desc: "How many cells high. -1 uses the Grid height property.",
      type: "number",
      initialValue: "-1",
    },
  ],
};

export const expose = true;

export default function (width, height) {
  this._createGrid(width, height);
}
