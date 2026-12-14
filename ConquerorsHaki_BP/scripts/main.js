import { world, system } from "@minecraft/server";
import { unleashBurst } from "./burst.js";
import { throwRope } from "./rope.js";

const HAKI_BURST_ITEM = "haki:conquerors_haki";
const ROPE_COIL_ITEM = "haki:haki_rope_coil";

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (!player) return;
  const id = event.itemStack?.typeId;
  if (id === HAKI_BURST_ITEM) {
    system.run(() => unleashBurst(player));
  } else if (id === ROPE_COIL_ITEM) {
    system.run(() => throwRope(player));
  }
});

world.afterEvents.worldInitialize.subscribe(() => {
  world.sendMessage("Conqueror's Haki add-on loaded.");
});
