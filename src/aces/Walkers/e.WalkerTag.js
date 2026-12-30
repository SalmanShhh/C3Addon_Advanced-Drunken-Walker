export const config = {
  highlight: false,
  isDeprecated: true,
  returnType: "string",
  description: "Old version. Use CurTag instead.",
  params: [],
};

export const expose = true;

export default function () {
  return this._walkerTag();
}
