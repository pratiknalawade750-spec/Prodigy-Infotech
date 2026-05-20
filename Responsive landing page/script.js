let hero = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (scrollY > 30) {
        hero.style.backgroundColor = "black";
        hero.style.color="white";
    }
    else {
        hero.style.backgroundColor = "paleturquoise";
        hero.style.color="Red";
    }
});