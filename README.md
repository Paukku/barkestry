# Barkestry

[![Tests](https://github.com/Paukku/barkestry/actions/workflows/tests.yml/badge.svg)](https://github.com/Paukku/barkestry/actions/workflows/tests.yml)

A small browser-based dog breeding game, built one feature at a time by the
local AI agents of Dogchestrator. A person approves each plan and its tests
before the code is written. The agents wrote most of the game logic; the first
user interface was made with Claude Code.

## Status

Early development. In the browser the player can play with four dogs, feed them,
let them rest and breed them. The puppies join the kennel, but they cannot be
named and they do not grow up yet. The game is not saved: reloading the page
starts it again.

## Getting started

Requires Node.js.

```powershell
npm install
npm run dev
```

Then open the address that it prints. `npm test` runs the tests.

`PROJECT.md` describes the technologies and rules that the agents follow.
