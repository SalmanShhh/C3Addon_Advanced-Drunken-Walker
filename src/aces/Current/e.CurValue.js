export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "The value of the current cell in For each cell, For each mark and triggers such as On mark placed.",
  params: [],
};

export const expose = true;

export default function () {
  return this._curValue();
}
