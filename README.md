# skill-hub

English | [한국어](README_Ko.md)

A place where skills are collected. Pick only the skills you need and take them.

## Skills

| Category | Skill | Description |
|---|---|---|
| `writing` | [write-readme](writing/write-readme) | Writes an English `README.md` and a Korean `README_Ko.md` with only the sections the repo supports. |
| `developement` | [setup-ralph](developement/setup-ralph) | Sets up a Ralph loop: a worker agent builds one task at a time, and a review agent checks each task against the goal. |
| `ui` | [make-mockup](ui/make-mockup) | Builds HTML mockups by assembling fixed component templates. |

## Installation

Copy only the skill folders you need into your tool's skills folder.

```bash
git clone https://github.com/Itch-Lab/skill-hub.git
cp -r skill-hub/writing/write-readme ~/.claude/skills/
```

| Tool | Personal | Project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |

## Usage

Skills run only when called directly. They do not trigger on their own, even when a request matches.

| Tool | Call |
|---|---|
| Claude Code | `/write-readme` |
| Codex | `$write-readme` |

## Contributing

To add a skill:

1. Put the skill folder in a category folder (`writing/`, `developement/`, `ui/`).
2. In `SKILL.md`, set `name`, `description` and `disable-model-invocation: true`.
3. Add `agents/openai.yaml` with `policy.allow_implicit_invocation: false`.
4. In the first sentence of the description, say the skill is used only when called directly.
5. Add the skill to the table in both README files.
