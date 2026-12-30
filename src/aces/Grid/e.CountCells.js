export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "How many cells have a value.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "The value to count.",
      type: "number",
    },
  ],
};

export const expose = true;

export default function (value) {
  return this._countCells(value);
}
