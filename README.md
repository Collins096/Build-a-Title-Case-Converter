# Title Case Converter

A simple JavaScript program that converts a sentence into **Title Case**.

In Title Case:

* The **first letter** of each word is capitalized.
* The remaining letters are converted to lowercase.

Example:

```text
"javaScript is fun"
```

becomes:

```text
"Javascript Is Fun"
```

---

# Features

* Converts all words to title case
* Handles uppercase and lowercase input
* Uses loops, arrays, and string methods
* Beginner-friendly JavaScript project

---

# Technologies Used

* JavaScript

---

# Function Used

```javascript
function titleCase(str) {
  let words = str.toLowerCase().split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let titleWord = word[0].toUpperCase() + word.slice(1);
    result.push(titleWord);
  }

  return result.join(" ");
}
```

---

# How It Works

1. Converts the entire string to lowercase
2. Splits the sentence into individual words
3. Loops through each word
4. Capitalizes the first letter
5. Joins all words back into a sentence

---

# Example Usage

```javascript
console.log(titleCase("I'm a little tea pot"));
// I'm A Little Tea Pot

console.log(titleCase("sHoRt AnD sToUt"));
// Short And Stout

console.log(titleCase("HERE IS MY HANDLE HERE IS MY SPOUT"));
// Here Is My Handle Here Is My Spout
```

---

# Expected Output

```text
I'm A Little Tea Pot
Short And Stout
Here Is My Handle Here Is My Spout
```

---

# Project Objective

This project was built to practice:

* JavaScript functions
* String methods
* Arrays
* Loops
* Problem solving

---

# Author

Collins Mwangi
