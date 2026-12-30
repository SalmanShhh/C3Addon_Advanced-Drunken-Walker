export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "The row of the cell at a Y position in the layout, such as Mouse.Y.",
  params: [
    {
      id: "y",
      name: "Y",
      desc: "Y position in the layout.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (y) {
  return this._layoutToY(y);
}
