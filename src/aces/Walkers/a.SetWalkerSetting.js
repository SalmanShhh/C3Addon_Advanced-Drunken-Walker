export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Set walker setting",
  displayText: "Set walker {0} {1} to {2}",
  description:
    "Change one setting of a walker, before or while it walks.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "The walker to change.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
    {
      id: "setting",
      name: "Setting",
      desc: "What to change.",
      type: "combo",
      initialValue: "steps",
      // Item order defines the numeric value the runtime receives - it must
      // match WALKER_SETTING in src/runtime/instance.js.
      items: [
        { steps: "steps" },
        { directions: "directions (1 to 8)" },
        { max_turn: "max turn (degrees)" },
        { turn_chance: "turn chance (0 to 1)" },
        { start_angle: "start angle (degrees)" },
        { brush_size: "brush size (cells)" },
        { dig_width: "tunnel width (cells)" },
        { dig_depth: "tunnel length per step (cells)" },
        { cell_value: "cell value" },
      ],
    },
    {
      id: "value",
      name: "Value",
      desc: "The new value.",
      type: "number",
      initialValue: "100",
    },
  ],
};

export const expose = true;

export default function (walkerId, setting, value) {
  this._setWalkerSetting(walkerId, setting, value);
}
