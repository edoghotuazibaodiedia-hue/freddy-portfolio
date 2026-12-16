const homeLink = document.getElementById("homeLink")
const aboutLink = document.getElementById("aboutLink")
const skillsLink = document.getElementById("skillsLink")
const projectLink = document.getElementById("projectLink")
const contactLink = document.getElementById("contactLink")

homeLink.addEventListener("click", () => {
    homeLink.classList = "activeLink"

    aboutLink.classList = ''
    skillsLink.classList = ''
    projectLink.classList = ''
    contactLink.classList = ''

    window.location.href = "#heroSection"
});

aboutLink.addEventListener("click", () => {
    aboutLink.classList = "activeLink"

    homeLink.classList = ''
    skillsLink.classList = ''
    projectLink.classList = ''
    contactLink.classList = ''

    window.location.href = "#aboutContainer"
});

skillsLink.addEventListener("click", () => {
    skillsLink.classList = "activeLink"

    homeLink.classList = ''
    aboutLink.classList = ''
    projectLink.classList = ''
    contactLink.classList = ''

    window.location.href = "#skillsContainer"
});

projectLink.addEventListener("click", () => {
    projectLink.classList = "activeLink"

    homeLink.classList = ''
    aboutLink.classList = ''
    skillsLink.classList = ''
    contactLink.classList = ''

    window.location.href = "#projectContainer"
});

contactLink.addEventListener("click", () => {
    contactLink.classList = "activeLink"

    homeLink.classList = ''
    aboutLink.classList = ''
    skillsLink.classList = ''
    contactLink.classList = ''

    window.location.href = 'https://wa.me/2349131222864'
});


// SHOWING AN HIDING SIDE NAVIGATION

const menuBtn = document.getElementById("menuBtn")
menuBtn.addEventListener("click", () => {
    menuBtn.style.display = "none"
    showSideNav()
});

const body = document.body
const sideNav = document.getElementById("sideNav")
const overlay = document.getElementById("overlay")

function showSideNav(){
    sideNav.style.display = "flex"
    sideNav.classList = "showNav"
    overlay.style.display = "block"
    body.style.overflow = "hidden"
}

overlay.addEventListener("click", () => {
    hideSideNav()
});

function hideSideNav() {
    overlay.style.display = "none"
    sideNav.style.display = "none"
    sideNav.classList = ""
    menuBtn.style.display = "flex"
    body.style.overflow = "auto"
}