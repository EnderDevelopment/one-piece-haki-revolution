# OnePieceHakiRevolution - Conqueror's Haki Add-on for Minecraft Bedrock

OnePieceHakiRevolution is a Minecraft Bedrock add-on that brings the Conqueror's Haki to life with custom visuals, particle effects, animations and textures. It adds two creative-mode items: a Haki Burst item that unleashes a devastating shockwave with expanding lightning rings that knock back and stun weak mobs, and a Haki Rope Coil item that lets you lash a custom animated rope around a mob and bind it in place, inspired by the legendary giant-robot rope scene. Everything is driven by custom scripting, custom particle effects and a fully custom rope entity geometry.

## Install

1. Download the add-on as a `.mcaddon` file (or two folders: a behavior pack `ConquerorsHaki_BP` and a resource pack `ConquerorsHaki_RP`).
2. Open the `.mcaddon` file with Minecraft Bedrock Edition (double-click on Windows, open with Minecraft on mobile). It installs both packs automatically.
3. Create or edit a world and activate both the "Conqueror's Haki BP" behavior pack and the "Conqueror's Haki RP" resource pack on that world.
4. Enable the experiment / Beta APIs toggle for the world if your game version requires it, since the add-on uses the script API (`@minecraft/server`).
5. Requires Minecraft Bedrock Edition 1.21.0 or newer (manifests target engine version 1.26.40 and format versions 1.21.0 / 1.21.30).

## Use

1. Enter your world in Creative mode.
2. Open the creative inventory and search for "Haki". You will find two items:
   - Conqueror's Haki Burst
   - Haki Rope Coil
3. **Conqueror's Haki Burst**: hold the item and use (right-click / long-press) to unleash the burst. A purple shockwave and expanding lightning crackle rings erupt around you within a 9-block radius. Weak mobs (roughly 20 max health or less) are knocked back, slowed and weakened for a few seconds; tougher mobs only flinch slightly. The item has a 5-second cooldown and a glowing enchanted look.
4. **Haki Rope Coil**: look at any mob within 16 blocks and use the item. A custom rope entity with its own geometry, idle spin animation and textures spawns on the target and follows it while it is bound. The target is slowed and weakened for 8 seconds (heavy mobs like iron golems or the wither also briefly levitate). When the binding ends, the rope snaps with a purple particle burst. The item has a 4-second cooldown.
5. If no valid target is in sight when using the rope, an action bar message tells you so.

Note: the pack references three PNG textures (two item icons and the 32x32 rope entity texture) that must be present in the resource pack's `textures/items/` and `textures/entity/` folders; everything else (models, animations, particles, scripts) is included.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/41406501-0c06-4a65-909c-fc8617cf14c5?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=41406501-0c06-4a65-909c-fc8617cf14c5
