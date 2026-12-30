export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "The column of the cell at an X position in the layout, such as Mouse.X.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "X position in the layout.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (x) {
  return this._layoutToX(x);
}
