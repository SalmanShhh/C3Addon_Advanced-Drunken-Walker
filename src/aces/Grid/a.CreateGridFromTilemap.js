export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Create grid from tilemap",
  displayText: "Create empty grid that fits {0}",
  description:
    "Start again with an empty grid that has the same position, size and tile size as a Tilemap in your layout. Removes all walkers and marks too.",
  params: [
    {
      id: "tilemap",
      name: "Tilemap",
      desc: "The Tilemap to copy the size from.",
      type: "object",
      allowedPluginIds: ["Tilemap"],
    },
  ],
};

export const expose = true;

export default function (tilemap) {
  this._createGridFromTilemap(tilemap);
}
