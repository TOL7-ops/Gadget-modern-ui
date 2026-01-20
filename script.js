const headphones = document.querySelectorAll('.headphone');
const hero = document.querySelector('.hero-section');

let current = 0;

setInterval(() => {
  const currentEl = headphones[current];

  currentEl.classList.remove('active');
  currentEl.classList.add('exit');

  current = (current + 1) % headphones.length;
  const nextEl = headphones[current];

  hero.style.backgroundColor = nextEl.dataset.color;

  setTimeout(() => {
    currentEl.classList.remove('exit');
    nextEl.classList.add('active');
  }, 200);

}, 3000);

// hambuger
const hamburger = document.querySelector('.hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = navMenu.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });


// Showcase animation

document.addEventListener('DOMContentLoaded', () => {
    const slice1 = document.getElementById('slice1');
    const slice2 = document.getElementById('slice2');
    const slice3 = document.getElementById('slice3');

    // Function to apply entry animations
    const enterAnimation = () => {
        slice1.classList.remove('animate-exit-top');
        slice2.classList.remove('animate-exit-bottom');
        slice3.classList.remove('animate-exit-right');
        
        slice1.classList.add('animate-enter-top');
        // Stagger the animations
        setTimeout(() => {
            slice2.classList.add('animate-enter-bottom');
        }, 300);
        setTimeout(() => {
            slice3.classList.add('animate-enter-right');
        }, 600);
    };

    // Function to apply exit animations
    const exitAnimation = () => {
        slice1.classList.remove('animate-enter-top');
        slice2.classList.remove('animate-enter-bottom');
        slice3.classList.remove('animate-enter-right');

        slice1.classList.add('animate-exit-top');
        // Stagger the animations
        setTimeout(() => {
            slice2.classList.add('animate-exit-bottom');
        }, 300);
        setTimeout(() => {
            slice3.classList.add('animate-exit-right');
        }, 600);
    };

    // Run the animations on page load, then loop
    enterAnimation();
    setInterval(() => {
        exitAnimation();
        // Delay the re-entry to allow exit animation to complete (1s + stagger time)
        setTimeout(enterAnimation, 1800); 
    }, 4000); // Repeat cycle every 4 seconds
});


// Size selection logic
const items = document.querySelectorAll('.size-item');

const ENTER_DURATION = 2600; // match your CSS transform transition
const HOLD_DURATION  = 2000;
const EXIT_DURATION  = 2000;

function runSizesAnimation() {
  // ENTER
  items.forEach(item => {
    item.classList.remove('exit');
    item.classList.add('enter');
  });

  // HOLD → EXIT
  setTimeout(() => {
    items.forEach(item => {
      item.classList.remove('enter');
      item.classList.add('exit');
    });
  }, ENTER_DURATION + HOLD_DURATION);

  // RESET
  setTimeout(() => {
    items.forEach(item => {
      item.classList.remove('exit');
    });
  }, ENTER_DURATION + HOLD_DURATION + EXIT_DURATION);
}

// run once immediately
runSizesAnimation();

// loop forever
setInterval(
  runSizesAnimation,
  ENTER_DURATION + HOLD_DURATION + EXIT_DURATION + 500
);



const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
  item.addEventListener('click', () =>{
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active')
  });
});


