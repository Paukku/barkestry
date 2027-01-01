# Barkestry

[![Tests](https://github.com/Paukku/barkestry/actions/workflows/tests.yml/badge.svg)](https://github.com/Paukku/barkestry/actions/workflows/tests.yml)

A small browser-based dog breeding game, built one feature at a time by the
local AI agents of Dogchestrator. A person approves each plan and its tests
before the code is written. The agents wrote most of the game logic; the first
user interface was made with Claude Code.

## Status

Early development. The first version of the breeding cycle can be played in the
browser:

- Play with the dogs, feed them and let them rest.
- Breed two unrelated dogs of the same breed. The form lists only suitable dogs.
- Start the next day, or spend an ageing point to age one dog by three months.
- When the puppies are born, choose one of them and give it a name.
- Adopt an unrelated dog from another kennel every four days.

The game is not saved: reloading the page starts it again. The plan for the next
versions is in `docs/requirements.fi.md` (in Finnish).

## Getting started

Requires Node.js.

```powershell
npm install
npm run dev
```

Then open the address that it prints. `npm test` runs the tests.

`PROJECT.md` describes the technologies and rules that the agents follow.
