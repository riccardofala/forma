# Forma

**Think messy. Prompt clearly.**

Forma is a free Codex skill by [Riccardo Fala](https://riccardofala.com). Write a rough idea in English, Italian or a mix of both. Get a prompt you can paste into Codex, ChatGPT or Claude. Forma writes the brief and leaves implementation to you.

[Get Forma on Gumroad](https://rfstudio7.gumroad.com/l/forma) · Pay what you want, including $0. The direct ZIP below contains the same skill.

## Install

1. [Download the skill ZIP](docs/forma.zip) using GitHub’s download button and extract it.
2. Place the extracted `forma` folder in `~/.agents/skills/` for personal use or in your project’s `.agents/skills/`. The final path should end in `forma/SKILL.md`. Back up existing preferences before upgrading.
3. Start a new Codex chat, type `$forma` and select Forma. If it is missing, restart Codex.

## Try it

> $forma photo wall in framer. prints scattered on a big table. drag around, tap to zoom, close and land exactly where i was.

**Example output**

> Build a Framer gallery that feels like a table covered in photographic prints.
>
> Give visitors a way to explore the whole table, pick up a single print and put it back without losing their place. Make that return journey the defining interaction.

<details>
<summary>Read the full Forma prompt</summary>

```text
Build a Framer gallery that feels like a table covered in photographic prints.

Give visitors a way to explore the whole table, pick up a single print and put it back without losing their place. Make that return journey the defining interaction.

Art direction
Use a warm paper background, thin white borders and shallow shadows. Keep each photograph’s original proportions. As a starting point, rotate prints by up to six degrees. Vary their size and allow slight overlaps, leaving enough of every image visible to select it.

Layout and state
Generate a repeatable arrangement from stable image IDs. Store the table position separately from the selected photo. Opening a print must never reshuffle the others. On resize, keep the same part of the table in view and clamp the offset so the visitor cannot get stranded in empty space.

Gestures
Start with a six-pixel movement threshold to distinguish taps from drags. Once a drag starts, suppress the click on release. Handle pointer cancellation and release outside the frame. On phones, allow normal page scrolling until the visitor activates the gallery. Provide an obvious way to leave exploration mode.

Focus view
Bring the selected print forward from its current screen position, straighten it and fit the whole image within the viewport. Place its caption below. Close with Escape or a visible button, reverse the movement and return keyboard focus to the original print. With reduced motion enabled, switch states immediately.

Framer controls
Expose an editable array of images with alt text and optional captions. Group print size, spacing, rotation and background colour separately. Provide a useful Canvas preview and a clear empty state. Keep keyboard navigation in collection order and pan focused prints into view.

Delivery and checks
Return one complete React and TypeScript TSX file with typed props, Framer sizing annotations, a named default function and placement instructions. Verify with a single image, mixed orientations and a missing image. Drag, open, close and repeat on touch and desktop. Confirm no accidental opens and no visible shift on return. Report anything you could not test.
```

</details>

[Explore all three examples](https://riccardofala.github.io/forma/). Prompt length depends on the scope of the request.

For a fix, try `$forma fix the gallery jumping when I go back, keep my existing layout`. Include the relevant source or screenshots again when moving the prompt to another chat.

Edit [preferences.md](forma/preferences.md) to set your preferred language, detail and design conventions. Keep secrets out of this file. Forma uses your selected model. The skill has no separate API or subscription. Your usual model usage limits apply.

## Licence

[MIT](LICENSE). The static landing page is in [docs](docs/index.html).
