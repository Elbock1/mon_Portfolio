// 1. Défilement fluide (Lenis)
const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);
lenis.on("scroll", ScrollTrigger.update);

// 2. Curseur personnalisé fluide
const cursor = document.querySelector(".cursor");
const hoverTargets = document.querySelectorAll("a, button, .project-card");

window.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.15,
    ease: "power2.out",
  });
});

hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("hovered"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("hovered"));
});

// 3. Animation d'entrée du Hero (Nom + éléments)
const heroTl = gsap.timeline();

heroTl
  .from(".line span", {
    y: "100%",
    duration: 0.85,
    stagger: 0.14,
    ease: "power4.out",
  })
  .from(
    ".reveal-hero",
    {
      y: 24,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power3.out",
    },
    "-=0.45"
  );

// 4. Lévitation douce et continue des 4 badges autour de la photo
gsap.to(".tag-1", { y: -8, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
gsap.to(".tag-2", { y: 8, duration: 3.1, repeat: -1, yoyo: true, ease: "sine.inOut" });
gsap.to(".tag-3", { y: -7, duration: 2.9, repeat: -1, yoyo: true, ease: "sine.inOut" });
gsap.to(".tag-4", { y: 9, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });

// 5. Apparition des sections au défilement
gsap.utils.toArray(".reveal-up").forEach((elem) => {
  gsap.from(elem, {
    scrollTrigger: {
      trigger: elem,
      start: "top 86%",
      toggleActions: "play none none none",
    },
    y: 32,
    opacity: 0,
    duration: 0.75,
    ease: "power3.out",
  });
});

// 6. Effet magnétique sur les boutons pilules
document.querySelectorAll(".magnetic").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
    });
  });
});

// 7. Coordonnées : À REMPLIR
const CONTACT = {
  email: "bokodaniel20@gmail.com",
  telephone: "+33 7 46 29 20 89",
  linkedin: "https://linkedin.com/in/daniel-boko-924473326",
};

function lien(id, valeur, href, libelle) {
  const a = document.getElementById(id);
  if (valeur) a.href = href;
  a.append(valeur ? (libelle ? " : " + libelle : "") : " : à compléter");
}
lien("c-mail", CONTACT.email, "mailto:" + CONTACT.email, CONTACT.email);
lien("c-tel", CONTACT.telephone, "tel:" + CONTACT.telephone.replace(/\s/g, ""), CONTACT.telephone);
lien("c-in", CONTACT.linkedin, CONTACT.linkedin, "voir mon profil");

// 8. Pop-ups (contact et projets)
function ouvrir(id) {
  document.getElementById(id).showModal();
  lenis.stop();
}

document.querySelectorAll("[data-open]").forEach((b) =>
  b.addEventListener("click", () => ouvrir(b.dataset.open))
);

document.querySelectorAll(".project-card").forEach((card, i) => {
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.addEventListener("click", () => ouvrir("d-" + (i + 1)));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      ouvrir("d-" + (i + 1));
    }
  });
});

document.querySelectorAll("dialog").forEach((d) => {
  d.querySelector(".close").addEventListener("click", () => d.close());
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  d.addEventListener("close", () => lenis.start());
});