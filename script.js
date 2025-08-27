function parallaxScroll(){
  //how far the user scrolled
  const scrolled = window.scrollY;

  // the layers
  //moves at 0.2x speed slowest to farthest away, the background stars barely shift.
  document.querySelector('.layer-stars').style.transform = `translateY(${-(scrolled * 0.2)}px)`;


  // moves at 0.4x speed slightly faster than stars, looks like a mid-depth glow a bit
  document.querySelector('.layer-nebula').style.transform = `translateY(${-(scrolled * 0.4)}px)`;
  
  //glowing ring and moves faster, gives the illusion of being closer
  document.querySelector('.layer-ring').style.transform = `translateY(${-(scrolled * 0.6)}px)`;
  //the clack hole itself, the fastest
  document.querySelector('.layer-hole').style.transform = `translateY(${-(scrolled * 0.8)}px)`;

  // the debris near the hero
  document.querySelector('.d1').style.transform = `translateY(${-(scrolled * 0.3)}px)`;
  document.querySelector('.d2').style.transform = `translateY(${-(scrolled * 0.5)}px)`;
  document.querySelector('.d3').style.transform = `translateY(${-(scrolled * 0.7)}px)`;

  document.querySelector('.d4').style.transform= `translateY(${-(scrolled * 0.4)}px)`;

  // debris that are falling down the page
  document.querySelector('.d5').style.transform = `translateY(${-(scrolled * 0.2)}px)`;
  document.querySelector('.d6').style.transform = `translateY(${-(scrolled * 0.3)}px)`;

  document.querySelector('.d7').style.transform = `translateY(${-(scrolled * 0.25)}px)`;
  document.querySelector('.d8').style.transform = `translateY(${-(scrolled * 0.35)}px)`;
}
//function so it runs the user scrolls
window.addEventListener('scroll', parallaxScroll);
