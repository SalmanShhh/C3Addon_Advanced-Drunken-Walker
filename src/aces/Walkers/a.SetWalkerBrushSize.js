export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set walker brush size",
  displayText: "Set walker {0} brush size to {1}",
  description: "Old version. Use Set walker setting instead.",
  params: [
    {
      id: "walkerId",
      name: "ID",
      desc: "ID of the walker to change.",
      type: "string",
      initialValue: '"main"',
    },
    {
      id: "size",
      name: "Brush Size",
      desc: "Square brush edge in cells, minimum 1.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, size) {
  this._setWalkerBrushSize(walkerId, size);
}
