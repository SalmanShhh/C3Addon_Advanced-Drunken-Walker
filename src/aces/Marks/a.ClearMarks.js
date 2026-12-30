export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Clear marks",
  displayText: "Clear {0} marks",
  description:
    "Remove marks. Objects you created there are not destroyed.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "Which marks to remove. Leave blank for all marks.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "mark-tag",
    },
  ],
};

export const expose = true;

export default function (tag) {
  this._clearMarks(tag);
}
