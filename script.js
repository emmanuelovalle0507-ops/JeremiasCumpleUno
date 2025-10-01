// Asegúrate de que el documento esté completamente cargado antes de ejecutar el script
document.addEventListener("DOMContentLoaded", function() {

    // Registrar el plugin de ScrollTrigger de GSAP para las animaciones al hacer scroll
    gsap.registerPlugin(ScrollTrigger);

    // Animación inicial del Hero con efectos más fluidos
    const tlHero = gsap.timeline({ defaults: { duration: 1, ease: "power3.out" } });
    
    tlHero.from("#hero h1", { y: -50, opacity: 0 })
          .from("#hero p", { y: 30, opacity: 0 }, "<0.3") // El "<0.3" hace que esta animación empiece 0.3 segundos antes de que la anterior termine
          .from("#hero button", { scale: 0.8, opacity: 0, rotation: -30 }, "<0.3");

    // Click para scroll a detalles con un efecto de rebote suave
    document.getElementById("verDetalles").addEventListener("click", () => {
        gsap.to(window, { duration: 1.5, scrollTo: "#detalles", ease: "power2.inOut" });
    });

    // Animaciones al hacer scroll mejoradas
    
    // Animación para la sección de Detalles
    gsap.from("#detalles", {
        opacity: 0,
        y: 100,
        scale: 0.95,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#detalles",
            start: "top 80%",
            toggleActions: "play none none none" // La animación solo se reproduce una vez
        }
    });

    // Animación de la Galería con un efecto de entrada más dinámico
    gsap.from("#galeria img", {
        opacity: 0,
        scale: 0.8,
        y: 50,
        rotation: 10,
        stagger: 0.15, // Un poco más rápido para un efecto más ágil
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: "#galeria",
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });

    // Animación para la sección de Confirmación
    gsap.from("#confirmacion", {
        opacity: 0,
        y: 80,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#confirmacion",
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
    
    // Animación para el mapa y otros elementos al final
    gsap.from(".map-container", {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: "power1.out",
        scrollTrigger: {
            trigger: ".map-container",
            start: "top 85%",
            toggleActions: "play none none none"
        }
    });

});