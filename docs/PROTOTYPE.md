# What the first prototype does

The first version of this app was a single page: the Hanzi notebook. The new app starts from it and rebuilds it in React, step by step. The prototype itself is not in this repository, and neither is its study content. This file only describes what it does.

## Topics

- The home page lists vocabulary topics, for example one per lesson.
- A topic is created by pasting text. One word per line: characters, pinyin and meaning, separated by `|`, a tab or a hyphen with a space on each side.
- Lines that start with `>` add an example sentence to the word above: characters, pinyin and meaning.
- Repeated words in a topic are ignored.

## Progress

- Each word has a level from 0 to 5.
- A right answer adds 1. A wrong answer takes away 2. The level never goes below 0 or above 5.
- Status shown to the user: new (never practised), learning, memorised (level 4 or more).
- Each round picks the words with the lowest level first, with a bit of randomness.
- Results are also counted per game: right, wrong, rounds played.

## Games

| Game    | What you do                                     |
| ------- | ----------------------------------------------- |
| Cards   | Flip the card, or type the answer               |
| Test    | Choose the right pinyin and the right meaning   |
| Listen  | Hear the word and choose it                     |
| Type    | Write the pinyin, the characters or the meaning |
| Match   | Join pairs against the clock                    |
| Draw    | Draw the character from memory                  |
| Strokes | Draw the character following the stroke order   |

- Draw and Strokes use Hanzi Writer. Stroke data comes from the `hanzi-writer-data` package. Its licence (Arphic Public License) must be credited.
- While drawing, the app says if a stroke is wrong, how many strokes are left and how many mistakes there were. After 3 mistakes on a stroke it can show a hint.
- Listen and the speaker buttons use the browser speech voice in Chinese (`zh-CN`), a bit slower than normal. If there is no Chinese voice, the app says so.

## Grammar

- Grammar points grouped by level, with a short explanation and example sentences.
- Two kinds of exercise: choose the missing word, and put the words of a sentence in order.

## Settings and saving

- Settings: show hints while drawing, voice options.
- Progress is saved on the device. When the user has an account, it is also saved in the account, and the newest copy wins.

## Rules for the new app

- The prototype is only for Chinese. The new app works for any language: the user picks a language and then sees its lessons. What the prototype calls topics are lessons in the new app.
- The app ships with a short example topic made up for this project, so a new user can try it.
- Each user adds their own notes by pasting them, like in the prototype.
