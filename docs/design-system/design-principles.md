# Design Principles

The reasoning behind the design system. The other files say what to do. This one says why, and gives the tests to apply when a situation is not covered.

Source labels are defined in the [README](./README.md#source-labels).

---

## 1. Design philosophy

### 1.1 What this project takes from Material 3

Material 3 is a set of connected systems: color roles derived from tonal palettes, a type scale, a shape scale, elevation levels, state layers, breakpoints, and motion. Each is a small vocabulary with rules for combining its words. The project adopts those systems as its foundations because they are coherent with each other and tested: contrast is built into the color roles, target sizes into the components, adaptation into the layout model.

The project does **not** adopt Material 3 as a look to reproduce. The request that started this documentation said so directly: adopt the foundations and principles, not necessarily the component implementations or visual appearance, and do not force a Material component where a different one serves the product better.

### 1.2 Baseline, not Expressive [Project]

Since May 2025 Material 3 has two layers. The **baseline** is the original M3. **M3 Expressive** adds larger and more varied shapes, bigger component sizes, emphasized type, spring-based motion, and new components, and marks several baseline components and variants as no longer recommended.

This project follows the **baseline**, as Angular Material 22 implements it.

| Reason | Detail |
| --- | --- |
| The library implements the baseline | Angular Material 22.3.5 ships seven corner steps, easing-based animation, and baseline component layouts and sizes. Custom components built to Expressive specifications would not match it. |
| M3 marks Expressive as unavailable on the web | For most components the M3 site lists the web implementation of the Expressive version as unavailable. |
| The product is a working tool | Expressive is designed for emphasis and delight in consumer products. M3 itself offers a "standard" motion scheme for utilitarian products. |

What this means in practice:

- Where a baseline and an Expressive specification both exist, the baseline is the default, and each file records the Expressive one so it does not have to be researched again.
- Expressive **guidance** is adopted wherever it is about usability and not appearance: one primary action per screen, emphasis through size and color, restraint with tactics. Sections 3 and 5 use it.
- "No longer recommended" markings are respected for new work when the replacement is available. [component-guidelines.md](./component-guidelines.md) says which component to use in each case.
- Revisit this decision when Angular Material adopts Expressive.

### 1.3 The four commitments

1. **Decisions live in tokens.** Every value is chosen once and named for its purpose.
2. **Meaning before appearance.** Choose by role, not by look.
3. **Accessible by construction.** The system's defaults are the accessible choice.
4. **Document the exception.** A deviation is recorded with its reason, or it is a defect.

---

## 2. Consistency

**What it is.** The same thing looks and behaves the same way everywhere, and different things look different.

**Why it matters.** People learn an interface by pattern. Each consistent element is something they do not have to learn again. Each inconsistency is a question: is this different on purpose?

**How the system provides it.**

- One vocabulary. A color is a role, a size is a type style, a gap is a spacing step, a corner is a shape step. There are few of each.
- One component per job. If a component exists for a purpose, it is used for that purpose every time.
- One behavior per pattern. Dialogs always trap focus and return it. Menus always close on Escape. Destructive actions always look and behave the same way.

**Rules.**

- Similar elements get the same spacing, size, type style, and shape **[M3]**.
- A region keeps its color role at every breakpoint **[M3]**.
- A navigation destination keeps its position, order, and label in every navigation component **[M3]**.
- The same process uses the same progress indicator everywhere **[M3]**.
- Use the same transition for the same kind of change **[M3]**.
- Reuse before you create. A new token, component, or pattern needs a reason that an existing one cannot satisfy.

**When consistency gives way.** To usability and accessibility, and only then. Consistency with a pattern that fails users is not a virtue. Record the exception.

**The test.** Could a user predict how this element behaves from the others like it?

---

## 3. Hierarchy

**What it is.** The order in which things are noticed, matched to the order in which they matter.

**Why it matters.** A screen where everything is emphasized has no emphasis. A user should know within a second what the screen is and what the main thing to do is.

**The tools, in the order M3 lists them [M3]:** color, size, spacing, placement, and containment, and then, for emphasis, shape, illustration, and motion.

| Tool | How it creates hierarchy | Where it is defined |
| --- | --- | --- |
| Color | `primary` for the key action, `secondary` roles for supporting content, surface roles for everything else | [color-system.md](./color-system.md) |
| Size | The most important action is the largest. Type steps separate levels. | [typography.md](./typography.md) |
| Spacing | Important content gets more space. Related content sits closer. | [spacing-and-density.md](./spacing-and-density.md) |
| Placement | Primary actions where they are expected and reachable | [responsive-layout.md](./responsive-layout.md) |
| Containment | Related elements grouped in a container, by tone | [elevation-and-depth.md](./elevation-and-depth.md) |
| Weight | Emphasized type for selection and key values | [typography.md](./typography.md#5-emphasized-styles) |

**Rules.**

- **One primary action per screen.** M3: ideally one filled button per page, and one high-emphasis action per screen.
- **Button emphasis descends.** Filled, then tonal, then outlined, then text. A screen uses the lowest emphasis that still works for each action.
- **Primary color is spent, not sprayed.** M3's guidance against using primary for everything is a hierarchy rule: if every accent is primary, nothing is.
- **Type levels are few and distinct.** Use the styles that give clear separation. Neighboring sizes that barely differ create noise.
- **Hierarchy survives without color.** Size, weight, position, and spacing carry it too, so it holds in high-contrast and forced-colors modes and for users who do not perceive the color difference.
- **Emphasis is progressive.** The main goal of a screen gets the strongest treatment, secondary goals less, tertiary goals least **[M3]**.

**The test.** Squint at the screen, or look at it for one second. Is the first thing you notice the most important thing?

---

## 4. Simplicity

**What it is.** Nothing on the screen that does not help the user with the task. Simplicity is not minimalism: a dense data table can be simple, and a sparse page can be confusing.

**Why it matters.** Every element competes for attention. Elements that do not earn their place take it from those that do.

**Rules.**

- **Tone before shadow, space before lines.** Use a divider only when items cannot be grouped with open space **[M3]**. Use a shadow only when tone cannot separate surfaces **[M3]**.
- **Do not put content in a card** when spacing, a heading, or a divider gives a simpler hierarchy **[M3]**.
- **Use a few styles, well.** No product needs all thirty type styles **[M3]**. Most products need none of the add-on color roles **[M3]**. Use as few elevation levels as possible **[M3]**.
- **Do not use many expressive tactics at once** **[M3]**. One emphasis per moment.
- **Fewer steps, not fewer words.** Reduce the steps to complete a task without making each step unclear **[M3, desktop]**.
- **Short text.** A button label is one to three words. A snackbar is one line. A dialog headline is a short statement or question.
- **No decoration that looks like function.** Shape, color, and elevation signal something. Do not use them where they signal nothing.

**When not to simplify.** Do not remove labels to look cleaner, hide actions the user needs behind a menu, or replace text with an icon the user must decode. Clarity beats tidiness.

**The test.** For each element: what would the user lose if it were removed? If nothing, remove it.

---

## 5. Usability

**What it is.** How well people can use the product to do what they came to do. M3 cites five qualities: efficiency, low error rate, learnability, memorability, and satisfaction.

**Rules.**

- **Design for the task, not the screen.** Identify the primary journey and make it the shortest path.
- **Recognizable and reachable.** Core actions look like actions and are placed within reach **[M3]**. On a compact screen, primary actions sit low, and on a wide one they sit near the content they affect.
- **Feedback for every action.** Every interactive element responds to hover, focus, and press. Every operation reports its result. A wait longer than 200ms shows that work is happening **[M3]**.
- **Prevent errors, then explain them.** Constrain input where possible. When an error happens, say what it is and how to fix it, next to where it happened.
- **Forgive.** Prefer undo to confirmation. A destructive action can be reversed or is confirmed.
- **Do not interrupt.** A dialog is for something that needs a decision now. Anything less urgent is a snackbar or inline message **[M3]**.
- **All inputs are equal.** Touch, mouse, keyboard, and assistive technology all get a complete experience **[M3]**.
- **Familiar over clever.** Use the conventional component for the job. People spend most of their time in other products.
- **Real content.** Design with realistic data: long names, empty states, errors, loading, a thousand rows, one row.
- **Test and iterate with users** **[M3]**. The principles here are hypotheses until someone uses the screen.

**Every screen has these states.** Empty, loading, partial, ideal, error, and, where relevant, offline and no permission. A screen designed only for the ideal state is unfinished.

**The test.** Can a new user complete the main task without help, and recover from a mistake without losing work?

---

## 6. Accessibility

**What it is.** The product works for people regardless of ability, device, or circumstance.

**Why it is a principle and not a feature.** M3's position, which this project shares: accessibility is a core design value and is built in from the start. The three M3 principles are to honor individuals by letting them adapt the interface, to learn about needs before designing, and to treat requirements as a starting point.

**How the system builds it in.**

| Need | Built in through |
| --- | --- |
| Readable text | Color role pairs with guaranteed contrast |
| Reachable targets | A 24px minimum target at the project's compact density, with spacing between small targets |
| Keyboard operation | Native elements and library components with keyboard patterns |
| Visible focus | The focus indicator, on by default |
| Enlarged text | rem type, flexible containers, reflow |
| Motion sensitivity | Reduced-motion handling for every animation |
| Light, dark, and contrast preferences | Role-based color that follows system settings |

**Rules.**

- The standard is WCAG 2.2 level AA. See [accessibility.md](./accessibility.md).
- Never rely on one sense or one cue: not color alone, not hover alone, not motion alone, not sound alone.
- Accessibility is checked on every change, and a failure blocks the change like a bug.
- When an accessibility need conflicts with a visual preference, the need wins.
- Follow the user's settings: color scheme, contrast, motion, text size. Do not override them.

**The test.** Can the task be completed with only a keyboard? With a screen reader? At 200% text? In dark mode and high contrast? With motion reduced?

---

## 7. Visual balance

**What it is.** The arrangement of elements so a screen feels stable and intentional: weight distributed, edges aligned, rhythm steady.

**Why it matters.** An unbalanced screen feels unfinished and makes people work to find order. Balance is what makes hierarchy legible.

**Rules.**

- **Align to shared edges.** Content in a pane starts at one leading edge: the title, the first line, the edge of the cards **[M3, alignment rulers]**. Misalignment of a few pixels reads as a mistake.
- **Keep a rhythm.** Spacing comes from one scale, and vertical spacing falls on a 4px rhythm. Equal relationships get equal spacing. See [spacing-and-density.md](./spacing-and-density.md#5-vertical-rhythm).
- **Group by proximity.** The space around a group is larger than the space inside it.
- **Use empty space on purpose.** Space is how the eye rests and how importance is shown **[M3]**. Do not fill it to look complete.
- **Balance weight.** A heavy element (a filled button, an image, a dense table) needs space or a counterweight. Avoid several large, equally prominent elements side by side **[M3]**.
- **Calm layouts.** Uniform shapes, even spacing, and no overlapping elements **[M3]**.
- **Proportion follows content.** In a two-pane layout the main pane gets most of the width, typically about two thirds **[M3]**. A line of text is 40 to 60 characters **[M3]**.
- **Optical over mathematical, sparingly.** An icon may need to shift a pixel to look centered, and a nested corner must be smaller than its container's **[M3]**. Make these corrections inside components, not as one-off layout tweaks.
- **Density matches purpose.** Dense for scanning and comparing data, spacious for reading and deciding.

**The test.** Draw lines down the leading edges and across the baselines. Do most elements share a few lines, or does each sit on its own?

---

## 8. When principles conflict

| Conflict | Resolution |
| --- | --- |
| Accessibility against anything | Accessibility |
| Usability against consistency | Usability, with the exception recorded |
| Usability against Material 3 | Usability. M3 is the default, not the authority. Record a **[Deviation]** with the reason. |
| Consistency against a designer's preference | Consistency |
| Simplicity against clarity | Clarity. A label is not clutter. |
| Density against target size | The product is compact by decision. The 24px minimum target is never crossed, and touch-first screens raise density. |
| Brand expression against contrast | Contrast |
| A new pattern against an existing one that almost fits | The existing one. Extend it before adding another. |

When a decision is not obvious, write down the options, the principle that decided it, and the reason, in the file it affects.

---

## References

- Usability overview: https://m3.material.io/foundations/usability/overview
- Applying M3 Expressive: https://m3.material.io/foundations/usability/applying-m-3-expressive
- Accessibility principles: https://m3.material.io/foundations/overview/principles
- Layout spacing principles: https://m3.material.io/foundations/layout/grids-spacing/spacing
- Customizing Material: https://m3.material.io/foundations/customization
- All buttons (emphasis): https://m3.material.io/components/all-buttons
