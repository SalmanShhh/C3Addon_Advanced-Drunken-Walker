export const config = {
  highlight: true,
  isDeprecated: false,
  returnType: "number",
  description:
    "The row of the current cell in For each cell, For each mark and triggers such as On mark placed.",
  params: [],
};

export const expose = true;

export default function () {
  return this._curY();
}
