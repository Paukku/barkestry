# Backlog

Dogchestrator works through these from top to bottom, one task at a time.
Each task is one line: `- [ ] Title: requirement`. The title becomes the
commit message.

- Add a new field to the dog before the functions that use it.
- Give exact examples like "a dog with energy 5 gets energy 0": one for the
  normal case and one for every limit. Dogchestrator checks that they are tested.

- [x] Create a dog: Add a createDog function. It takes a name and a breed and returns a dog. An empty name or an unknown breed is not allowed.
- [x] Add energy: A dog also has energy. A new dog has energy 100.
- [x] Add hunger: A dog also has hunger. A new dog has hunger 0.
- [x] Play with a dog: Add a playWithDog function in its own file. It takes a dog and returns a new dog with 10 less energy. Energy never goes below 0: a dog with energy 50 gets energy 40 and a dog with energy 5 gets energy 0. The original dog does not change.
- [x] Rest a dog: Add a restDog function in its own file. It takes a dog and returns a new dog with 20 more energy. Energy never goes above 100: a dog with energy 50 gets energy 70 and a dog with energy 90 gets energy 100. The original dog does not change.
- [x] Feed a dog: Add a feedDog function in its own file. It takes a dog and returns a new dog with 30 less hunger. Hunger never goes below 0: a dog with hunger 50 gets hunger 20 and a dog with hunger 10 gets hunger 0. The original dog does not change.
- [x] Playing makes a dog hungry: Playing with a dog also increases its hunger by 10. Hunger never goes above 100. A dog with hunger 0 gets hunger 10, and a dog with hunger 95 gets hunger 100.
- [x] Limit playing: Change playWithDog so that a tired or hungry dog cannot play. It throws an error if energy is below 20 or hunger is above 90. A dog with energy 20 gets energy 10, and a dog with hunger 90 gets hunger 100. A dog with energy 19 cannot play, and a dog with hunger 91 cannot play. Old tests that play with less energy than 20 or more hunger than 90 are no longer valid: replace them with tests that expect the error. Keep the other old tests.
