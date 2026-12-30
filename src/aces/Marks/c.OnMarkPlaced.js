export const config = {
  highlight: false,
  isDeprecated: false,
  isTrigger: true,
  listName: "On mark placed",
  displayText: "On {0} mark placed",
  description:
    "Triggers for each mark placed by Scatter marks and Place marks along path.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "The tag to wait for. Leave blank for any.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "mark-tag",
    },
  ],
};

export const expose = true;

export default function (tag) {
  return this._markFilterMatches(tag);
}
