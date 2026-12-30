export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Place marks along path",
  displayText: "Place {1} marks along the path of walker {0} every {2} steps, chance {3}, spacing {4}",
  description:
    "Follow the path a walker has taken and place marks on it. Good for coin trails. Run the walker first.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "The walker whose path to follow.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
    {
      id: "tag",
      name: "Tag",
      desc: "A name for these marks.",
      type: "string",
      initialValue: "\"coin\"",
      autocompleteId: "mark-tag",
    },
    {
      id: "everySteps",
      name: "Every steps",
      desc: "Place a mark every this many steps.",
      type: "number",
      initialValue: "10",
    },
    {
      id: "chance",
      name: "Chance",
      desc: "The chance to place each mark, 0 to 1. 0.5 places about half of them.",
      type: "number",
      initialValue: "1",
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

export default function (walkerId, tag, everySteps, chance, minSpacing) {
  this._dropMarksAlongWalk(walkerId, tag, everySteps, chance, minSpacing);
}
