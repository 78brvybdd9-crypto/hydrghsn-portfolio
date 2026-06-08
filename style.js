window.addEventListener("scroll",()=>{

const glow1=document.querySelector(".glow1");

glow1.style.transform=
`translateY(${window.scrollY * 0.2}px)`;

  const strip = document.querySelector(".film");
  strip.style.transform =
    `translateY(${window.scrollY * 0.15}px) rotate(-10deg)`;
});

