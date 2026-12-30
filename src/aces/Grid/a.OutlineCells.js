export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Outline cells",
  displayText: "Outline cells with value {0} with value {1}",
  description:
    "Set the empty cells around an area to another value. Good for putting walls around a floor.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "The area to outline, such as your floor.",
      type: "number",
      initialValue: "1",
    },
    {
      id: "outlineValue",
      name: "Outline value",
      desc: "The value for the cells around it, such as your wall.",
      type: "number",
      initialValue: "2",
    },
  ],
};

export const expose = true;

export default function (value, outlineValue) {
  this._outlineCells(value, outlineValue);
}
