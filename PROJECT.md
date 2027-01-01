# Barkestry

A small browser-based dog breeding game demo.
The player creates a dog, takes care of it and breeds puppies.

## Current scope
- Game logic in `src/domain/` and React components in `src/`.
- Styles are in `src/styles.css`. The agents do not change them.

## Technologies
- React and TypeScript, built with Vite
- Vitest for tests, and React Testing Library with jest-dom for tests
  of components
- Dogs are drawn in the browser as SVG layers, not as image files

## Folder structure
- `src/domain/` - game logic as plain TypeScript, no React
- `src/components/` - React components, one in each file
- `src/App.tsx` - holds the kennel in its state and shows the components
- Tests are next to the file they test: `createDog.ts`, `createDog.test.ts`
  and `DogCard.tsx`, `DogCard.test.tsx`

## Rules
- Do not use Python in this project.
- Tests write a dog as an object with every field of `Dog`. They call
  `createDog` only to test `createDog` itself.
- Keep game logic out of React components. A component calls the functions in
  `src/domain/`. They throw an error when something is not allowed: catch it
  and show its message in an element with `role="status"`.
- A component gets its data and functions such as `onChange` as props. Only
  `App` changes the kennel.
- Keep only ids of dogs in the state of a component, never copies of dogs: a
  copy gets old when the dog changes. Find the dog by its id in the props.
- When a dog is chosen from a select, the value of each option is the id of the
  dog and its text is the name. Tests choose by id too.
- Calculate everything that follows from props and state directly while
  rendering, without useEffect.
- Use real buttons, headings and labels, so that tests find them by role.
- Use the existing class names: `yard` is a grid, `dog` one item in it, `sign` a
  wooden box for text and buttons, `actions` a row of buttons and `message` an
  error message.
- Export components and functions by name, never as default.
- Functions trust their TypeScript types. Never check at runtime that a dog
  object is valid. Check only values that the requirement mentions.
- Do not add dependencies without asking.
- Stats change only through player actions, never through elapsed time.
- Code, comments and file names are in English.

## Dog breeds
- Long-haired Collie
- Husky
- White Shepherd
