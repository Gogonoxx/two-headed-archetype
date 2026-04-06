/**
 * Two-Headed Archetype — Foundry VTT Setup Script
 *
 * Run this as a macro in Foundry to create all archetype feats
 * in a dedicated Items folder. The player can then drag them
 * onto their character sheet.
 *
 * Usage: Copy this into a Script Macro and execute it once.
 */

const FOLDER_NAME = "Two-Headed Archetype (Homebrew)";

// Create or find the folder
let folder = game.folders.find(f => f.name === FOLDER_NAME && f.type === "Item");
if (!folder) {
  folder = await Folder.create({ name: FOLDER_NAME, type: "Item", color: "#002664" });
}

const feats = [

  // ==================== DEDICATION ====================
  {
    name: "Two-Headed Dedication",
    type: "feat",
    img: "icons/creatures/abilities/mouth-teeth-long-red.webp",
    system: {
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> A second head has grown from your body through mystical, magical, or monstrous transformation (GM discretion).</p>
<hr />
<p>A second head now sprouts from your shoulders. You gain the following benefits:</p>
<p><strong>Eyes Behind You</strong> You are never @UUID[Compendium.pf2e.conditionitems.Item.Off-Guard] from being flanked.</p>
<p><strong>Dual Awareness</strong> You gain a +1 circumstance bonus to Perception checks to @UUID[Compendium.pf2e.actionspf2e.Item.Seek].</p>
<p><strong>Two Voices</strong> Your second head speaks independently. You can participate in two conversations simultaneously, and you can speak one sentence in a different language as a free action once per round.</p>
<p><strong>Special</strong> You can't select another dedication feat until you have gained two other feats from the Two-Headed archetype.</p>`
      },
      level: { value: 14 },
      prerequisites: { value: [{ value: "A second head has grown from your body" }] },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [
        // +1 circumstance to Perception for Seek
        {
          key: "FlatModifier",
          selector: "perception",
          type: "circumstance",
          value: 1,
          label: "Two-Headed Dedication (Dual Awareness)",
          predicate: ["action:seek"]
        },
        // Anti-flanking: set a roll option that other systems can read
        {
          key: "RollOption",
          domain: "all",
          option: "self:two-headed",
          value: true
        },
        // Immune to off-guard from flanking via AELike
        {
          key: "AELike",
          mode: "override",
          path: "system.attributes.flanking.canFlank",
          value: false,
          predicate: ["origin:flanking"]
        }
      ],
      traits: {
        rarity: "rare",
        value: ["archetype", "dedication"]
      }
    }
  },

  // ==================== LEVEL 16 FEATS ====================

  {
    name: "Hissing Chorus",
    type: "feat",
    img: "icons/magic/sonic/scream-mouth-blue.webp",
    system: {
      actionType: { value: "free" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Trigger</strong> You Cast a Spell with a verbal component.</p>
<p><strong>Frequency</strong> once per 10 minutes</p>
<hr />
<p>Your second head snarls threats and mockeries while the first chants the spell's words. Attempt an Intimidation check to @UUID[Compendium.pf2e.actionspf2e.Item.Demoralize] one creature within 30 feet who can hear you. This doesn't take an action from the spell, and the creature doesn't take the usual −4 penalty for not sharing a language (your second head finds a way).</p>`
      },
      level: { value: 16 },
      prerequisites: { value: [{ value: "Two-Headed Dedication" }] },
      frequency: { max: 1, per: "PT10M" },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [],
      traits: {
        rarity: "common",
        value: ["archetype", "auditory", "concentrate", "emotion", "fear", "mental"]
      }
    }
  },

  {
    name: "Watchful Stride",
    type: "feat",
    img: "icons/skills/movement/feet-winged-sandals-tan.webp",
    system: {
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication</p>
<hr />
<p>You @UUID[Compendium.pf2e.actionspf2e.Item.Stride], and during this movement your second head @UUID[Compendium.pf2e.actionspf2e.Item.Seek]{Seeks}. If you enter an area where Seek could reveal a hidden creature, hazard, or secret door, you automatically attempt a Perception check to notice it.</p>`
      },
      level: { value: 16 },
      prerequisites: { value: [{ value: "Two-Headed Dedication" }] },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [],
      traits: {
        rarity: "common",
        value: ["archetype", "move"]
      }
    }
  },

  {
    name: "Dual Tongue",
    type: "feat",
    img: "icons/skills/social/diplomacy-handshake-yellow.webp",
    system: {
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication</p>
<hr />
<p>Your two heads each master their own languages. You learn two additional languages of your choice, and you can mentally translate between any two languages you know as a free action. When you use Diplomacy to @UUID[Compendium.pf2e.actionspf2e.Item.Gather Information], you can speak with two sources simultaneously; treat this as if you had spent double the time for the purpose of discovering information.</p>`
      },
      level: { value: 16 },
      prerequisites: { value: [{ value: "Two-Headed Dedication" }] },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [],
      traits: {
        rarity: "common",
        value: ["archetype"]
      }
    }
  },

  // ==================== LEVEL 18 FEATS ====================

  {
    name: "Two Minds",
    type: "feat",
    img: "icons/magic/perception/silhouette-stealth-shadow.webp",
    system: {
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication</p>
<hr />
<p>Your minds are permanently separate. You gain a +1 circumstance bonus to Will saves against effects with the <strong>mental</strong> trait that target a single creature.</p>
<p>Additionally, once per day when you would fail (but not critically fail) a Will save against a mental effect that would control your actions (such as <em>@UUID[Compendium.pf2e.spells-srd.Item.Dominate]</em> or <em>@UUID[Compendium.pf2e.conditionitems.Item.Confused]{confusion}</em>), you can use a @UUID[Compendium.pf2e.actionspf2e.Item.React]{reaction} to have your heads argue — attempt the save again and use the better result.</p>`
      },
      level: { value: 18 },
      prerequisites: { value: [{ value: "Two-Headed Dedication" }] },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [
        // +1 circumstance to Will vs mental
        {
          key: "FlatModifier",
          selector: "will",
          type: "circumstance",
          value: 1,
          label: "Two Minds (vs. mental)",
          predicate: ["item:trait:mental"]
        }
      ],
      traits: {
        rarity: "common",
        value: ["archetype"]
      }
    }
  },

  {
    name: "Second Opinion",
    type: "feat",
    img: "icons/skills/social/wave-halt-stop.webp",
    system: {
      actionType: { value: "reaction" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication</p>
<p><strong>Trigger</strong> An ally within 30 feet whom you can see rolls a Recall Knowledge, Perception, Deception, Diplomacy, or Intimidation check.</p>
<p><strong>Frequency</strong> once per 10 minutes</p>
<hr />
<p>Your second head calls out a quick insight or objection. The triggering ally gains a +2 circumstance bonus to that check.</p>`
      },
      level: { value: 18 },
      prerequisites: { value: [{ value: "Two-Headed Dedication" }] },
      frequency: { max: 1, per: "PT10M" },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [],
      traits: {
        rarity: "common",
        value: ["archetype", "concentrate"]
      }
    }
  },

  {
    name: "Coordinated Defense",
    type: "feat",
    img: "icons/magic/defensive/shield-barrier-glowing-blue.webp",
    system: {
      actionType: { value: "reaction" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication</p>
<p><strong>Trigger</strong> A creature you can see attempts to make you @UUID[Compendium.pf2e.conditionitems.Item.Off-Guard] through a non-flanking means (Feint, invisibility, concealment, etc.).</p>
<p><strong>Frequency</strong> once per round</p>
<hr />
<p>Your second head spots the deception. You are not made off-guard by the triggering effect. You can still become off-guard from other sources in the same round.</p>`
      },
      level: { value: 18 },
      prerequisites: { value: [{ value: "Two-Headed Dedication" }] },
      frequency: { max: 1, per: "round" },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [],
      traits: {
        rarity: "common",
        value: ["archetype"]
      }
    }
  },

  // ==================== LEVEL 20 FEATS ====================

  {
    name: "Head Conference",
    type: "feat",
    img: "icons/skills/social/diplomacy-peace-alliance.webp",
    system: {
      actionType: { value: "action" },
      actions: { value: 1 },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication, master in at least one skill</p>
<p><strong>Frequency</strong> once per 10 minutes</p>
<hr />
<p>Your heads confer rapidly. Attempt a @UUID[Compendium.pf2e.actionspf2e.Item.Recall Knowledge] check; you are treated as <strong>trained</strong> in the relevant skill even if untrained, and you can substitute your Wisdom or Charisma modifier for the check's default ability modifier if higher.</p>
<p>On a <strong>critical failure</strong>, your heads argue loudly — you become @UUID[Compendium.pf2e.conditionitems.Item.Off-Guard] until the start of your next turn.</p>`
      },
      level: { value: 20 },
      prerequisites: { value: [
        { value: "Two-Headed Dedication" },
        { value: "master in at least one skill" }
      ]},
      frequency: { max: 1, per: "PT10M" },
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [],
      traits: {
        rarity: "common",
        value: ["archetype", "concentrate"]
      }
    }
  },

  {
    name: "Indomitable Pair",
    type: "feat",
    img: "icons/magic/holy/angel-winged-humanoid-blue.webp",
    system: {
      actionType: { value: "passive" },
      actions: { value: null },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication, Two Minds</p>
<hr />
<p>Your two heads will never betray each other. You become immune to the @UUID[Compendium.pf2e.conditionitems.Item.Confused] condition.</p>
<p>Additionally, when you succeed at a Will save against a mental effect that would control your actions, you critically succeed instead.</p>`
      },
      level: { value: 20 },
      prerequisites: { value: [
        { value: "Two-Headed Dedication" },
        { value: "Two Minds" }
      ]},
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [
        // Immunity to Confused
        {
          key: "IWR",
          mode: "add",
          type: "immunity",
          definition: ["confused"]
        },
        // Success → Critical Success on Will vs mental control
        {
          key: "AdjustDegreeOfSuccess",
          selector: "will",
          adjustment: { success: "one-degree-better" },
          predicate: ["item:trait:mental", "item:trait:incapacitation"]
        }
      ],
      traits: {
        rarity: "common",
        value: ["archetype"]
      }
    }
  },

  {
    name: "Siamese Onslaught",
    type: "feat",
    img: "icons/creatures/abilities/fang-bite-attack-red.webp",
    system: {
      actionType: { value: "action" },
      actions: { value: 2 },
      category: "class",
      description: {
        value: `<p><strong>Prerequisites</strong> Two-Headed Dedication, expert in unarmed attacks OR a bite/jaws attack</p>
<hr />
<p>Both your heads attack. Make a jaws Strike (1d8 piercing damage, agile, finesse, unarmed) with your second head, then make a Strike with a weapon or unarmed attack using your primary head. The jaws Strike is at your current multiple attack penalty, and the primary Strike applies its normal MAP after.</p>
<p>If your primary head's Strike hits, your second head's jaws gain your weapon specialization damage (if any).</p>`
      },
      level: { value: 20 },
      prerequisites: { value: [
        { value: "Two-Headed Dedication" },
        { value: "expert in unarmed attacks OR a bite/jaws attack" }
      ]},
      publication: { license: "ORC", remaster: true, title: "Homebrew — Talis Campaign" },
      rules: [
        // Grant a Jaws unarmed strike
        {
          key: "Strike",
          category: "unarmed",
          damage: { base: { damageType: "piercing", dice: 1, die: "d8" } },
          group: "brawling",
          label: "Jaws (Second Head)",
          range: null,
          traits: ["agile", "finesse", "unarmed"]
        }
      ],
      traits: {
        rarity: "common",
        value: ["archetype", "flourish"]
      }
    }
  }
];

// Create all feats
const created = await Item.createDocuments(
  feats.map(f => ({ ...f, folder: folder.id }))
);

ui.notifications.info(`Two-Headed Archetype: ${created.length} feats created in folder "${FOLDER_NAME}"`);
console.log("Two-Headed Archetype feats created:", created.map(f => f.name));
