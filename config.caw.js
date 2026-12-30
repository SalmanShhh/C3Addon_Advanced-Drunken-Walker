import {
  ADDON_CATEGORY,
  ADDON_TYPE,
  PLUGIN_TYPE,
  PROPERTY_TYPE,
} from "./template/enums.js";
import _version from "./version.js";
export const addonType = ADDON_TYPE.PLUGIN;
export const type = PLUGIN_TYPE.OBJECT;
export const id = "salmanshh_advdrunkenwalkers";
export const name = "Advanced Drunken Walkers";
export const version = _version;
export const minConstructVersion = undefined;
export const author = "SalmanShh";
export const website = "https://www.construct.net";
export const documentation = "https://www.construct.net";
export const description =
  "Makes random caves, corridors, rivers and islands for you, and picks good places for coins, enemies and exits. Draw the map with a Tilemap or any object. The same seed always makes the same map.";
export const category = ADDON_CATEGORY.OTHER;

export const hasDomside = false;
export const files = {
  extensionScript: {
    enabled: false, // set to false to disable the extension script
    watch: true, // set to true to enable live reload on changes during development
    targets: ["x86", "x64"],
    // you don't need to change this, the build step will rename the dll for you. Only change this if you change the name of the dll exported by Visual Studio
    name: "MyExtension",
  },
  fileDependencies: [],
  remoteFileDependencies: [],
  cordovaPluginReferences: [],
  cordovaResourceFiles: [],
};

// categories that are not filled will use the folder name
export const aceCategories = {
  Grid: "Grid",
  Walkers: "Walkers",
  Marks: "Marks",
  Current: "Current cell",
  Randomness: "Seed",
};

export const info = {
  icon: "icon.svg",
  Set: {
    // COMMON to all
    CanBeBundled: true,
    IsDeprecated: false,
    GooglePlayServicesEnabled: false,

    // BEHAVIOR only
    IsOnlyOneAllowed: false,

    // PLUGIN world only
    IsResizable: false,
    IsRotatable: false,
    Is3D: false,
    HasImage: false,
    IsTiled: false,
    SupportsZElevation: false,
    SupportsColor: false,
    SupportsEffects: false,
    MustPreDraw: false,

    // PLUGIN object only
    // Deliberately false: every instance owns an independent grid, PRNG,
    // walker set and mark list, so a project can run several generators.
    IsSingleGlobal: false,
  },
  // PLUGIN only
  AddCommonACEs: {
    Position: false,
    SceneGraph: false,
    Size: false,
    Angle: false,
    Appearance: false,
    ZOrder: false,
  },
};

// NOTE: property order is the contract - properties are read by index at
// runtime, so never reorder or remove entries, only append.
export const properties = [
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "gridWidth",
    name: "Grid width",
    desc: "How many cells wide the map is. The grid is made for you when the layout starts.",
    options: {
      initialValue: 64,
      minValue: 1,
    },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "gridHeight",
    name: "Grid height",
    desc: "How many cells high the map is. The grid is made for you when the layout starts.",
    options: {
      initialValue: 64,
      minValue: 1,
    },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "maxGridSize",
    name: "Max grid size",
    desc: "The biggest width or height allowed, to protect your game from a mistake in an expression.",
    options: {
      initialValue: 2048,
      minValue: 1,
    },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "cellSize",
    name: "Cell size",
    desc: "The size of one cell in pixels. Use the tile size of your Tilemap.",
    options: {
      initialValue: 32,
      minValue: 1,
    },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "originX",
    name: "Grid X",
    desc: "X position in the layout of the left side of the grid.",
    options: {
      initialValue: 0,
    },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "originY",
    name: "Grid Y",
    desc: "Y position in the layout of the top of the grid.",
    options: {
      initialValue: 0,
    },
  },
  {
    type: PROPERTY_TYPE.INTEGER,
    id: "emptyValue",
    name: "Empty value",
    desc: "The value of every cell in a new grid, before walkers change it.",
    options: {
      initialValue: 0,
    },
  },
  {
    type: PROPERTY_TYPE.TEXT,
    id: "seed",
    name: "Seed",
    desc: "The same seed always makes the same map. Leave blank for a different map every time.",
    options: {
      initialValue: "",
    },
  },
  {
    type: PROPERTY_TYPE.COMBO,
    id: "randomSource",
    name: "Random source (old)",
    desc: "Leave this on Built-in. Injected is only for projects made with version 1.2 or older.",
    options: {
      initialValue: "internal_seeded",
      items: [
        { internal_seeded: "Built-in" },
        { injected: "Injected" },
      ],
    },
  },
  {
    type: PROPERTY_TYPE.CHECK,
    id: "debugMode",
    name: "Debug mode",
    desc: "Write what the walkers do to the browser console. Mistakes are always shown there in a preview, also without this.",
    options: {
      initialValue: false,
    },
  },
];
