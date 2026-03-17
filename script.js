gsap.registerPlugin(ScrollTrigger);//Registrar plugin
//Hacer una variable

let figura = document. getElementsByClassName("shape-fixed");
//Seteat el estado inicial de la figura

gsap.set(figura, {
    rotation:0,
    backgroundColor: "hsl(0, 100%, 50%)",//h=matiz, S=saturacion = Intencidad del color / L= Light 
    opacity: 1,
    borderRadius: "5%",

});

//Animacion a partir del scroll

gsap.to(figura, {
    rotation: 360,
    borderRadius:"50%",
    opacity:0.2,
    backgroundColor: "hsl(360, 100%, 50%)",
    ease: "none",
    scrollTrigger: {
        triger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true, //Enlasa mi timeline a mi scroll

    }
});