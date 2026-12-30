export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "number",
  description:
    "How many marks there are with a tag. \"\" counts all marks.",
  params: [
    {
      id: "tag",
      name: "Tag",
      desc: "The tag to count.",
      type: "string",
    },
  ],
};

export const expose = true;

export default function (tag) {
  return this._countMarks(tag);
}
