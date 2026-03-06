# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Frontend Mentor - Interactive rating component solution](#frontend-mentor---interactive-rating-component-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![Desktop](./desktop-screenshot.png)
[Desktop-rating](./desktop-screenshot-rating.png)
![Mobile](./mobile-screenshot.png)
![Mobile-rating](./mobile-screenshot-rating.png)

### Links

- Solution URL: [GitHub](https://github.com/juanhastier/interactive-rating-component)
- Live Site URL: [Interactive Rating Component](https://juanhastier.github.io/interactive-rating-component)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Media queries
- Web Animation API
- Dynamic JavaScript

### What I learned

I really enjoyed this challenge because I learned how to use the :has pseudo-class. Also, although I had seen it before, I solidified my knowledge with the Web Animation API.

```css
label:has(input:checked) {
  color: var(--grey-950);
  background-color: var(--orange-500);
}
```
```js
function animateReplacement(container, newHTML) {
  // We save a reference to the current element.
  const oldElement = container.firstElementChild;

  // Exit animation
  const animationExit = oldElement.animate(
    [
      { opacity: 1, transform: 'translateX(0)' },
      { opacity: 0, transform: 'translateX(20px)' }
    ],
    {
      duration: 300,
      easing: 'ease-out'
    }
  );
  
  // When the exit animation finishes, we replace
  animationExit.onfinish = () => {
    // Now we remove the old one and insert the new one.
    container.innerHTML = newHTML;

    const article = document.querySelector('article')
    article.className = 'rating-view'
    
    // Entrance animation for the new element
    const newElement = container.firstElementChild;
    newElement.animate(
      [
        { opacity: 0, transform: 'translateX(-20px)' },
        { opacity: 1, transform: 'translateX(0)' }
      ],
      {
        duration: 300,
        easing: 'ease-in'
      }
    );
  };
}
```

### Continued development

For now, I would like to continue my learning path at Frontend Mentor and thus solve increasingly complex challenges.

### Useful resources

- [MDN - Web Animation API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API) - TI really enjoyed studying on MDN, and I will continue to use it in the future.
- [CSS Tricks: CSS Flexbox Layout Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - This is an amazing article which helped me finally understand flexbox layout. I'd recommend it to anyone still learning this concept.
- [CSS Tricks: CSS Grid Layout Guide](https://css-tricks.com/complete-guide-css-grid-layout/) - This is an amazing article which helped me finally understand grid layout. I'd recommend it to anyone still learning this concept.

## Author

- Frontend Mentor - [@juanhastier](https://www.frontendmentor.io/profile/juanhastier)
