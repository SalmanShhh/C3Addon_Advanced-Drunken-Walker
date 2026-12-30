export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Grow cells",
  displayText: "Grow cells with value {0} by {1}",
  description:
    "Make every area with a value bigger on all sides. Good for making tunnels wider.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "Cells with this value grow into the cells around them.",
      type: "number",
      initialValue: "1",
    },
    {
      id: "iterations",
      name: "Amount",
      desc: "How many cells to grow on each side.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (value, iterations) {
  this._dilateCells(value, iterations);
}
