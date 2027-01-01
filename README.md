# Forma

**Think messy. Prompt clearly.**

Forma is a free, open-source AI skill for designers and developers, created by [Riccardo Fala](https://riccardofala.com). Write a rough idea in any language your model understands, or mix languages. Get a prompt you can paste into Codex, ChatGPT or Claude. Forma writes a brief by default. The optional motion build mode can also render a video with optional original music and sound effects.

For ambitious sites, Forma writes a detailed creative brief and walks through the experience from a visitor’s perspective. In a photography portfolio, that means considering how someone explores the work, finds a photograph again and returns without losing their place. A small fix gets two short sentences covering the change and how to check it.

## Explore, build and audit

Use `$forma` in Codex or `/forma` in Claude Code. Plain notes still produce a detailed brief.

- `$forma explore` compares three creative directions and recommends one.
- `$forma build:` followed by a brief asks the agent to implement and inspect a working result with the tools available.
- `$forma audit` inspects a page without editing it. The optional browser check flags issues to verify visually. It cannot certify accessibility.

## Design review

Attach a screenshot or share an accessible page. Try `$forma review Can visitors find the next project on mobile?` in Codex or `/forma review` in Claude Code. Forma identifies what works, prioritises up to three issues and suggests one change to try first.

The [art direction guide](forma/references/art-direction.md) helps Forma turn the material you supply into decisions about composition, typography, motion and navigation.

## Motion

[Watch Obscura and CMS Lightbox Gallery](https://forma.riccardofala.com/#motion), two silent 20-second promos made with Forma. Forma is free. Rendering requires your footage and a host with access to local video tools such as FFmpeg.

- `$forma motion 20s Contra promo for my gallery, silent` returns a production prompt with a timed shot list.
- `$forma motion build 20s Contra promo for my gallery, silent` renders the film using available source material and local video tools. Include the asset paths and style references. Publishing is separate.
- `$forma motion build with sound Make a 20-second promo from this screen recording. Add a soft click as the gallery opens and bring in a house beat when the grid appears.` requests a film with original instrumental music and sound effects.

Sound requires access to audio generation. If it’s unavailable, Forma supplies timed audio cues. You can also request music only or effects only.

The footage guides the edit. In the CMS Lightbox film, the opening staircase photograph shrinks into its place in the grid. The real gallery interaction opens it again. Build mode checks the cut at phone size and revises the weakest transition before export.

In Claude Code start with `/forma motion`, `/forma motion build` or `/forma motion build with sound`. The default export is silent.

**Open source under MIT. [Help improve Forma](#help-improve-forma).** If a prompt missed something, I’d love to see the note you started with.

If Forma saves you time, please [support my work on Gumroad](https://rfstudio7.gumroad.com/l/forma). A $5 contribution means a lot to me and helps me keep improving Forma.

**Tested with Codex and Claude Code.** [Compare both original prompts](https://forma.riccardofala.com/#demo).

## What Forma includes by default

For a Framer website, Forma asks for an editable Canvas build. If you ask for a code component, it keeps that scope. Forma also has specific rules for Webflow (CMS, client editing and staging), Lovable (small build steps, data access and privacy) and Figma (variables, components and clickable flows). Visual briefs cover typography, hierarchy, responsive layouts, accessibility and checks on the rendered design. For repeating content, Forma asks the builder to test adding an item without editing the layout.

The [main skill](forma/SKILL.md) loads [specialist guides](forma/references) as needed. Keep the folder together when installing. For a working prototype, ask Forma to build it now. The build guide starts with a usable page, then adds motion and checks the result when browser tools are available.

## Install

### Claude Code plugin

In Claude Code 2.1.275 or later, paste this command directly into the chat.

```text
/plugin install forma --marketplace riccardofala/forma
```

Run `/reload-plugins`, then try `/forma:forma photography site, floating images, like walking through an exhibition`. Use `/forma:forma` in place of `/forma` for all examples. The plugin and manual install use the same skill. Choose one.

For older versions, run `/plugin marketplace add riccardofala/forma` then `/plugin install forma@rfstudio` and restart Claude Code.

### Manual installation

[Download the skill ZIP](https://forma.riccardofala.com/forma.zip) and unzip it. Copy the entire `forma` folder, including `SKILL.md`, `preferences.md` and the `references` folder. Create the parent directories if needed. Back up your preferences before upgrading.

### Codex

1. Copy `forma` to `~/.agents/skills/forma/` for all your projects or `.agents/skills/forma/` inside one project.
2. Start a new Codex chat, type `$forma`, select Forma and add your notes. If it is missing, restart Codex.

### Claude Code (manual)

1. Copy `forma` to `~/.claude/skills/forma/` for all your local projects or `.claude/skills/forma/` inside one project.
2. Start a new Claude Code session. For a project installation, start it in that project. Type `/forma` followed by your notes.

### Claude chat

[Download the Claude skill](https://forma.riccardofala.com/forma-claude.zip). Keep it zipped and upload it as a personal skill in [Claude Plugins](https://claude.ai/plugins). For example, attach a screenshot and ask Claude to use Forma to review it. Film rendering and sound depend on the tools available in your session.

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

[Switch between the two full prompts](https://forma.riccardofala.com/#demo) in the Framer example. You can paste the result into your preferred AI tool. Include relevant screenshots or source files again when switching chats.

Edit [preferences.md](forma/preferences.md) to set your preferred language, detail and design conventions. Keep secrets out of this file. Forma uses your selected model. The skill has no separate API or subscription. Your usual model usage limits apply.

## Licence

[MIT](LICENSE). The static landing page is in [docs](docs/index.html).

## Help improve Forma

Found a rough note that Forma misunderstood? [Open an issue](https://github.com/riccardofala/forma/issues/new) with a short, anonymised example, the tool you used and the detail you wanted Forma to keep. Leave out client names, private links and confidential material.

Have a fix? Edit [the skill](forma/SKILL.md) and open a pull request. Include a before and after prompt from the same note, and tell us what you tested in Codex or Claude Code. If the change affects the defaults, check that it still works with a fresh preferences file.

## Blind architecture comparison

[Compare both live designs before revealing the order](https://forma.riccardofala.com/#compare-builds). Each page load assigns A and B at random. Open either site to explore the galleries.

Both Offset Office homepages started with [the same note](docs/study/hall/note.txt) in separate Claude Sonnet 5.5 sessions. The [original instructions](docs/study/hall/original.txt) supplied eight photographs. The [expanded direction](docs/study/hall/conditions.txt) supplied 20 photographs and requested fixed navigation, an index and a viewer. Forma generated the [full brief](docs/study/hall/brief.txt). I then adjusted the opening composition and scroll transition by hand to centre the first photograph. The comparison shows two design approaches. The differences in scope and editing mean it cannot isolate the effect of Forma alone. [Photo credits](docs/study/hall/credits.md).

[Obscura](https://forma.riccardofala.com/#obscura) is a separate gallery demonstration with its own prompt and silent video.

## First Light comparison

Open [the direct version](https://forma.riccardofala.com/study/field/before.html) and [the Forma version](https://forma.riccardofala.com/study/field/after.html) separately.

Both builds used Claude Sonnet 5.5 in isolated, tool-free sessions. The same [HTML requirements and four assets](docs/study/field/conditions.txt) were supplied to both. One received the [original note](docs/study/field/note.txt), the other the [expanded brief](docs/study/field/brief.txt) generated using the published skill instructions and preferences plus those project constraints. An earlier development brief suggested eight plates, so we revised the inventory guidance before the final run. The builds were captured with reduced motion at the same viewport sizes. Model outputs vary. This pair illustrates different choices and cannot establish which approach wins in general.

The photographer is fictional. Photography from Unsplash, subject to the [Unsplash licence](https://unsplash.com/license), is separate from the MIT skill licence. [Ridge](https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05), [woods](https://images.unsplash.com/photo-1441974231531-c6227db76b6e), [dawn](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8), [lake](https://images.unsplash.com/photo-1470770841072-f978cf4d019e).
