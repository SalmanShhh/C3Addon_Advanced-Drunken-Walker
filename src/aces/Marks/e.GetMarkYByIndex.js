export const config = {
  highlight: false,
  isDeprecated: true,
  returnType: "number",
  description: "Old version. Use For each mark and CurY instead.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "Mark tag, or empty for all marks.",
      type: "string",
    },
    { id: "index", name: "Index", desc: "0-based index.", type: "number" },
  ],
};

export const expose = true;

export default function (tag, index) {
  return this._getMarkYByIndex(tag, index);
}
