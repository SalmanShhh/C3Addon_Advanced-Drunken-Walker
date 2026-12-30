export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set walker dig size",
  displayText:
    "Set walker {0} dig size to {1} wide by {2} deep",
  description: "Old version. Use Set walker setting instead.",
  params: [
    {
      id: "walkerId",
      name: "ID",
      desc: "ID of the walker to resize.",
      type: "string",
      initialValue: '"main"',
    },
    {
      id: "width",
      name: "Width",
      desc: "Cells across the direction the walker faces, so the corridor width. Always centred. 0 uses the brush size.",
      type: "number",
      initialValue: "3",
    },
    {
      id: "depth",
      name: "Depth",
      desc: "Cells along the direction the walker faces. Positive digs ahead of the walker, negative digs behind it, and its own cell is always included. 0 uses the brush size.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, width, depth) {
  this._setWalkerDigSize(walkerId, width, depth);
}
