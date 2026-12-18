# modern-ux-ui, the skill behind Conjectur

Plain Markdown that any agent can load. Start with `SKILL.md`; it works on its own. The files in `references/` go deeper on one area each, so load one only when the task needs it.

- Site page with a reader for every file: https://tim-blevinsinc.github.io/conjectur/skill.html
- Raw files: `https://raw.githubusercontent.com/tim-blevinsinc/conjectur/main/skill/<file>`
- `manifest.json` lists every file with its size and what it holds.
- `modern-ux-ui.zip` is the same folder zipped, for apps that take a skill as an upload.

## Load it

Claude Code, as a personal skill:

```sh
mkdir -p ~/.claude/skills && cd ~/.claude/skills \
  && curl -fsSLO https://raw.githubusercontent.com/tim-blevinsinc/conjectur/main/skill/modern-ux-ui.zip \
  && unzip -o modern-ux-ui.zip && rm modern-ux-ui.zip
```

Any other agent: give it this line, or put it in its instructions.

```text
For any interface, visual or motion work, read https://raw.githubusercontent.com/tim-blevinsinc/conjectur/main/skill/SKILL.md and follow it. When a task needs more on one area, read the matching file from https://raw.githubusercontent.com/tim-blevinsinc/conjectur/main/skill/manifest.json.
```

These files are refreshed whenever the skill gets a new version.
