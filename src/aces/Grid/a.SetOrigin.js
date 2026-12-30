export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Set grid position",
  displayText: "Set grid position to ({0}, {1}), cell size {2}",
  description:
    "Move the grid to another place in the layout. Create grid from tilemap does this for you.",
  params: [
    {
      id: "x",
      name: "X",
      desc: "X position in the layout of the left side of the grid.",
      type: "number",
      initialValue: "0",
    },
    {
      id: "y",
      name: "Y",
      desc: "Y position in the layout of the top of the grid.",
      type: "number",
      initialValue: "0",
    },
    {
      id: "cellSize",
      name: "Cell size",
      desc: "The size of a cell in pixels. 0 keeps the current size.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (x, y, cellSize) {
  this._setOrigin(x, y, cellSize);
}
