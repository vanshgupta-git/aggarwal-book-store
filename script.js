// LOGIN
function validateLogin() {
    //  Set your valid credentials here
    const validUsername = "admin";
      const validPassword = "admin@123";

      //  Get values entered by user
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      
      if (username === validUsername && password === validPassword) {
          // redirect if correct
        window.location.href = "index.html"; 
        return false; // prevent form default submission
      } else {
        alert("Invalid username or password. Try again!");
        return false; // stay on same page
    }
    }

//scroll effect
    window.addEventListener("scroll", function () {
        const navbar = document.querySelector(".navbar");
        const booksSection = document.getElementById("books-section");
        const authorSection = document.getElementById("authors-section");
    
        const scrollPos = window.scrollY + 150;
    
        const booksTop = booksSection.offsetTop;
        const authorTop = authorSection.offsetTop;
    
       
        navbar.classList.remove("scrolled", "scrolled1");
    
        if (scrollPos >= authorTop) {
            navbar.classList.add("scrolled1");
        } else if (scrollPos >= booksTop) {
            navbar.classList.add("scrolled");
        }
    });

    //add to cart

let cart = {};
let totalQuantity = 0;

const buyButtons = document.querySelectorAll('.buy-btn');
const cartCountDisplay = document.getElementById('cart-count');

buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const bookName = button.getAttribute('data-name');

        if (cart[bookName]) {
            cart[bookName] += 1;
        } else {
            cart[bookName] = 1;
        }


        totalQuantity++;
        cartCountDisplay.innerText = totalQuantity;

        console.log(`Added ${bookName}. Current Cart:`, cart);
        alert(`${bookName} added to cart! Total items: ${totalQuantity}`);
    });
});

// home scroll
document.querySelector(".home").addEventListener("click", function(e) {
    e.preventDefault();

    const section = document.getElementsByTagName('nav');

    window.scrollTo({
        top: section.offsetTop - 100,
        behavior: "smooth"
    });
});
// book scroll
document.querySelector(".book").addEventListener("click", function(e) {
    e.preventDefault();

    const section = document.getElementById("books-section");

    window.scrollTo({
        top: section.offsetTop - 100,
        behavior: "smooth"
    });
});
// author scroll
document.querySelector(".author").addEventListener("click", function(e) {
    e.preventDefault();

    const section = document.getElementById("authors-section");

    window.scrollTo({
        top: section.offsetTop - 80,
        behavior: "smooth"
    });
});