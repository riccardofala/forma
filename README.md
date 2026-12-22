# Forma

**Think messy. Prompt clearly.**

Forma is a free Codex skill by [Riccardo Fala](https://riccardofala.com). Write a rough idea in English, Italian or a mix of both. Get a prompt you can paste into Codex, ChatGPT or Claude. Forma writes the brief and leaves implementation to you.

## Install

1. [Download the skill ZIP](docs/forma.zip) using GitHub’s download button and extract it.
2. Place the extracted `forma` folder in `~/.agents/skills/` for personal use or in your project’s `.agents/skills/`. The final path should end in `forma/SKILL.md`. Back up existing preferences before upgrading.
3. Start a new Codex chat, type `$forma` and select Forma. If it is missing, restart Codex.

## Try it

> $forma nav disappears on scroll down, comes back up, no blur, mobile menu stays open

Example output

> Build an editable Framer navigation component that hides on downward scroll and returns on upward scroll. Keep it visible at the top and whenever the mobile menu is open. Use a solid background without blur. Ignore tiny scroll reversals. Verify that opening the menu mid-scroll keeps the links accessible and closing it restores normal scrolling.

For a fix, try `$forma fix the gallery jumping when I go back, keep my existing layout`. Include the relevant source or screenshots again when moving the prompt to another chat.

Edit [preferences.md](forma/preferences.md) to set your preferred language, detail and design conventions. Keep secrets out of this file. Forma uses your selected model. The skill has no separate API or subscription. Your usual model usage limits apply.

## Licence

[MIT](LICENSE). The static landing page is in [docs](docs/index.html).
