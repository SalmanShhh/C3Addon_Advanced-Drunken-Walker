export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Add custom walker",
  displayText: "Add custom walker {0} at ({1}, {2}): {3} steps, {4} directions, max turn {5}, tag {6}, cell value {7}",
  description:
    "Add a walker with your own settings instead of a ready-made shape. Nothing happens until you use Run walkers.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "A name for this walker. Using the same ID again replaces the old walker.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
    {
      id: "startX",
      name: "Start X",
      desc: "The column to start from. The default is the middle of the grid.",
      type: "number",
      initialValue: "Self.GridWidth / 2",
    },
    {
      id: "startY",
      name: "Start Y",
      desc: "The row to start from. The default is the middle of the grid.",
      type: "number",
      initialValue: "Self.GridHeight / 2",
    },
    {
      id: "steps",
      name: "Steps",
      desc: "How far it walks. More steps make a bigger area.",
      type: "number",
      initialValue: "400",
    },
    {
      id: "directions",
      name: "Directions",
      desc: "How many directions it can go, 1 to 8. 4 is up, down, left and right. 8 adds diagonals.",
      type: "number",
      initialValue: "8",
    },
    {
      id: "maxTurn",
      name: "Max turn",
      desc: "The biggest turn in one step, in degrees. 45 makes smooth curves, 180 can go anywhere.",
      type: "number",
      initialValue: "180",
    },
    {
      id: "tag",
      name: "Tag",
      desc: "Optional. Walkers with the same tag can be run together.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "walker-tag",
    },
    {
      id: "carveValue",
      name: "Cell value",
      desc: "The value given to every cell it visits. Use different values for floor, water and so on.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, startX, startY, steps, directions, maxTurn, tag, carveValue) {
  this._addWalker(walkerId, startX, startY, steps, directions, maxTurn, tag, carveValue);
}
