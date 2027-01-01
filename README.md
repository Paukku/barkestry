# Barkestry

[![Tests](https://github.com/Paukku/barkestry/actions/workflows/tests.yml/badge.svg)](https://github.com/Paukku/barkestry/actions/workflows/tests.yml)

A small browser-based dog breeding game, built one feature at a time by the
local AI agents of Dogchestrator. A person approves each plan and its tests
before the code is written. The agents write the game logic; the user interface
was made with Claude Code.

## Status

Early development. In the browser the player can play with three dogs, feed them
and let them rest. The game logic also covers breeding, but it cannot be used in
the browser yet. The game is not saved: reloading the page starts it again.

## Getting started

Requires Node.js.

```powershell
npm install
npm run dev
```

Then open the address that it prints. `npm test` runs the tests of the game logic.

`PROJECT.md` describes the technologies and rules that the agents follow.
