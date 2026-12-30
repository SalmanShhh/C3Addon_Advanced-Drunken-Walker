export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "string",
  description:
    "The seed of this map. Show or save it to make the same map again.",
  params: [],
};

export const expose = true;

export default function () {
  return this._currentSeed();
}
