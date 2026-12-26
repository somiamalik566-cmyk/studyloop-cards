# StudyLoop Cards

An offline, general-purpose flashcard utility for independent learning. It includes six introductory biology cards and supports custom decks on any subject.

## Features
- Reveal-and-rate retrieval practice, with a simple spaced-review heuristic.
- Due cards, card counts and total review counts.
- Add and remove custom questions and answers.
- Append cards from a JSON array and export question/answer text for backup.
- Store the deck and review progress locally in the browser without servers or accounts.

## Run
Download the repository, keep `study.js` beside `index.html`, and open the HTML file in a browser. To test the core logic, use Node.js and run `node test.js`.

### Review schedule
Again schedules a card for 10 minutes later. Good starts with a one-day interval and doubles the previous interval. Easy starts at three days and triples the previous interval. Scheduled waits are bounded to 180 days. This is a lightweight heuristic, not a scientifically validated memory model.

### Example import
```json
[{"front":"What does RNA stand for?","back":"Ribonucleic acid."}]
```

Exported decks contain question and answer text, not scheduling progress. Local private browsing or clearing browser data may remove stored cards. Keep a backup. No personal information is required.

## Contributing
Suggestions are welcome for keyboard accessibility, progress export, deck search and improved review scheduling. Please include a reproducible example and tests for logic changes.

Initial educational release prepared with AI assistance for future student-led review and maintenance; no established adoption yet.
