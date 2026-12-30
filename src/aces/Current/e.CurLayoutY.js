export const config = {
  highlight: true,
  isDeprecated: false,
  returnType: "number",
  description:
    "Y position in the layout of the middle of the current cell. Use it to create an object there.",
  params: [],
};

export const expose = true;

export default function () {
  return this._curLayoutY();
}
