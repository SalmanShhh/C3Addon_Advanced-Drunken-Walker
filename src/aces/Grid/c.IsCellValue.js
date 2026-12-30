export const config = {
  highlight: false,
  isDeprecated: false,
  listName: "Cell has value",
  displayText: "Cell ({0}, {1}) has value {2}",
  description:
    "True if the cell has this value. Always false outside the grid.",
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
      desc: "The value to look for.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (x, y, value) {
  return this._isCellValue(x, y, value);
}
