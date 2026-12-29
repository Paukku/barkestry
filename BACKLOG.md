# Backlog

Dogchestrator works through these from top to bottom, one task at a time.
Each task is one line: `- [ ] Title: requirement`. The title becomes the
commit message. Tasks that add a new field to the dog go before the functions
that use it. Give an exact example of every limit, because it ends up in a test.

- [x] Create a dog: Add a createDog function. It takes a name and a breed and returns a dog. An empty name or an unknown breed is not allowed.
- [x] Add energy: A dog also has energy. A new dog has energy 100.
- [x] Add hunger: A dog also has hunger. A new dog has hunger 0.
- [x] Play with a dog: Add a playWithDog function in its own file. It takes a dog and returns a new dog with 10 less energy. Energy never goes below 0: a dog with energy 5 gets energy 0. The original dog does not change.
- [ ] Rest a dog: Add a restDog function in its own file. It takes a dog and returns a new dog with 20 more energy. Energy never goes above 100: a dog with energy 90 gets energy 100. The original dog does not change.
- [ ] Feed a dog: Add a feedDog function in its own file. It takes a dog and returns a new dog with 30 less hunger. Hunger never goes below 0: a dog with hunger 10 gets hunger 0. The original dog does not change.
