export const config = {
  highlight: false,
  isDeprecated: true,
  returnType: "number",
  description: "Old version. Use For each cell and CurY instead.",
  params: [
    { id: "value", name: "Value", desc: "The value to look up.", type: "number" },
    { id: "index", name: "Index", desc: "0-based index.", type: "number" },
  ],
};

export const expose = true;

export default function (value, index) {
  return this._getCellYByIndex(value, index);
}
