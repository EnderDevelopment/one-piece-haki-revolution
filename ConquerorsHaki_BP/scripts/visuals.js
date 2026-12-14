import { system } from "@minecraft/server";

const RINGS = [
  { radius: 2, delay: 0 },
  { radius: 5, delay: 2 },
  { radius: 8, delay: 4 }
];

export function spawnBurstVisuals(dimension, center) {
  for (const ring of RINGS) {
    system.runTimeout(() => {
      try {
        dimension.spawnParticle("haki:shockwave", center);
        dimension.spawnParticle("haki:lightning", {
          x: center.x, y: center.y + 1.2, z: center.z
        });
      } catch {}
      // Lightning ring of dashes around the player
      const points = 12;
      for (let i = 0; i < points; i++) {
        const angle = (Math.PI * 2 * i) / points;
        try {
          dimension.spawnParticle("haki:crackle", {
            x: center.x + Math.cos(angle) * ring.radius,
            y: center.y + 0.4,
            z: center.z + Math.sin(angle) * ring.radius
          });
        } catch {}
      }
    }, ring.delay);
  }
}
