export const config = {
  highlight: false,
  isDeprecated: false,
  listName: "Cell is inside grid",
  displayText: "Cell ({0}, {1}) is inside the grid",
  description:
    "True if there is a cell at this column and row.",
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
  ],
};

export const expose = true;

export default function (x, y) {
  return this._isInsideGrid(x, y);
}
