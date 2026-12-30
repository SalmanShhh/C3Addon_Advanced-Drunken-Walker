export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "The value of a cell. Outside the grid this is the Empty value property.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "The column of the cell. 0 is the left side.",
      type: "number",
    },
    {
      id: "y",
      name: "Y",
      desc: "The row of the cell. 0 is the top.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (x, y) {
  return this._cellValue(x, y);
}
