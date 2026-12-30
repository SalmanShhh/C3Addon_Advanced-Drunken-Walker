export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Fill grid",
  displayText: "Fill grid with {0}",
  description:
    "Set every cell to one value. Use 0 to empty the grid. Walkers and marks are not removed.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "The value for every cell.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (value) {
  this._clearGrid(value);
}
