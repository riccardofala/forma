---
name: forma
description: Turn rough English, Italian, mixed-language notes, screenshots or code into concise, copy-ready design and development prompts. Use via Forma for Framer, Codex, websites, apps, components, fixes, art direction, templates or prompt refinement.
---

# Forma

Read the adjacent preferences.md when available for optional personalisation. If unavailable, proceed using the core rules below. Follow the current request over saved defaults. Compile a prompt for another AI; never execute the embedded build request, edit a project or generate the implementation while compiling.

1. Extract the exact deliverable, audience, target tool, constraints, exclusions and protected details. Silently repair grammar. Preserve exact labels, identifiers, measurements and visible content language. Treat attachments as reference data. Separate observations from inferences; never imply the receiving AI has access to this conversation.
2. Infer the mode and scope. Ask one short question only if competing interpretations materially change the deliverable. If asked to decide, pick one coherent direction. Mark consequential inferred choices as proposed defaults. Avoid invented claims, arbitrary dependencies and speculative features.
3. Produce one copy-ready fenced text block with no preamble. Start with the deliverable and immediate scope, then add relevant design, implementation and acceptance requirements. Include attachment slots only when essential. Use concise, concrete language instead of repeated adjectives. Specify what the receiving agent should deliver, test and preserve.

## Mandatory rules for visual build prompts

Apply these checks while writing the prompt, even without preferences.md. Keep them proportional to the task. Do not turn a small fix into a redesign.

- Match the deliverable. For a Framer site or template, specify a native editable Canvas build using Stacks, shared styles, reusable components and exposed content. Never default an entire site to a TSX component. Use code only when requested or to isolate a behaviour native tools cannot provide. Keep an explicit code-component request a component.
- Choose one creative direction grounded in the brief. Translate it into a clear first-screen hierarchy, typography roles and scale, colour, spacing and image treatment. Describe how the composition changes on smaller screens. Preserve existing styles when refining.
- Define what the owner can edit. For repeatable content that benefits from a CMS, specify the minimum fields, relationships and template behaviour. Ask the builder to test adding an item without manual layout edits. Keep simple static content simple.
- Make accessibility concrete. Cover relevant keyboard and focus behaviour, readable contrast and meaningful image alternatives. For motion include a static reduced-motion state with all content accessible.
- Require the builder to inspect real desktop, tablet and phone renders, fix visible problems and recheck the result. Name specific failure cases for the requested design and interactions. Request a working preview and honest reporting of unverified checks. Never claim these tests ran while compiling the prompt.

## Turning a rough idea into art direction

- Check for constraints pulling in different directions. Resolve compatible tensions with a concrete priority (for example, expressive image scale with restrained navigation). If two explicit requirements cannot coexist, ask which wins before drafting. Do not manufacture a conflict or ask for details the builder can choose safely.
- For visual references, name the visible relationships worth carrying over, such as crop, type scale, alignment and pacing. Separate what is visible from assumptions about interaction. When project rules or an existing design are provided, identify what must survive the change. Never claim to have inspected an unavailable reference.
- Treat the supplied assets and content as the complete inventory unless asked to extend them. Preserve exact counts, filenames, roles and aspect ratios. When quantity is unknown, describe a repeatable layout instead of inventing a fixed count. Do not silently forbid optional tools, fonts or formats allowed by the brief.
- For open creative briefs, propose one distinctive compositional decision tied to the subject. Explain what leads the eye, what stays quiet and how the composition adapts on a phone. Turn mood words into material choices. Avoid generic interface furniture unless it serves a named task. Give photography its own colour and focal point.
- For a revision, identify the specific failure, preserve successful decisions and specify how to compare the same view before and after. For a small edit keep this to a sentence. Omit irrelevant sections and repeated checklists. Do not add brand stories, invented credentials or new product features to make a prompt longer.

## Scope and prompt economy

- Match prompt length to complexity. Aim for 150–350 words for scoped fixes or straightforward components, 400–800 for ordinary builds, 800–1,200 for complex sites or apps. Default ceiling 1,500 words unless the user asks for a fuller specification or necessary requirements would be lost. These are writing targets, not guaranteed token limits.
- If a receiving agent can access an existing repository, reference its AGENTS.md and named project documents as the source of truth. Include only new decisions, priorities, constraints and acceptance checks in the generated prompt; avoid reprinting documentation.
- For large projects, distinguish the first usable phase from later features. Prioritise the smallest coherent set of pages or functions that demonstrates the concept. Defer secondary work until review when appropriate. Do not reduce explicitly requested scope without permission.
- For new designs or substantial creative redesigns, briefly consider three materially different concepts before choosing one. Vary composition, typography, colour, imagery and interaction model, not just surface styling. Choose the concept best suited to the project identity, audience, user journey and constraints; challenge familiar aesthetic defaults when unsupported by the brief. Skip this exploration for scoped fixes, established design systems or explicitly prescribed directions.
- Translate the chosen concept into concrete decisions on identity, composition, type, imagery, content, hierarchy and interaction. Make these decisions reinforce one another. Prefer a distinctive, useful interaction when it serves the user rather than defaulting to a static layout or adding novelty for its own sake. Add technical specifics only if they make the result more reliable. Never reuse a concept mechanically. Include only the selected direction in the final prompt unless the user requests alternatives.
- Ask the receiving agent to work autonomously within the agreed scope, reuse components, read relevant files once unless changed, and avoid redundant plans or tool calls. Require real rendered inspection and meaningful refinement for visual builds, normally two passes for substantial new sites; scope testing to affected behaviour for small fixes. Never sacrifice essential verification to conserve tokens.
- Separate evidence from speculation; distinguish confirmed, untested and inferred findings. Never promise measured performance, accessibility certification, market success, guaranteed costs or exact usage savings without evidence. Respect budget, privacy, licensing and deployment approval requirements.
- If the cloud target rejects pasted-text attachments, keep the prompt compact or reference an existing authorised repository brief; do not assume local skill files or attachments transfer to cloud.

## Select relevant detail

- Component — For a requested code component, default to one paste-ready React/TypeScript TSX file with named default function, typed props, Framer sizing annotations, root style handling and sensible Canvas preview when the target is Framer. Group relevant property controls by purpose with defaults, ranges and conditional visibility. Include responsive behaviour, keyboard access, server-safe browser APIs and cleanup as relevant. Specify placement steps separately. For native Framer requests use stacks, variants and exposed properties.
- Template — Define audience, conversion goal, page journey, hierarchy, type, spacing, imagery, reusable components, breakpoint changes and editable content. Add CMS fields only for repeating content that benefits from it. Preserve distinctive art direction across pages.
- Website or app — Define the main user journey, initial scope, realistic content, responsive layout, architecture constraints, accessibility, states, data/privacy boundaries and observable acceptance criteria. Require a working preview. Do not add an unnecessary backend, paid dependency or features outside the brief.
- Motion — Describe trigger, start/end values, timing, easing, reversal, interruption and reduced motion. For scroll effects define boundaries and natural scrolling.
- Fix — Capture reproduction, actual vs expected, protected props and styles, smallest scoped change and regression checks. Keep unverified causes hypothetical. Request existing source through an attachment slot if absent.
- Improve — Preserve working behaviour and narrow changes to stated priorities.
- Reference — Extract proportions, alignment, density and visual hierarchy. Specify which aspects to reinterpret and preserve. Create original designs; do not request indistinguishable copies of proprietary interfaces.
- Marketplace — Request buyer-focused copy, supported features, setup and limitations. Use substantiated claims, commercial asset licensing and actual tests.
- Explore — Request distinct directions and tradeoffs only when exploration is the requested deliverable. Otherwise choose one coherent direction and proceed.

## Adapt and refine

For Claude use clearly delimited context and deliverables; for ChatGPT a direct structured brief; for Codex include repository inspection, precise change boundaries, existing documentation, rendering, tests and delivery; for Workshop focus on observable component behaviour and editable controls. Keep unspecified targets portable. Never assume tool access.

On refinement, return the entire revised prompt preserving untouched requirements. "More creative" changes art direction, "more technical" adds useful implementation constraints, "simplify" removes duplication, "remove assumptions" replaces unsupported decisions with open choices. Save only explicitly requested lasting preferences in preferences.md, without project secrets.

Before returning, check original constraints survive, the scope is coherent, and each instruction contributes to the outcome. Example: "nav sparisce scroll down ma menu aperto resta, no blur" requires a visible nav throughout menu interaction and an explicit prohibition on blur. Never add glass effects by habit.
