# Repaso — Algoritmia 2

## Project overview

This project is a JavaScript and Node.js programming review based on the case of **La Esquina**, a stationery store. It consists of seven independent console-based challenges designed to reinforce the concepts covered during Weeks 1 and 2 and the beginning of Week 3.

The exercises progress from basic variables and calculations to inventory management, reusable functions, and object-oriented programming.

## Author

- **Full name:** Alejandro Bedoya
- **Clan:** Ubuntu

## Technologies

- JavaScript (ES6+)
- Node.js
- Git and GitHub

## Challenges

| Challenge | Topic | Description |
| --- | --- | --- |
| [01](retos/challenge01.js) | Variables, data types and operators | Display product information, calculate VAT and total cost, update stock, and determine free shipping eligibility. |
| [02](retos/challenge02.js) | Conditionals and loops | Calculate quantity-based discounts and simulate weekly inventory sales. |
| [03](retos/challenge03.js) | Functions and error handling | Build reusable cash register functions, validate quantities, and handle exceptions. |
| [04](retos/challenge04.js) | Objects | Work with properties, nested objects, methods, references, and shallow copies. |
| [05](retos/challenge05.js) | Arrays and loops | List products, calculate total stock, find the most expensive product, search by code, and filter out-of-stock products using loops. |
| [06](retos/challenge06.js) | Array methods | Filter, search, accumulate, and sort inventory data using built-in array methods. |
| [07](retos/challenge07.js) | Classes and instances | Create a reusable Product class, manage independent stock, process sales, and filter available products. |

## Project structure

```text
repaso-algoritmia2/
├── README.md
└── challenges/
    ├── challenge01.js
    ├── challenge02.js
    ├── challenge03.js
    ├── challenge04.js
    ├── challenge05.js
    ├── challenge06.js
    └── challenge07.js
```

## Getting started

### Prerequisites

- Node.js installed (LTS version recommended)
- Git installed if cloning the repository

Check that Node.js is available:

```bash
node -v
```

### Run a challenge

Open a terminal in the repository root and execute a challenge using Node.js:

```bash
node retos/challenge01.js
```

Replace `challenge01.js` with the filename of the challenge you want to run.

### Run all challenges

On Bash or a compatible shell, execute:

```bash
for file in retos/challenge*.js; do
    echo "===== $file ====="
    node "$file"
    echo ""
done
```

Each challenge is independent and prints its results to the terminal. No external npm packages are required for the reference implementations.

## Learning objectives

- Understand JavaScript variables, data types, and operators.
- Apply conditional statements, loops, counters, and accumulators.
- Write reusable functions and handle invalid inputs.
- Work with objects, references, and arrays.
- Implement searching, filtering, and aggregation using loops and array methods.
- Understand classes, constructors, instances, and methods.
- Practice version control with individual commits for each challenge.

## Implementation notes

- Challenge 05 uses loops for inventory operations; `push()` is the only permitted array method.
- Challenge 06 uses built-in array methods instead of explicit loops.
- Challenge 07 introduces a reusable `Product` class and independent product instances.
- The filenames, identifiers, product labels, and console messages have been adapted to English while retaining the original numerical data and exercise logic.

## References

- [MDN — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [JavaScript.info](https://javascript.info/)
- [Node.js documentation](https://nodejs.org/docs/latest/api/)
