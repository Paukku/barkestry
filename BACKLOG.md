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
- [x] Add sex and age: Add two fields to Dog: sex, which is 'female' or 'male', and age, a number of full years. createDog gets sex as its third parameter, and a new dog always has age 2. Every old test that writes a dog as an object needs both new fields, and every old call of createDog needs a sex. Keep all old tests.
- [x] Celebrate a birthday: Add a celebrateBirthday function in its own file. It takes a dog and returns a new dog that is 1 year older. There is no upper limit: a dog with age 0 gets age 1 and a dog with age 15 gets age 16. The original dog does not change.
- [x] Check a breeding pair: Add a canBreed function in its own file. It takes a mother and a father and returns true or false. It returns true only if the mother is female, the father is male, both are at least 2 years old and both have the same breed. Age 2 is old enough and age 1 is not. There is no upper age limit.
- [ ] Choose the litter size: Add a getLitterSize function in its own file. It takes a random number that is at least 0 and below 1, and returns 1, 2 or 3 puppies with equal chances. The number 0 gives 1 puppy, 0.5 gives 2 puppies and 0.99 gives 3 puppies. The function does not call Math.random itself.
- [ ] Create a puppy: Add a createPuppy function in its own file. It takes a name, a breed and a random number that is at least 0 and below 1, and returns a dog with that name and breed, age 0, energy 100 and hunger 0. The puppy is female if the number is below 0.5, otherwise male: 0.49 gives a female and 0.5 gives a male. It does not check the name or the breed, and it does not call Math.random itself.
- [ ] Breed two dogs: Add a breedDogs function in its own file. It takes a mother, a father and a random function of type () => number, and returns an array of puppies. It throws an error if canBreed returns false for the pair. It calls random once for getLitterSize and then once for each createPuppy. The puppies have the breed of the mother and the names 'Puppy 1', 'Puppy 2' and 'Puppy 3'. If random always returns 0, there is 1 female puppy. If random always returns 0.99, there are 3 male puppies. The parents do not change.
- [ ] Keep one puppy: Add a keepPuppy function in its own file. It takes an array of puppies, the index of the chosen puppy and a new name, and returns that puppy with the new name. Index 0 is the first puppy. It throws an error if there is no puppy at that index or if the new name is empty or only spaces. The array and its puppies do not change.
