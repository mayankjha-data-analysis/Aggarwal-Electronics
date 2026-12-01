console.log("Aggarwal Electronics Website Loaded Successfully!");

// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {
link.addEventListener("click", function(event) {

    const target = document.querySelector(
        this.getAttribute("href")
    );

    if (target) {
        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });
    }

});

});