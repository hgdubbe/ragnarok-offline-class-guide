# Class Guide

**Mod browser and install folder:** `eG-Class-Guide-plus`. If upgrading from `class-guide`, remove that old folder from the active mods directory before installing.

Copy the source files into `state/mods/eG-Class-Guide-plus` with `mod.json` directly inside. Enable **eG-Class-Guide-plus** under **Settings → Mods**. In-game, open Escape > Class Guide. The guide is tailored to pre-renewal play and the installed level-175 class mods.

## Companion guidance

Choose **Companion Party Overhaul** in the Build menu and lock the job you want to reach. It is the default for new selections where available. To switch an existing lock, unlock it first. The guide never spends points.

The locked job sets the stat order. The current job determines which skills to learn. For example, an Archer aiming for Hunter works toward DEX 40 and learns Double Strafe before Arrow Shower. After the final stat target, the guide estimates completed rounds from your current stats and continues toward the server caps.

The bundled data comes from [Companion Party Overhaul 3.17.0](https://github.com/AlwaysGH/companion-party-overhaul/releases/tag/v3.17.0). No companion installation is required. The stat steps follow `npc/companion_growth.txt`. The party-role rules in `db/when/party_roles/population_strategy.yml` describe combat casts. Class Guide chooses player skill ranks and learning order using pre-renewal prerequisites, then continues with the original build. Jobs without mapped casts keep their original skill plan. Modded jobs without growth tables keep their original builds.

## Other builds

Build priorities are original summaries based on iRO Wiki Classic, Adventurer Guide, and the local Ragnarok Offline endgame mods. The level caps shown for endgame skills are checked against the installed skill trees. Links are included in each build.

- https://irowiki.org/classic/Classes
- https://github.com/rhewid/adventurer-guide
- https://github.com/BlaXun/ro-endgame-classes

## Playtest

Ragnarok Offline 1.8.5 on a separate local character. The locked Novice build survived reopening the game and showed the next stat and skill.

In the separate test world, claiming a quest XP reward advanced the character from Base 2 / Job 1 to Base 3 / Job 2. The guide opened on its own when the quest dialogue closed and showed the updated stat and skill points. The quest NPC was used only in the test world.
