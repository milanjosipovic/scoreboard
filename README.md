# Basketball Scoreboard

[![HTML5](https://img.shields.io/badge/HTML5-E34C26?style=for-the-badge&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://www.ecmascript.org/)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-green?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1-blue?style=for-the-badge)](https://www.a11yproject.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

A beautiful, responsive basketball scoreboard built with modern web standards. This project demonstrates best practices in semantic HTML5, responsive CSS3 design, and clean JavaScript architecture.

---

## Table of Contents

- [Features](#features)
- [Architecture Overview](#architecture-overview)
- [Semantic HTML5 & Accessibility](#semantic-html5--accessibility)
- [CSS3 Strategy](#css3-strategy)
- [JavaScript & DRY Principle](#javascript--dry-principle)
- [Getting Started](#getting-started)
- [Acknowledgments](#acknowledgments)

---

## Features

✨ **Interactive Score Tracking** – Add points with responsive buttons for each team

📊 **Game Statistics** – Track period number, fouls, and countdown timer

🎨 **Responsive Design** – Optimized for desktop, tablet, and mobile devices

♿ **Accessibility First** – WCAG 2.1 compliant with semantic HTML and ARIA labels

🎯 **Clean Code** – DRY principle applied throughout JavaScript implementation

⚡ **Performance** – Lightweight, no external dependencies

---

## Architecture Overview

The Basketball Scoreboard follows a three-layer approach:

```
HTML (Structure)
    ↓
CSS (Presentation & Responsiveness)
    ↓
JavaScript (Behavior & State Management)
```

Each layer is independent and maintainable, making the codebase easy to understand and extend.

---

## Semantic HTML5 & Accessibility

### What is Semantic HTML5?

Semantic HTML5 means using the right HTML elements for the right purpose. Instead of wrapping everything in `<div>` tags, we use meaningful elements like `<section>`, `<output>`, and `<button>` that clearly describe their content.

### Our Implementation

**Step 1: Use Meaningful Elements**

We organized the scoreboard using semantic containers:

```html
<main class="scoreboard" aria-label="Basketball scoreboard">
  <section class="team" id="home-team" aria-labelledby="home-label">
    <h1 class="team__name" id="home-label">Home</h1>
    <output class="team__score">18</output>
    <!-- buttons and controls -->
  </section>
</main>
```

- `<main>` – Identifies the primary content of the page
- `<section>` – Groups related content (each team)
- `<output>` – Displays calculated or user-modified data (scores)
- `<button>` – Interactive elements with built-in keyboard support

**Step 2: Add ARIA Labels for Accessibility**

ARIA (Accessible Rich Internet Applications) attributes help people using screen readers understand interactive elements. We added:

- `aria-label` – Describes an element's purpose (e.g., "Add 1 point to home")
- `aria-labelledby` – Links a section to its heading for context

```html
<button 
  onclick="addPoints('btn-one', 1)" 
  type="button" 
  aria-label="Add 1 point to home"
>
  +1
</button>

<section aria-labelledby="home-label">
  <h1 id="home-label">Home</h1>
</section>
```

### Why This Matters

According to the [A11y Project](https://www.a11yproject.com/), approximately 1 in 4 adults in the United States have some type of disability. By using semantic HTML and ARIA labels, we ensure that people using assistive technologies (screen readers, voice commands, keyboard navigation) can fully enjoy the scoreboard.

**Key Benefits:**

- 🎯 **Screen Reader Compatibility** – Users hear meaningful descriptions
- ⌨️ **Keyboard Navigation** – Native `<button>` elements support Tab and Enter
- 🔍 **Search Engine Optimization** – Search engines understand page structure better
- 🧠 **Maintainability** – Code is self-documenting and easier to understand

---

## CSS3 Strategy

### Overall Approach

Our CSS strategy focuses on three pillars:

1. **Flexible Typography** – Using `clamp()` for fluid font sizes
2. **Grid Layout** – CSS Grid for responsive, manageable layouts
3. **Mobile-First Responsiveness** – Starting with mobile, enhancing for larger screens

### @font-face Property

Custom fonts make the scoreboard visually distinctive. We use the `@font-face` property to load a custom digital font:

```css
@font-face {
  font-family: "CursedTimerUlil-Aznm";
  src: url(./assests/fonts/cursed-timer-ulil-font/CursedTimerUlil-Aznm.ttf);
}
```

**Step by Step:**

1. Place your font file in the project folder
2. Declare the `@font-face` rule at the top of your CSS
3. Reference the font-family name anywhere you want to use it

```css
.team__score {
  font-family: "CursedTimerUlil-Aznm";
  font-size: clamp(48px, 12vw, 80px);
}
```

This creates a unique visual identity while keeping file sizes manageable.

### CSS Grid Layout

Grid is perfect for structured layouts. We use a 2-column grid for the teams and stat counters:

```css
.scoreboard {
  width: 100%;
  max-width: 1400px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);  /* Two equal columns */
  gap: clamp(30px, 6vw, 80px) clamp(20px, 5vw, 60px);
}
```

**Why Grid Over Flexbox?**

- **Grid** – Best for 2D layouts (rows AND columns)
- **Flexbox** – Best for 1D layouts (single direction)

**Step by Step:**

```
Step 1: Set display: grid
Step 2: Define columns with grid-template-columns
Step 3: Use gap for spacing between items
Step 4: Items flow into grid cells automatically
```

### Responsive Design with Clamp()

The `clamp(min, preferred, max)` function automatically scales values based on viewport size:

```css
/* Font scales between 28px and 48px depending on viewport */
font-size: clamp(28px, 8vw, 48px);

/* Gap scales between 20px and 60px */
gap: clamp(20px, 5vw, 60px);
```

**How It Works:**

- `28px` – Minimum size on very small screens
- `8vw` – Preferred size (8% of viewport width, scales smoothly)
- `48px` – Maximum size on large screens

**Mobile-First Approach:**

```css
/* Start with mobile defaults */
.team {
  min-height: clamp(150px, 30vh, 300px);
}

/* Add tablet/desktop enhancements */
@media (min-width: 1024px) {
  .team {
    min-height: clamp(200px, 40vh, 400px);
  }
}
```

**Benefits:**

- 📱 Looks great on all screen sizes
- ⚡ No JavaScript needed for responsive behavior
- 🎨 Smooth transitions between breakpoints

---

## JavaScript & DRY Principle

### Understanding DRY (Don't Repeat Yourself)

DRY is a fundamental principle: every piece of business logic should live in exactly one place. When logic is duplicated, maintaining it becomes a nightmare – change it in one place and forget the other, and you have a bug.

### Our Approach: One Function, Multiple Uses

**The Problem (Before DRY):**

The original code had six functions doing nearly identical work:

```javascript
function addOne() {
  count++;
  document.getElementById("btn-one").textContent = count;
}

function addTwo() {
  count += 2;
  document.getElementById("btn-one").textContent = count;
}

function addThree() {
  count += 3;
  document.getElementById("btn-one").textContent = count;
}

// And then again for btn-two... repeated!
```

**Problems with this approach:**

- 6 functions doing the same thing
- Hard to maintain (fix a bug in one place, miss another)
- Takes more code and memory
- Violates DRY principle

**The Solution (After DRY):**

We created a single, parameterized function:

```javascript
function addPoints(scoreId, points) {
  const scoreElement = document.getElementById(scoreId);
  const currentScore = Number(scoreElement.textContent);
  scoreElement.textContent = currentScore + points;
  updateLeader();
}
```

**Step by Step How It Works:**

```
Step 1: Accept parameters (scoreId, points)
  - scoreId: which team's score to update
  - points: how many points to add

Step 2: Get the score element
  - Find it by ID using getElementById()

Step 3: Convert text to number
  - Use Number() to safely convert "18" to 18
  - Without this, "18" + 2 = "182" (string concatenation)

Step 4: Update the display
  - Add the points and display the result

Step 5: Update leader highlighting
  - Call updateLeader() to refresh visual feedback
```

**HTML Implementation:**

```html
<!-- Home team buttons -->
<button onclick="addPoints('btn-one', 1)">+1</button>
<button onclick="addPoints('btn-one', 2)">+2</button>
<button onclick="addPoints('btn-one', 3)">+3</button>

<!-- Guest team buttons - reuse same function! -->
<button onclick="addPoints('btn-two', 1)">+1</button>
<button onclick="addPoints('btn-two', 2)">+2</button>
<button onclick="addPoints('btn-two', 3)">+3</button>
```

### Leading Team Highlighting

We update visual feedback whenever points change:

```javascript
function updateLeader() {
  const homeScore = Number(document.getElementById("btn-one").textContent);
  const guestScore = Number(document.getElementById("btn-two").textContent);

  document
    .getElementById("home-team")
    .classList.toggle("team--leading", homeScore > guestScore);
  
  document
    .getElementById("guest-team")
    .classList.toggle("team--leading", guestScore > homeScore);
}
```

**What It Does:**

- Compare scores
- Add "team--leading" class if team is ahead
- Remove class if team isn't ahead
- CSS styles make the leading team glow green

### Game Statistics (Timer, Fouls, Period)

For the timer, we follow the same DRY principle:

```javascript
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function toggleTimer() {
  if (timerInterval) {
    // Stop the timer
    clearInterval(timerInterval);
    timerInterval = null;
  } else {
    // Start the timer
    timerInterval = setInterval(() => {
      if (timeInSeconds > 0) {
        timeInSeconds--;
        updateTimerDisplay();
      }
    }, 1000);
  }
}
```

**Key Concepts:**

- `setInterval()` – Runs code every 1000ms (1 second)
- `clearInterval()` – Stops the timer
- `formatTime()` – Shared logic for displaying time (reused, not duplicated)

### Benefits of Our DRY Approach

| Issue | Before DRY | After DRY |
|-------|-----------|----------|
| **Lines of code** | 32 lines | 12 lines | 
| **Maintenance** | 6 places to fix | 1 place to fix |
| **Bug risk** | High (easy to miss a spot) | Low (fix once, fixes all) |
| **Readability** | Repetitive | Clear intent |
| **Reusability** | Low | High |

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies needed!

### Installation

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start tracking scores!

### File Structure

```
basketball-scoreboard/
├── index.html          (Semantic markup)
├── index.css           (Responsive styles)
├── index.js            (Behavior & state)
└── README.md          (This file)
```

### How to Use

1. **Add Points** – Click the +1, +2, or +3 buttons under each team
2. **Track Period** – Use + and − buttons to increment/decrement the period
3. **Record Fouls** – Track fouls for each team
4. **Manage Time** – Start/stop the countdown timer or reset it
5. **New Game** – Click "New Game" to reset all scores to 0

---

## Acknowledgments

We would like to extend a heartfelt thank you to the wonderful community at [Scrimba](https://scrimba.com/).

**Scrimba** is an incredible platform that makes learning web development interactive, engaging, and accessible to everyone. Their approach to teaching—with interactive screencasts, hands-on challenges, and a supportive community—has been instrumental in helping us build this project.

The Basketball Scoreboard project demonstrates many of the best practices and principles we've learned through Scrimba's courses. From semantic HTML to responsive CSS to clean JavaScript, every aspect of this code reflects the quality education and guidance we've received.

If you're interested in learning web development the right way, we highly recommend visiting [Scrimba.com](https://scrimba.com/) and joining their community. Whether you're a beginner or an experienced developer, Scrimba has something valuable to teach you.

**Thank you, Scrimba community, for empowering developers worldwide!** 💚

---

## Learning Resources

- [A11y Project – Web Accessibility](https://www.a11yproject.com/)
- [MDN: Semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)
- [MDN: ARIA Labeling](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes)
- [CSS Grid Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [Scrimba Web Development Courses](https://scrimba.com/)

---

## License

This project is open source and available under the MIT License.

---

**Made with ❤️ and care for accessibility**

*Last Updated: December 2026*
