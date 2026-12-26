---
name: glassic
description: Build or restyle web screens with the installed Glassic components (components/glass), a Liquid Glass style kit for React. Use for any new screen, component or theme change in a project that has it.
---

# Glassic

1. Find the kit: `components/glass/GUIDE.md` (or `src/components/glass/GUIDE.md`). Read it before writing anything. It has the setup, the rules of the look, which component fits which need, and the checklist.
2. Build a screen from the same bones: a full-width field of colour with something drawn in it, a big plain heading, a few pieces of glass over it, then lists and text on a solid ground.
3. For signing in or up, start from the ready screen in `components/sign-in/`, by its `GUIDE.md`.
4. Main navigation is one `GlassTabBar pinned`: at the top with words beside icons on large screens, at the bottom with words under icons on small ones. Keep layout and place together; `GUIDE.md` says how.
5. Change colours in `themes.ts` and `themes.css`. Leave the engine and the motion values alone.
6. Go through the checklist at the end of the guide, looking at the real page in a browser, before you say it is done.
