export const config = {
  highlight: false,
  isDeprecated: true,
  returnType: "number",
  description: "Old version. Use CurY instead.",
  params: [],
};

export const expose = true;

export default function () {
  return this._carvedY();
}
