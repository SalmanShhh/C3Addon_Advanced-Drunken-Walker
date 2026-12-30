export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Step walkers",
  displayText: "Step walkers {0} by {1}",
  description:
    "Walk only a few steps. Use it in Every tick or Every X seconds to watch the map being made.",
  params: [
    {
      id: "walkerId",
      name: "Tag or ID",
      desc: "Which walkers to step: an ID or a tag. Leave blank for all of them.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "walker-id",
    },
    {
      id: "steps",
      name: "Steps",
      desc: "How many steps each walker takes.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, steps) {
  this._stepWalker(walkerId, steps);
}
