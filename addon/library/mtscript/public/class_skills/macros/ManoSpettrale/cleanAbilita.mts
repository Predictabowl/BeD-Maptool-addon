[h: source = macro.args]

[h, macro(buildClassSkillMacroName("ManoSpettrale","calcBonus")): source]
[h: iBonus = macro.return]
[h: addSpellMod(source,"class_skills/isMacroCheckSpellRange5@lib:it.aldinucci.piero.bed.maptool.ruleset","spellRange",-iBonus)]
[h: addSpellMod(source,"class_skills/isMacroCheckSpellRange5Offensivo@this","spellRange",-iBonus)]

[h:macro.return = ""]