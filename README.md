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

## Blind architecture comparison

[Compare both live designs before revealing the order](https://riccardofala.github.io/forma/#compare-builds). Each page load assigns A and B at random. Open either site to explore the galleries.

Claude Sonnet 5.5 built both homepages in separate tool-free sessions with the same [instructions](docs/study/space/conditions.txt) and eight photographs. One session received the [rough note](docs/study/space/note.txt). The other received the [brief](docs/study/space/brief.txt) generated from that note and the shared constraints using Forma’s published instructions and preferences. After a timeout, both build sessions were restarted with the same request for compact code. The brief was generated before that length request. This is one pair of outputs. Results vary.

[Obscura](https://riccardofala.github.io/forma/#obscura) is a separate gallery demonstration with its own prompt and silent video.

## First Light comparison

Open [the direct version](https://riccardofala.github.io/forma/study/field/before.html) and [the Forma version](https://riccardofala.github.io/forma/study/field/after.html) separately.

Both builds used Claude Sonnet 5.5 in isolated, tool-free sessions. The same [HTML requirements and four assets](docs/study/field/conditions.txt) were supplied to both. One received the [original note](docs/study/field/note.txt), the other the [expanded brief](docs/study/field/brief.txt) generated using the published skill instructions and preferences plus those project constraints. An earlier development brief suggested eight plates, so we revised the inventory guidance before the final run. The builds were captured with reduced motion at the same viewport sizes. Model outputs vary. This pair illustrates different choices and cannot establish which approach wins in general.

The photographer is fictional. Photography from Unsplash, subject to the [Unsplash licence](https://unsplash.com/license), is separate from the MIT skill licence. [Ridge](https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05), [woods](https://images.unsplash.com/photo-1441974231531-c6227db76b6e), [dawn](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8), [lake](https://images.unsplash.com/photo-1470770841072-f978cf4d019e).
