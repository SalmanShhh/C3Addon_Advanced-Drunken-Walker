export const config = {
  highlight: false,
  isDeprecated: true,
  returnType: "number",
  description: "Old version. Use LayoutToCellX instead.",
  params: [{ id: "x", name: "X", desc: "Layout X coordinate.", type: "number" }],
};

export const expose = true;

export default function (x) {
  return this._layoutToX(x);
}
