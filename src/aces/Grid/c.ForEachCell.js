export const config = {
  highlight: true,
  isDeprecated: false,
  isLooping: true,
  isInvertible: false,
  listName: "For each cell",
  displayText: "For each cell with value {0}",
  description:
    "Repeat the event for every cell with a value. Use CurX, CurY, CurLayoutX and CurLayoutY to get the cell.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "Only cells with this value.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (value) {
  return this._forEachCell(value);
}
