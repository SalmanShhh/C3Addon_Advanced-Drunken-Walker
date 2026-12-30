export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Create objects at marks",
  displayText: "Create {1} at each {0} mark on layer {2}",
  description:
    "Create an object in the middle of each marked cell.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "Which marks to use. Leave blank for all marks.",
      type: "string",
      initialValue: "\"coin\"",
      autocompleteId: "mark-tag",
    },
    {
      id: "object",
      name: "Object",
      desc: "The object to create.",
      type: "object",
    },
    {
      id: "layer",
      name: "Layer",
      desc: "The layer to create the objects on.",
      type: "layer",
    },
  ],
};

export const expose = true;

export default function (tag, object, layer) {
  this._createObjectsAtMarks(tag, object, layer);
}
