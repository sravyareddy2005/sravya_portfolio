
// Mobile Navigation Menu

function toggleMenu() {

    let navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


// Close menu after clicking a navigation link

let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        let navLinks = document.getElementById("navLinks");

        navLinks.classList.remove("active");

    });

});
