export const config = {
  highlight: false,
  isDeprecated: true,
  returnType: "number",
  description: "Old version. Use LayoutToCellY instead.",
  params: [{ id: "y", name: "Y", desc: "Layout Y coordinate.", type: "number" }],
};

export const expose = true;

export default function (y) {
  return this._layoutToY(y);
}
