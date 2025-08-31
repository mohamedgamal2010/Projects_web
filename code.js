window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY >= 50) {
        header.classList.add("actve");
    } else {
        header.classList.remove("actve");
    }
})

let nav_links = document.getElementById("links");

function Open_close_menu() {
    nav_links.classList.toggle("active");
}
