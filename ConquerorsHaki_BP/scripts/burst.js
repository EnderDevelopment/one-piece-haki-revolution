import { world } from "@minecraft/server";
import { spawnBurstVisuals } from "./visuals.js";

const BURST_RADIUS = 9;
const KNOCKBACK = 2.4;

export function unleashBurst(player) {
  const dimension = player.dimension;
  const center = player.location;
  spawnBurstVisuals(dimension, center);

  const mobs = dimension.getEntities({
    location: center,
    maxDistance: BURST_RADIUS,
    excludeTypes: ["minecraft:player", "haki:rope_binding"]
  });

  let stunned = 0;
  for (const mob of mobs) {
    // Knock weak mobs (low max health) back and stun them briefly
    const weak = (mob.getComponent("minecraft:health")?.effectiveMax ?? 20) <= 20;
    const dir = vectorBetween(center, mob.location);
    try {
      mob.applyKnockback(dir.x, dir.z, weak ? KNOCKBACK : 0.5, weak ? 0.6 : 0.1);
    } catch {
      // Some entities cannot be knocked back; skip
    }
    if (weak) {
      try { mob.addEffect("slowness", 100, { amplifier: 5, showParticles: true }); } catch {}
      try { mob.addEffect("weakness", 100, { amplifier: 2, showParticles: true }); } catch {}
      stunned++;
    }
  }

  player.onScreenDisplay.setTitle("haki.burst");
  if (stunned > 0) {
    world.sendMessage(`The Conqueror's will bent ${stunned} will(s) to its knees.`);
  }
}

function vectorBetween(from, to) {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  const len = Math.sqrt(dx * dx + dz * dz) || 1;
  return { x: dx / len, z: dz / len };
}
