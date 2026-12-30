# Advanced Drunken Walkers Guide

Advanced Drunken Walkers makes random maps for your Construct 3 game: caves, corridors, rivers, islands and whole levels. It also picks good places for coins, enemies, chests and exits. You draw the map with a Tilemap or with your own objects, so it always has the look of your game.

The quickest way to learn it is to open [Advanced Drunken Walkers Example.c3p](examples/Advanced%20Drunken%20Walkers%20Example.c3p). It has ten small scenes, and each scene has its own short event sheet. This guide names the scene that shows a feature.

Do you have a project made with version 1.2 or older? It keeps working, see [Updating from 1.2](#13-updating-from-12).

## Table of Contents

1. [How It Works](#1-how-it-works)
2. [Your First Cave](#2-your-first-cave)
3. [Properties](#3-properties)
4. [The Grid](#4-the-grid)
5. [Walkers](#5-walkers)
6. [Drawing the Map](#6-drawing-the-map)
7. [Walls and Wider Paths](#7-walls-and-wider-paths)
8. [Coins, Enemies and Exits](#8-coins-enemies-and-exits)
9. [Seeds](#9-seeds)
10. [Watching the Map Being Made](#10-watching-the-map-being-made)
11. [Recipes](#11-recipes)
12. [Saving and Scripting](#12-saving-and-scripting)
13. [Updating from 1.2](#13-updating-from-12)
14. [Tips and Common Mistakes](#14-tips-and-common-mistakes)

All actions, conditions and expressions are listed in the [README](README.md).

---

## 1. How It Works

A **drunken walker** starts somewhere and takes random steps. Every place it visits becomes floor. After a few hundred steps you have a cave, and because it is one walk, every part of it is connected.

There are always three parts:

1. **Add walkers.** Say where they start and what shape they dig.
2. **Run walkers.** The whole map is made at once.
3. **Draw the map** in *On generation complete*.

| Word | Meaning |
| --- | --- |
| **Grid** | The map, made of rows and columns of cells. The first cell is 0, 0. |
| **Cell value** | A whole number in every cell. You choose what it means, such as 0 for rock, 1 for floor and 2 for wall. |
| **Walker** | Something that walks over the grid and changes the cells it visits. |
| **Walker ID** | The name of a walker, such as `"cave"`. The player never sees it. |
| **Mark** | A cell that is remembered with a tag, such as `"coin"`, so that you can create an object there. |
| **Tag** | A word that puts walkers or marks in a group. |
| **Seed** | A text. The same seed always makes the same map. |

---

## 2. Your First Cave

*Example scene: First Cave*

1. **Install the addon.** In Construct, open *Menu > View > Addon manager*, choose *Install new addon* and pick the `.c3addon` file. Restart Construct if it asks.
2. **Add the object.** Insert *Advanced Drunken Walkers* in your layout. In this guide it is named `Walkers`.
3. **Add a Tilemap.** Give it the size of your map. In this guide it is named `MapTiles`, and tile 1 is floor.
4. **Add these events:**

```
Event: System: On start of layout
  Action: Walkers: Create grid from tilemap -> MapTiles
  Action: Walkers: Add walker -> "cave", cave, Self.GridWidth / 2, Self.GridHeight / 2, "", 1
  Action: Walkers: Run walkers -> ""

Event: Walkers: On generation complete ""
  Action: Walkers: Draw cells to tilemap -> 1, MapTiles, 1
```

Preview the layout. You get another cave every time.

**How to read the examples:** an action is written as its name, an arrow, and what to fill in, in the order of the dialog. Words without quotes, such as `cave`, are choices from a dropdown. A *Sub-event* belongs to the event above it.

---

## 3. Properties

| Property | Default | Meaning |
| --- | --- | --- |
| **Grid width**, **Grid height** | 64 | How many cells the map has. The grid is made when the layout starts. |
| **Max grid size** | 2048 | The biggest width or height allowed, to protect your game from a mistake in an expression. |
| **Cell size** | 32 | The size of one cell in pixels. |
| **Grid X**, **Grid Y** | 0 | Where the top left corner of the grid is in the layout. |
| **Empty value** | 0 | The value of every cell in a new grid. |
| **Seed** | *(blank)* | The seed of the first map. Blank makes a different map every time. |
| **Random source (old)** | Built-in | Leave this on *Built-in*. |
| **Debug mode** | Off | Writes what the walkers do to the browser console. |

*Create grid from tilemap* sets the size, the cell size and the position for you. Without a Tilemap, set them here once and you do not need an action for the grid.

---

## 4. The Grid

- **Create grid from tilemap** starts again with an empty grid that fits a Tilemap. It also removes all walkers and marks, so it is the first action of a new map.
- **Create grid** does the same with a width and a height. -1 uses the property.
- **Fill grid** gives every cell one value, but keeps the walkers and the marks.
- **Set cell** changes one cell.

Cells and places in the layout are different numbers. These expressions change one into the other:

| Expression | Use it for |
| --- | --- |
| `Walkers.CellToLayoutX(x)`, `Walkers.CellToLayoutY(y)` | Put an object in the middle of a cell. |
| `Walkers.LayoutToCellX(x)`, `Walkers.LayoutToCellY(y)` | Find the cell under the mouse or the player. |

To see what is in a cell, use *Cell has value*, `CellValue(x, y)` or `NeighbourCount(x, y, value)`. The *Sprites* scene shows the value of the cell you click.

---

## 5. Walkers

### Ready-made shapes

*Example scene: Shapes*

*Add walker* has six shapes:

| Shape | Looks like | Tip |
| --- | --- | --- |
| **cave** | A round, messy cave | Good for most maps. |
| **corridors** | Long, straight tunnels with corners | Add walls with *Outline cells*. |
| **river** | A path that is 2 cells wide and goes in 3 directions | Give it its own cell value and draw it as water. |
| **ore vein** | A thin, bumpy line that goes down | Start it at the top. |
| **lightning** | A short line that goes down | Start it at the top. |
| **round room** | A small open area | Use it for rooms, lakes and forests. |

### Your own shape

*Example scene: Settings*

*Add custom walker* asks for the most important settings. Change the others with *Set walker setting*, after you add the walker and before you run it. This also works on the ready-made shapes.

| Setting | Meaning |
| --- | --- |
| **steps** | How far it walks. If the walker is done, it can walk this many steps more. |
| **directions** | 1 to 8. With 4 it goes right, down, left and up. 8 adds the diagonals. |
| **max turn** | The biggest turn in one step, in degrees. 45 makes smooth curves, and 180 can go anywhere. |
| **turn chance** | The chance to turn in each step, 0 to 1. A low number makes long, straight tunnels. |
| **start angle** | The angle of the first direction. 0 is right, and 90 is down. |
| **brush size** | How many cells wide and high it digs. |
| **tunnel width**, **tunnel length per step** | The same, but across and along the direction it walks. |
| **cell value** | The value it writes. |

*Set walker direction chances* makes a walker prefer some directions. The first number is the start angle, and the others go clockwise. With 4 directions, `"3,1,1,1"` goes right three times as often as down, left or up.

### Several walkers

*Example scene: Layers*

You can add as many walkers as you like. Each one needs its own ID.

*Run walkers* has a **Tag or ID**:

- Blank runs all walkers.
- An ID runs one walker.
- A tag runs a group. *On generation complete* with the same tag then triggers for this group.

Use tags to make a map in steps, such as first the land and then the lakes:

```
Event: System: On start of layout
  Action: Walkers: Create grid from tilemap -> MapTiles
  Action: Walkers: Add walker -> "island", cave, Self.GridWidth / 2, Self.GridHeight / 2, "land", 5
  Action: Walkers: Add walker -> "lake", round room, Self.GridWidth / 2, Self.GridHeight / 2, "details", 3
  Action: Walkers: Run walkers -> "land"

Event: Walkers: On generation complete "land"
  Action: Walkers: Outline cells -> 5, 4
  Action: Walkers: Run walkers -> "details"
```

The beach (4) goes around the land (5) only, because the lake (3) does not exist yet.

---

## 6. Drawing the Map

### With a Tilemap

*Draw cells to tilemap* draws one value. Use it once for each value:

```
Event: Walkers: On generation complete ""
  Action: Walkers: Draw cells to tilemap -> 0, MapTiles, -1
  Action: Walkers: Draw cells to tilemap -> 1, MapTiles, 1
  Action: Walkers: Draw cells to tilemap -> 2, MapTiles, 2
```

Tile -1 erases. The first action clears the old map when you make a new one in the same layout.

### With any object

*Example scene: Sprites*

*For each cell* repeats the event for every cell with a value. `CurLayoutX` and `CurLayoutY` are the middle of the cell:

```
Event: Walkers: On generation complete ""
       Walkers: For each cell with value 1
  Action: System: Create object FloorBlock on layer "Main" at (Walkers.CurLayoutX, Walkers.CurLayoutY)
```

### The Cur expressions

`CurX`, `CurY`, `CurValue`, `CurTag`, `CurLayoutX` and `CurLayoutY` are about the current cell. They work in *For each cell*, *For each mark* and all triggers of the addon.

---

## 7. Walls and Wider Paths

*Example scene: Walls*

- **Grow cells** makes an area bigger on all sides. Use it to make tunnels wider, or before you place objects, to make room.
- **Outline cells** changes the empty cells around an area. Use it for walls, beaches and fences. It only changes cells with the *Empty value*.

```
Event: Walkers: On generation complete ""
  Action: Walkers: Grow cells -> 1, 1
  Action: Walkers: Outline cells -> 1, 2
  Action: Walkers: Draw cells to tilemap -> 1, MapTiles, 1
  Action: Walkers: Draw cells to tilemap -> 2, MapTiles, 2
```

There are no cells outside the grid, so a floor at the edge of the map has no wall there. The *Shooter* scene has solid sprites around the map for this.

---

## 8. Coins, Enemies and Exits

*Example scene: Coins*

First choose the places, which are called **marks**. Then create the objects.

| Action | Where the marks go |
| --- | --- |
| **Scatter marks**, *anywhere* | On random cells |
| **Scatter marks**, *in open areas* | On cells with floor on all sides. Good for enemies. |
| **Scatter marks**, *next to walls* | On cells next to something else. Good for torches and chests. |
| **Place marks along path** | On the path of a walker. Good for coins. |

**Spacing** is the smallest distance between two marks with the same tag.

```
Event: Walkers: On generation complete ""
  Action: Walkers: Scatter marks -> "enemy", 5, 1, in open areas, 3
  Action: Walkers: Create objects at marks -> "enemy", Enemy, "Main"
```

**The exit.** *On walker finished* triggers at the end of a walk. The start and the end are always connected:

```
Event: Walkers: On walker "cave" finished
  Action: System: Create object Exit on layer "Main" at (Walkers.CurLayoutX, Walkers.CurLayoutY)
```

**One thing in each cell.** Marks with different tags can be in the same cell. To stop that, give every marked cell another value. *Scatter marks* only uses cells with the value you choose, so it skips them:

```
Event: Walkers: On "" mark placed
  Action: Walkers: Set cell -> Walkers.CurX, Walkers.CurY, 9
```

Draw the map before you place the marks, because the cells change.

**More control.** Use *For each mark* in place of *Create objects at marks* when you want to check something first, such as the distance to the player.

---

## 9. Seeds

*Example scene: Seeds*

*Set seed* goes before *Run walkers*. The same seed always makes the same map, with the same marks.

- **Levels:** use `"Level 1"`, `"Level 2"` and so on.
- **Daily map:** use the date of today as text.
- **Share a map:** show `Walkers.CurrentSeed` to the player, and let friends type it in.
- **A new random map:** use a blank seed.

The order of your actions matters too. If you add another walker or other marks later, the old seeds can make different maps.

---

## 10. Watching the Map Being Made

*Example scene: Watch*

Use *Step walkers* in place of *Run walkers*. It walks only a few steps each time:

```
Event: System: Every 0.03 seconds
  Action: Walkers: Step walkers -> "", 1

Event: Walkers: On cell changed
  Action: MapTiles: Set tile at (Walkers.CurX, Walkers.CurY) to Walkers.CurValue
```

*On walker stepped* triggers after each step, so you can move a sprite with the walker. *On generation complete* triggers once, when the last walker is done.

---

## 11. Recipes

### A level like in Nuclear Throne

*Example scene: Shooter*

One walker digs a main path, and small walkers dig rooms along it. Marks are the spawn points for enemies, chests, ammo and the portal, and they also place the decoration.

**1. The shape**

```
Event: System: On start of layout
  Action: Walkers: Create grid from tilemap -> FloorTiles
  Action: Walkers: Add custom walker -> "main", 14, 16, 140, 4, 90, "", 1
  Action: Walkers: Set walker setting -> "main", brush size, 2
  Action: Walkers: Set walker direction chances -> "main", "4,3,2,3"
  Action: Walkers: Run walkers -> "main"
  Action: Walkers: Place marks along path -> "main", "room", 16, 1, 5
  Action: Walkers: Add walker -> "start", round room, 14, 16, "rooms", 1
  Sub-event: Walkers: For each "room" mark
    Action: Walkers: Add walker -> "room " & Walkers.CurX & "," & Walkers.CurY, round room, Walkers.CurX, Walkers.CurY, "rooms", 1
    Action: Walkers: Set walker setting -> "room " & Walkers.CurX & "," & Walkers.CurY, steps, 10
  Sub-event: (blank)
    Action: Walkers: Run walkers -> "rooms"
```

**2. Draw, spawn points and decoration**

```
Event: Walkers: On generation complete "rooms"
  // Draw
  Action: Walkers: Outline cells -> 1, 2
  Action: Walkers: Draw cells to tilemap -> 1, FloorTiles, 0
  Action: Walkers: Draw cells to tilemap -> 0, WallTiles, 0
  Action: Walkers: Draw cells to tilemap -> 2, WallTiles, 0
  Action: Walkers: Draw cells to tilemap -> 2, WallFronts, 0
  // The player starts here, so this cell is taken
  Action: Walkers: Set cell -> 14, 16, 9
  // Spawn points
  Action: Walkers: Place marks along path -> "main", "portal", 140, 1, 0
  Action: Walkers: Place marks along path -> "main", "ammo", 30, 1, 6
  Action: Walkers: Scatter marks -> "chest", 3, 1, next to walls, 8
  Action: Walkers: Scatter marks -> "enemy", 12, 1, in open areas, 2
  // Decoration
  Action: Walkers: Scatter marks -> "crystal", 6, 1, next to walls, 4
  Action: Walkers: Scatter marks -> "grass", 50, 1, anywhere, 1
  // Create the objects
  Action: Walkers: Create objects at marks -> "grass", Grass, "Floor"
  Action: Walkers: Create objects at marks -> "chest", Chest, "Main"
  // ... and the same for the other tags, except "enemy"
  Action: System: Create object Player on layer "Main" at (Walkers.CellToLayoutX(14), Walkers.CellToLayoutY(16))
```

**3. A safe start.** This is a sub-event of part 2. Enemies are only created more than 7 cells from the player:

```
  Sub-event: Walkers: For each "enemy" mark
             System: distance(Walkers.CurX, Walkers.CurY, 14, 16) > 7
    Action: System: Create object Monster on layer "Main" at (Walkers.CurLayoutX, Walkers.CurLayoutY)
```

The scene also uses *One thing in each cell* from [Coins, Enemies and Exits](#8-coins-enemies-and-exits).

**How the walls look high:** *WallFronts* is a second Tilemap with bricks. It is placed 32 pixels lower than *WallTiles* and behind it, so you only see bricks below a wall. Only *WallTiles* has the Solid behavior.

Things to change:

- **Longer levels:** more steps for `"main"`, and the same number for the `"portal"` mark.
- **More rooms:** a smaller number than 16 for the `"room"` marks.
- **Bigger rooms:** more than 10 steps for the room walkers.
- **More enemies or decoration:** a higher count in *Scatter marks*.

### An island

*Example scene: Layers.* A cave walker with 700 steps and brush size 3 makes the land. *Outline cells* makes the beach, and *round room* makes a lake.

### A maze of corridors with walls

Use the shape *corridors*, then *Grow cells* once and *Outline cells*.

### A bigger cave

Add a walker with the shape *cave*, and set its *steps* to 1500. Or add two or three walkers that start in the same cell, so that their caves are connected.

---

## 12. Saving and Scripting

**Saving.** The System actions *Save* and *Load* also save the grid, the walkers, the marks and the seed. Savegames of version 1.2 still load.

**Scripting.** Every action can be called from JavaScript. The names are the IDs of the actions, so they did not change in version 1.3, and *Add walker* is `AddWalkerFromPreset`. Dropdowns are numbers, and the first choice is 0.

```js
const walkers = runtime.objects.Walkers.getFirstInstance();
walkers.SetSeed("Level 1");
walkers.AddWalkerFromPreset("cave", 0, 32, 32, "", 1);
walkers.RunAllWalkers("");
```

---

## 13. Updating from 1.2

**You do not have to change anything.** Everything from version 1.2 still works in your project, and the same seed still makes the same map. The old versions below are hidden when you add new events, because something simpler replaces them.

| Version 1.2 | Now |
| --- | --- |
| Run walker, Run walkers by tag | Run walkers, with an ID or a tag |
| On walkers by tag complete | On generation complete, with the tag |
| Set walker steps, turn chance, brush size, dig size, start angle, carve value | Set walker setting |
| Define walker | Add custom walker, then Set walker setting |
| Inject random, Set random source | Set seed |
| GetCellXByIndex, GetCellYByIndex | For each cell, with CurX and CurY |
| GetMarkXByIndex, GetMarkYByIndex | For each mark, with CurX and CurY |
| CarvedX, WalkerX, MarkX *(and Y)* | CurX, CurY |
| CarvedValue | CurValue |
| WalkerTag, MarkTag | CurTag |
| LayoutToX, LayoutToY | LayoutToCellX, LayoutToCellY |

These only have a new name:

| Version 1.2 | Now |
| --- | --- |
| Add walker | Add custom walker |
| Add walker from preset | Add walker |
| Run all walkers | Run walkers |
| Step walker | Step walkers |
| Dilate cells | Grow cells |
| Clear grid | Fill grid |
| Set origin | Set grid position |
| Drop marks along walk | Place marks along path |
| Set walker direction weights | Set walker direction chances |
| On cell carved | On cell changed |

---

## 14. Tips and Common Mistakes

- **Nothing happens?** Open the browser console (F12) while previewing. Mistakes, such as a wrong walker ID, are reported there.
- **The map is empty?** *Add walker* does not walk yet. Use *Run walkers* after it.
- **The walkers are gone?** *Create grid* and *Create grid from tilemap* remove them. Use them first, and add the walkers after.
- **The map is in the wrong place?** Use *Create grid from tilemap*, or give *Cell size*, *Grid X* and *Grid Y* the values of your Tilemap.
- **The old map is still visible?** Draw the empty value with tile -1 first.
- **Always the same map?** The *Seed* property is not blank, or you use *Set seed* with the same text.
- **Fewer coins than you asked for?** There was no room. Use a smaller spacing, or more steps for the walker.
- **A walker is missing?** Two walkers with the same ID replace each other. Give each one its own ID.
- **A quick look without art?** Set a Text object to `Walkers.AsText(".#")`.
- **The game stops for a moment?** On a very big map, use *For each cell* in *On generation complete* and not *On cell changed*.
