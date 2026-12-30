export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Scatter marks",
  displayText: "Scatter {1} {0} marks on cells with value {2}, {3}, spacing {4}",
  description:
    "Pick random cells and remember them with a tag, such as \"coin\". Then use Create objects at marks.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "A name for these marks.",
      type: "string",
      initialValue: "\"coin\"",
      autocompleteId: "mark-tag",
    },
    {
      id: "count",
      name: "Count",
      desc: "How many marks to place. There can be fewer if there is no room.",
      type: "number",
      initialValue: "10",
    },
    {
      id: "cellValue",
      name: "Cell value",
      desc: "Only use cells with this value, such as your floor.",
      type: "number",
      initialValue: "1",
    },
    {
      id: "placement",
      name: "Placement",
      desc: "Which of these cells to use.",
      type: "combo",
      initialValue: "any",
      // Item order defines the numeric value the runtime receives - it must
      // match PLACEMENT in src/runtime/instance.js.
      items: [
        { any: "anywhere" },
        { interior: "in open areas" },
        { edge: "next to walls" },
      ],
    },
    {
      id: "minSpacing",
      name: "Spacing",
      desc: "Smallest distance between two marks with this tag, in cells. 0 allows them side by side.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (tag, count, cellValue, placement, minSpacing) {
  this._scatterMarks(tag, count, cellValue, placement, minSpacing);
}
