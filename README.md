# Simple Tokenizer Frontend (JavaScript)

This is a minimal character-level tokenizer written in pure JavaScript, with a simple HTML/CSS interface for encoding text into token IDs and decoding token IDs back into text.

## Features
- **Custom vocabulary** (no ASCII code math — purely positional mapping)
- Supports:
  - Lowercase & uppercase letters (A–Z, a–z)
  - Digits (0–9)
  - Common punctuation and symbols
  - Space character
- Frontend interface with:
  - **Encode**: text → token IDs
  - **Decode**: token IDs → text
- Lightweight — no dependencies

## How It Works
The tokenizer builds two lookup maps from a predefined vocabulary:
- `charToId`: maps each character to a unique token ID
- `idToChar`: maps token IDs back to characters

Example:
```js
const vocabulary = [..."abc", ..."ABC", ..."012", " "];
const { charToId, idToChar } = buildTokenizer(vocabulary);

encode("aA0 "); // → [0, 3, 6, 9]
decode([0, 3, 6, 9]); // → "aA0 "

abcdefghijklmnopqrstuvwxyz
ABCDEFGHIJKLMNOPQRSTUVWXYZ
0123456789
~!@#$%^&*()_+-=[]{}|;:'",.<>?/\` (space at the end)
