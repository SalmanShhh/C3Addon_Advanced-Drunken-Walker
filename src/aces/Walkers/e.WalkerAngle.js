export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "The direction of the walker in degrees in On walker finished, On walker stepped and On cell changed.",
  params: [],
};

export const expose = true;

export default function () {
  return this._walkerAngle();
}
