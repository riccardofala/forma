# Forma

**Think messy. Prompt clearly.**

Forma is a free Codex skill by [Riccardo Fala](https://riccardofala.com). Write a rough idea in English, Italian or a mix of both. Get a prompt you can paste into Codex, ChatGPT or Claude. Forma writes the brief and leaves implementation to you.

If Forma saves you time, please [support my work on Gumroad](https://rfstudio7.gumroad.com/l/forma). A $5 contribution means a lot to me and helps me keep improving Forma.

## Install

1. [Download the skill ZIP](docs/forma.zip) using GitHub’s download button and extract it.
2. Place the extracted `forma` folder in `~/.agents/skills/` for personal use or in your project’s `.agents/skills/`. The final path should end in `forma/SKILL.md`. Back up existing preferences before upgrading.
3. Start a new Codex chat, type `$forma` and select Forma. If it is missing, restart Codex.

## Try it

> $forma i want my photography portfolio in framer to feel like prints on a table. drag around, tap to zoom, close and land exactly where i was. need a grid too, easy to update, works on phones.

[Read the complete photo wall prompt and explore two more examples](https://riccardofala.github.io/forma/#demo). Forma adjusts the detail to the scope of each task.

For a fix, try `$forma fix the gallery jumping when I go back, keep my existing layout`. Include the relevant source or screenshots again when moving the prompt to another chat.

Edit [preferences.md](forma/preferences.md) to set your preferred language, detail and design conventions. Keep secrets out of this file. Forma uses your selected model. The skill has no separate API or subscription. Your usual model usage limits apply.

## Licence

[MIT](LICENSE). The static landing page is in [docs](docs/index.html).
