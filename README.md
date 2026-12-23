# Forma

**Think messy. Prompt clearly.**

Forma is a free, open-source AI skill for designers and developers, created by [Riccardo Fala](https://riccardofala.com). Write a rough idea in English, Italian or a mix of both. Get a prompt you can paste into Codex, ChatGPT or Claude. Forma writes the brief and leaves implementation to you.

**Open source under MIT. [Help improve Forma](#help-improve-forma).** If a prompt missed something, I’d love to see the note you started with.

If Forma saves you time, please [support my work on Gumroad](https://rfstudio7.gumroad.com/l/forma). A $5 contribution means a lot to me and helps me keep improving Forma.

**Tested with Codex and Claude Code.** [Compare both original prompts](https://riccardofala.github.io/forma/#demo).

## What Forma includes by default

For a Framer website, Forma asks for an editable Canvas build. If you ask for a code component, it keeps that scope. Visual briefs cover typography, hierarchy, responsive layouts, accessibility and checks on the rendered design. For repeating content, Forma asks the builder to test adding an item without editing the layout.

These instructions live in [SKILL.md](forma/SKILL.md) so they remain available even if a model skips the optional preferences file. Forma writes the brief. The tool building the site still needs to perform the checks.

## Install

[Download the skill ZIP](https://riccardofala.github.io/forma/forma.zip) and unzip it. Copy the entire `forma` folder, including `SKILL.md` and `preferences.md`. Create the parent directories if needed. Back up your preferences before upgrading.

### Codex

1. Copy `forma` to `~/.agents/skills/forma/` for all your projects or `.agents/skills/forma/` inside one project.
2. Start a new Codex chat, type `$forma`, select Forma and add your notes. If it is missing, restart Codex.

### Claude Code

1. Copy `forma` to `~/.claude/skills/forma/` for all your local projects or `.claude/skills/forma/` inside one project.
2. Start a new Claude Code session. For a project installation, start it in that project. Type `/forma` followed by your notes.

## Same note, two prompts

We gave both tools the same note in fresh sessions with the updated Forma skill. Codex (GPT-6.3 Astra) proposed a photographic sequence with a typographic project index. Claude Code (Claude Sonnet 5.5) proposed a series gallery with a combined About and Contact page. Codex also read local preferences. These examples show individual prompts, not completed websites.

**Codex**

```text
$forma photography site in Framer... serif type, old magazine colours, subtle scroll effects. keep it minimal.
```

**Claude Code**

```text
/forma photography site in Framer... serif type, old magazine colours, subtle scroll effects. keep it minimal.
```

[Switch between the two full prompts](https://riccardofala.github.io/forma/#demo) in the Framer example. You can paste the result into your preferred AI tool. Include relevant screenshots or source files again when switching chats.

Edit [preferences.md](forma/preferences.md) to set your preferred language, detail and design conventions. Keep secrets out of this file. Forma uses your selected model. The skill has no separate API or subscription. Your usual model usage limits apply.

## Licence

[MIT](LICENSE). The static landing page is in [docs](docs/index.html).

## Help improve Forma

Found a rough note that Forma misunderstood? [Open an issue](https://github.com/riccardofala/forma/issues/new) with a short, anonymised example, the tool you used and the detail you wanted Forma to keep. Leave out client names, private links and confidential material.

Have a fix? Edit [the skill](forma/SKILL.md) and open a pull request. Include a before and after prompt from the same note, and tell us what you tested in Codex or Claude Code. If the change affects the defaults, check that it still works with a fresh preferences file.
