window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    const booksSection = document.getElementById("books-section");

    const sectionTop = booksSection.offsetTop;
    const scrollPos = window.scrollY + 100;

    if (scrollPos >= sectionTop) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
