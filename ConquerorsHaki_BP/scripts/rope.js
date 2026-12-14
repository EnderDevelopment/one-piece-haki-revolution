import { world, system } from "@minecraft/server";

const ROPE_ENTITY = "haki:rope_binding";
const ROPE_DURATION_TICKS = 160;
const activeRopes = [];

export function throwRope(player) {
  const view = player.getViewDirection();
  const origin = {
    x: player.location.x + view.x * 2,
    y: player.location.y + 1.5,
    z: player.location.z + view.z * 2
  };

  const hit = player.getEntitiesFromViewDirection({ maxDistance: 16 })[0];
  const target = hit?.entity;
  if (!target || target.typeId === "minecraft:player") {
    player.onScreenDisplay.setActionBar("No valid target in sight.");
    return;
  }

  const rope = player.dimension.spawnEntity(ROPE_ENTITY, target.location);
  try { rope.nameTag = "Haki Rope"; } catch {}
  target.clearVelocity();
  try { target.addEffect("slowness", ROPE_DURATION_TICKS, { amplifier: 6, showParticles: false }); } catch {}
  try { target.addEffect("weakness", ROPE_DURATION_TICKS, { amplifier: 3, showParticles: false }); } catch {}
  if (target.typeId === "minecraft:iron_golem" || target.typeId === "minecraft:wither") {
    try { target.addEffect("levitation", 40, { amplifier: 0, showParticles: true }); } catch {}
  }

  activeRopes.push({ rope, target, ticks: ROPE_DURATION_TICKS });
  player.onScreenDisplay.setActionBar("Haki rope lashed around the target!");
}

system.runInterval(() => {
  for (let i = activeRopes.length - 1; i >= 0; i--) {
    const r = activeRopes[i];
    r.ticks--;
    // Keep the rope model glued to the bound target
    if (r.target?.isValid) {
      try { r.rope.teleport(r.target.location, { dimension: r.target.dimension }); } catch {}
    }
    if (r.ticks <= 0 || !r.rope.isValid || !r.target?.isValid) {
      if (r.rope.isValid) {
        r.rope.dimension.spawnParticle("haki:rope_snap", r.rope.location);
        r.rope.remove();
      }
      activeRopes.splice(i, 1);
    }
  }
}, 1);
