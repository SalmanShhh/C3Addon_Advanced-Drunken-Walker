export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "X position in the layout of the middle of a cell.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "The column of the cell. 0 is the left side.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (x) {
  return this._cellToLayoutX(x);
}
