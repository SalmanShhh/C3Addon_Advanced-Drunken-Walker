export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Set cell",
  displayText: "Set cell ({0}, {1}) to {2}",
  description:
    "Set the value of one cell.",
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
      id: "value",
      name: "Value",
      desc: "The new value of the cell.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (x, y, value) {
  this._setCell(x, y, value);
}
