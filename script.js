const main = document.querySelector('main')
const article = document.querySelector('article')
const form = document.querySelector('form')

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

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const formData = new FormData(form)

  if(!formData.has('rating')) return

  const params = new URLSearchParams(formData)
  const url = new URL(window.location)

  url.search = params.toString()

  history.pushState({}, '', url)
  const rating = params.get('rating')

 const newHTML = /* html */ `
    <!-- Thank you state start -->
    <article>
      <div class="image-wrapper">
        <img class="rating-image" src="./images/illustration-thank-you.svg" alt="" role="presentation">
      </div>
      <p class="rating">You selected ${rating} out of 5</p>
      <h1>Thank you!</h1>
      <p>We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!</p>
    </article>
    <!-- Thank you state end -->
  `
  animateReplacement(main, newHTML);
})