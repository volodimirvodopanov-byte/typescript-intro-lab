# typescript-intro-lab

## Description

A small console program for a personal library.
It stores a book title, an author name and whether the book is available,
and prints information about the book using two typed functions:

- `getBookInfo(title, author)` returns the string `Title — Author`
- `getAvailabilityMessage(isAvailable)` returns `Книга доступна` or `Книга выдана`

## How to run

1. Install dependencies:
   npm install
2. Compile TypeScript to JavaScript (output goes to `dist/`):
   npm run build
3. Run the program:
   npm start

Expected output:

    The Great Gatsby — F. Scott Fitzgerald
    Книга доступна
    Книга выдана

## TypeScript vs JavaScript: type checking

In JavaScript, types are checked only while the program runs.
If you call `getAvailabilityMessage("yes")`, JavaScript runs without any error
and prints `Книга доступна`, because a non-empty string is treated as true.

TypeScript checks types before the program runs, during compilation.
The same call gives an error:

    error TS2345: Argument of type 'string' is not assignable to parameter of type 'boolean'.

Because of `noEmitOnError: true`, no new JavaScript is created until the error is fixed.