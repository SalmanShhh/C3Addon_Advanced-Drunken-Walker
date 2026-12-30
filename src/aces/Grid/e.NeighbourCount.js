export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "How many of the 8 cells around a cell have a value.",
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
    {
      id: "value",
      name: "Value",
      desc: "The value to count.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (x, y, value) {
  return this._neighbourCount(x, y, value);
}
