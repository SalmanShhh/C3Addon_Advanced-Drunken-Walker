export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "How many steps the walker has left in On walker finished, On walker stepped and On cell changed.",
  params: [],
};

export const expose = true;

export default function () {
  return this._walkerStepsLeft();
}
