export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "How many cells high the grid is.",
  params: [],
};

export const expose = true;

export default function () {
  return this._gridHeight();
}
