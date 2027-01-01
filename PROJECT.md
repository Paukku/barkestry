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
- Tests make a dog with `makeTestDog` and give it only the fields that matter:
  `makeTestDog({ sex: 'male', ageInMonths: 24 })`. It is an adult female Husky
  with energy 100, id 0 and unknown parents. Only the tests of `createDog` and
  `createPuppy` write every field.
- Tests make a kennel with `{ ...createKennel(), dogs: [...] }`, so that a new
  field of `Kennel` does not change them.
- When `Dog` gets a new field, add it also to `makeTestDog`.
- The age of a dog is in full months: 24 is 2 years.
- Dates are text like '2027-01-05'. Domain functions get the date as a
  parameter and never read the clock themselves.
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
- `App` calls a domain function first and gives its result to `setKennel`. An error
  inside a function given to `setKennel` would not reach the component.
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
