
/* =================================
   1. DARK / LIGHT MODE
================================= */

// Get the theme button
let themeBtn = document.getElementById("themeBtn");

// When button is clicked
themeBtn.onclick = function() {

    if (document.body.style.backgroundColor === "rgb(36, 21, 29)") {

        // Change to light mode
        document.body.style.backgroundColor = "#FFF1F3";
        document.body.style.color = "#501D32";

        themeBtn.innerText = "Dark Mode";

    } else {

        // Change to dark mode
        document.body.style.backgroundColor = "#24151D";
        document.body.style.color = "white";

        themeBtn.innerText = "Light Mode";

    }

};


/* =================================
   2. MOBILE MENU
================================= */

// Get menu button and navigation links
let menuBtn = document.getElementById("menuToggle");
let navMenu = document.getElementById("navLinks");

// When menu button is clicked
menuBtn.onclick = function() {

    if (navMenu.style.display === "block") {

        navMenu.style.display = "none";

    } else {

        navMenu.style.display = "block";

    }

};


/* =================================
   3. CONTACT FORM
================================= */

// Get contact form
let contactForm = document.getElementById("contactForm");

// When form is submitted
contactForm.onsubmit = function(event) {

    event.preventDefault();

    // Get input values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Check if fields are empty
    if (name === "" || email === "" || message === "") {

        alert("Please fill all fields!");

    } else {

        alert("Thank you " + name + "! Your message has been received.");

        contactForm.reset();

    }

};
