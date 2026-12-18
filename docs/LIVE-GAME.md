# Live quiz game

A Kahoot-style game inside Gradify: a host runs a quiz from one of their flashcard sets, players join on their own phones with a six-character code and answer against the clock, and a leaderboard shows after every question.

- **Host:** `#/live` in the app. Pick a set, the number of questions and the time for each. The host's browser *is* the game: it must stay open.
- **Players:** `#/live/join/<code>` (the host shows the link and the code). No account, no sign-in: a nickname.
- **Questions** are made from the set's cards: the card's back is the right option, and the wrong options come from other cards (same topic first, similar length). A set needs at least three cards with different answers; cards whose answer is over 100 characters are left out.
- **Scoring:** 1,000 points for an instant right answer down to 500 at the buzzer, plus 50 for each right answer in a row before it (up to 250). Wrong or no answer: 0. The first answer counts; one arriving more than 1.5 s after the timer is refused.
- **Nothing is saved.** No tables, no history, no personal data: nicknames live in the host's and players' browsers for the length of the game. There's no "play" or "win" anywhere in Gradify's progress or streaks.

Code: rules `kit/live/game.js`, host `kit/live/host.js`, player `kit/live/player.js`, network `kit/live/net.js`, screens `kit/app/live-views.js`. Tests: `node --test tests/live-game.test.mjs` (whole games between a host and players over an in-memory network, abuse cases included).

## How it connects

Supabase Realtime **Broadcast** on a channel called `live:<code>`, using the public (anon) key. It needs no migration, no table and no sign-in. Players are sent a question and its options, never which one is right, until the host closes the question.

**Owner checks before telling anyone about it** (nothing here has been run against the real service):

1. In the Supabase dashboard, Realtime settings, make sure Realtime is on and **public** channels are allowed (the default for new projects; if "Allow public access" has been switched off, broadcast on a public channel is refused and the game says it couldn't connect).
2. Know the plan's limits. Free: 200 concurrent connections and about 100 messages a second. Every answer is one message, so a class of 30 is nothing, and a lecture hall of 100 all answering in the same second is at the limit. Pro allows far more.
3. The site's Content-Security-Policy already allows the Supabase websocket (`connect-src … wss://<project>`), so no change is needed there.
4. Try it with two phones and a laptop on the live site before a lesson.

## What it doesn't protect against (a classroom game, not an exam)

Everyone in a game shares one channel, and the channel is as private as its code. So:

- Someone who knows the code can join as a player, and a player who is technically minded can read the other players' answers as they are sent, or send messages that look like the host's ("the game has ended", "you were removed"). The first can't change the scores: only the host's browser scores. The second is harmless: a player who sees such a message gets a **Rejoin** button, and the host's own list of players is the only one that counts.
- A player can't see the right answer early: it isn't sent until the question closes.
- A player can send an answer for another player's id if they have seen it. Only the first answer to a question counts, so the worst case is answering for someone who hasn't answered yet.
- The host can remove a player (the × beside a nickname in the lobby). Nicknames are cleaned (no tags, 20 characters), not filtered for rudeness: the host sees them all in the lobby before starting.

If this ever needs to be tamper-proof (a graded quiz, a prize), it needs a server in the middle that holds the answers and signs the host's messages. That's a different build.

## Not built yet

Teams, power-ups, background music, true/false and typed-answer questions, and saving a game's results.

## Look, QR and sounds

The screens use Gradify's own look (indigo, soft tiles, the brand tints for the answer shapes, light and dark), not game-show colours. The host's lobby shows a QR code of the join link (made on the device by `kit/wallet/qr.js`) beside the game code. The answer screen shows a drawing from `kit/ui/art.js` under the result: a tick for right, a flame for a streak, a target for wrong or too slow. Sounds are short Web Audio tones (`kit/live/sounds.js`, no files); they are on by default with a Sound on/off button on every game screen, remembered on that device, and browsers only play them after a first tap.

## For teachers, and for sharing

- **Results:** on the host's game-over screen, "Download results (CSV)" gives one row per player (rank, nickname, score, right, then a tick or cross for each question) and a last row with the share of players who got each question right. Nicknames only: nothing else is held. Nicknames that start with `=`, `+`, `-` or `@` are defused so a spreadsheet can't run them as formulas.
- **Revise the hardest:** "Make a revision set from the hardest" saves the five questions the room got wrong most as a flashcard set in the host's own library, to go over together or set as homework.
- **Share my result:** a player's finish screen can make a 1080 × 1350 picture (nickname, rank, score, a Gradify link) and share it with the phone's share sheet, or save it as an image. Only what the player already showed in the game is on it.

## Question types
Chosen with "Question style" when starting a game (plus an optional poll):
- **Multiple choice**, **true or false**, **mixed**: as before.
- **Type the answer**: players type it. Capitals, accents and punctuation are ignored, one slip is forgiven on answers of 6+ letters (two on 12+), short answers and numbers must be exact. A card answer written "a / b" or "a; b" accepts either. The host sees the most common wrong answers.
- **Variety**: choice, true or false, type-in, and **put in order** wherever a card's answer is a list of 3 to 8 items (lines, "a; b; c", "a → b → c" or "1. … 2. …"). Ordering is all-or-nothing; players tap the items first to last.
- **Poll** (optional, asked first): a question and 2 to 6 options, no right answer, no points, no effect on streaks; the room sees the votes. Shown as a dot in the results CSV.
The accepted answers and the right order stay on the host's device until the question closes.

## As homework
In a class, set a task with the **Game** style: students play the same question types (choice, true or false, type-in, put in order) on their own, with points and streaks. The teacher gets how many were right, like a quiz. Needs migration `20261231250000_class_games.sql`.
