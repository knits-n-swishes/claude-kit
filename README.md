# claude-kit

Personal Claude Code plugins, kept in one place so every account and session can install them.

## Plugins

- **where-tint**: colors the Claude desktop app by where the session runs. Local sessions are pink, cloud sessions are light blue, so you can tell them apart at a glance. Light and dark mode both supported. Terminal sessions are unchanged.
- **kit**: shared skills, installed together.
  - `bluf`: bottom line up front. Short answers with no preamble, for the prompt it is attached to.
  - `rfd`: request for darts. Honest, constructive criticism of rough ideas.

## Install

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `knits-n-swishes/claude-kit`, then Add plugin and pick `where-tint` or `kit`.

From a terminal session:

```
/plugin install where-tint --marketplace knits-n-swishes/claude-kit
```

From a shell (for example in a cloud environment's setup script):

```
claude plugin install where-tint --marketplace knits-n-swishes/claude-kit
```

Swap `where-tint` for `kit` in either command to install the skills.

## Adding or changing a skill

This repo is public. Keep personal details and employer material out of it.

1. Put the skill in `plugins/kit/skills/<skill-name>/SKILL.md`.
2. Raise `version` in `plugins/kit/.claude-plugin/plugin.json`.
3. Push to `main`. Other accounts get the change when they update the plugin.
