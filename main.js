

 document.addEventListener("DOMContentLoaded", (event) => {
  window.addEventListener('scroll', () => {
  document.querySelector('nav')
    .classList.toggle('glass-nav', window.scrollY > 400);
});
    gsap.registerPlugin(DrawSVGPlugin,ScrambleTextPlugin,ScrollTrigger,ScrollSmoother,SplitText,TextPlugin);
gsap.from("circle", {duration:0.5,stagger: 0.001,ease:"power2.inOut",scale:0.1,transformOrigin:"center"});

gsap.from(".line-appear", {delay:0.5,duration:2,stagger: 0.005,ease:"power2.inOut", drawSVG: 0});



const tabs = document.querySelectorAll(".acordeon-tab");
const blogLink = document.querySelectorAll(".blog-link");
const blogOverlay = document.querySelectorAll(".blog-overlay");
const blogPics = document.querySelectorAll(".blog-pic");
const blogButton = document.querySelectorAll(".blog-link-a");

  const defaultGrow = 0.0001
  const activeGrow = 1;

  blogLink.forEach((button,index) =>{
    button.addEventListener("mouseenter", () => {
    gsap.to(blogPics[index], {scale: 1.1, duration: 0.3, ease: "power2.inOut"});
    gsap.fromTo(blogOverlay[index], {opacity: 0}, {opacity: 1, duration: 0.3, ease: "power2.inOut"});  
    });
    button.addEventListener("mouseleave", () => {
    gsap.to(blogPics[index], {scale: 1, duration: 0.3, ease: "power2.inOut"});
    gsap.fromTo(blogOverlay[index], {opacity: 1}, {opacity: 0, duration: 0.3, ease: "power2.inOut"});  

    });

  })

    blogButton.forEach((button,index) =>{
    button.addEventListener("mouseenter", () => {
    gsap.to(blogPics[index], {scale: 1.1, duration: 0.3, ease: "power2.inOut"});
    gsap.fromTo(blogOverlay[index], {opacity: 0}, {opacity: 1, duration: 0.3, ease: "power2.inOut"});  
    });
    button.addEventListener("mouseleave", () => {
    gsap.to(blogPics[index], {scale: 1, duration: 0.3, ease: "power2.inOut"});
    gsap.fromTo(blogOverlay[index], {opacity: 1}, {opacity: 0, duration: 0.3, ease: "power2.inOut"});  

    });

  })

  gsap.from((".section-hero"),{
    padding:"0px",
    duration:1,
    ease:"power2.in",
  });

// Establece el primer tab como activo al iniciar
tabs[0].classList.add("active");
gsap.set(tabs[0], { flexGrow: activeGrow });
gsap.set(tabs[0].querySelector('.acordeon-content'), { opacity: 1, y: 0 });

tabs.forEach(tab => {
  tab.addEventListener("mouseenter", () => {
    // Si este tab ya está activo, no hagas nada
    if (tab.classList.contains("active")) return;

    tabs.forEach(t => {
      if (t === tab) {
        t.classList.add("active");

        gsap.to(t, { flexGrow: activeGrow, duration: 0.4,border:"1px solid rgba(95, 101, 148, 0.3)", ease: "power2.inOut" });
        gsap.fromTo(
          t.querySelector('.acordeon-content'),
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, delay: 0.2 }
        );
      } else {
        t.classList.remove("active");

        gsap.to(t, { flexGrow: defaultGrow,border:"1px solid rgba(150,150,150,0.1)", duration: 0.4, ease: "power2.inOut" });
        gsap.to(
          t.querySelector('.acordeon-content'),
          { opacity: 0, y: 20, duration: 0.3 }
        );
      }
    });
  });
});

    // Seleccionar el h1 y obtener el texto limpio
  const h1 = document.getElementById("scramble-text-original");

  gsap.fromTo(h1, 
    { y: -50, autoAlpha: 0 }, 
    {  y: 0, autoAlpha: 1, duration: 1, ease: "power2.inOut" } 
  )














   });
  // Aplicar efecto scramble
