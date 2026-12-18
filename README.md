# claude-kit

Personal Claude Code plugins, kept in one place so every account and session can install them.

## Plugins

- **where-tint**: colors the Claude desktop app by where the session runs. Local sessions are pink, cloud sessions are light blue, so you can tell them apart at a glance. Light and dark mode both supported. Terminal sessions are unchanged.

## Install

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `knits-n-swishes/claude-kit`, then Add plugin and pick `where-tint`.

From a terminal session:

```
/plugin install where-tint --marketplace knits-n-swishes/claude-kit
```

From a shell (for example in a cloud environment's setup script):

```
claude plugin install where-tint --marketplace knits-n-swishes/claude-kit
```
