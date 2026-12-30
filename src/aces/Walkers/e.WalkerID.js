export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "string",
  description:
    "The ID of the walker in On walker finished, On walker stepped and On cell changed.",
  params: [],
};

export const expose = true;

export default function () {
  return this._walkerId();
}
