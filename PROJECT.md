# Barkestry

A small browser-based dog breeding game demo.
The player creates a dog, takes care of it and breeds puppies.

## Current scope
- The agents write only game logic in `src/domain/`.
- The user interface exists, but the agents do not change it yet.

## Technologies
- React and TypeScript, built with Vite
- Vitest for tests
- Dogs are drawn in the browser as SVG layers, not as image files

## Folder structure
- `src/domain/` - game logic as plain TypeScript, no React
- `src/components/` - React components
- Tests are next to the file they test: `createDog.ts`, `createDog.test.ts`

## Rules
- Do not use Python in this project.
- Tests write a dog as an object with every field of `Dog`. They call
  `createDog` only to test `createDog` itself.
- Keep game logic out of React components.
- Functions trust their TypeScript types. Never check at runtime that a dog
  object is valid. Check only values that the requirement mentions.
- Do not add dependencies without asking.
- Stats change only through player actions, never through elapsed time.
- Code, comments and file names are in English.

## Dog breeds
- Long-haired Collie
- Husky
- White Shepherd
