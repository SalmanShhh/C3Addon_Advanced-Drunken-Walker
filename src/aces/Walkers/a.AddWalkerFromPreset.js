export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Add walker",
  displayText: "Add {1} walker {0} at ({2}, {3}), tag {4}, cell value {5}",
  description:
    "Add a walker that digs a ready-made shape. Nothing happens until you use Run walkers.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "A name for this walker. Using the same ID again replaces the old walker.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
    {
      id: "preset",
      name: "Shape",
      desc: "What it digs.",
      type: "combo",
      initialValue: "cave",
      // Item order defines the numeric value the runtime receives - it must
      // match WALKER_PRESETS in src/runtime/instance.js.
      items: [
        { cave: "cave" },
        { corridors: "corridors" },
        { river: "river" },
        { ore_vein: "ore vein" },
        { lightning: "lightning" },
        { blob: "round room" },
      ],
    },
    {
      id: "startX",
      name: "Start X",
      desc: "The column to start from. The default is the middle of the grid.",
      type: "number",
      initialValue: "Self.GridWidth / 2",
    },
    {
      id: "startY",
      name: "Start Y",
      desc: "The row to start from. The default is the middle of the grid.",
      type: "number",
      initialValue: "Self.GridHeight / 2",
    },
    {
      id: "tag",
      name: "Tag",
      desc: "Optional. Walkers with the same tag can be run together.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "walker-tag",
    },
    {
      id: "carveValue",
      name: "Cell value",
      desc: "The value given to every cell it visits. Use different values for floor, water and so on.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, preset, startX, startY, tag, carveValue) {
  this._addWalkerFromPreset(walkerId, preset, startX, startY, tag, carveValue);
}
