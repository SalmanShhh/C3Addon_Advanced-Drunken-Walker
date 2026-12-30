export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "Y position in the layout of the middle of a cell.",
  params: [
    {
      id: "y",
      name: "Y",
      desc: "The row of the cell. 0 is the top.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (y) {
  return this._cellToLayoutY(y);
}
