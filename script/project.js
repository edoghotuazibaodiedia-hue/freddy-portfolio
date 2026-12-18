const projects = [
    {
        id: 1,
        title: "Payment Tracker",
        description: "A minimalist app to track payment, calculate total and generate report",
        image : "images/projects/CSI_project.webp",
        technologies : ["HTML", "CSS", "JavaScript"],
        liveUrl : "#",
        gitHubUrl : "#",
        isResponsive : true,
        hasData: true,
        isUI : false
    },

    {
        id: 2,
        title: "WorkCheck Landing Page",
        description: "A modern freelance marketplace landing page showcasing services, freelancer profiles and project opportunities",
        image : "images/projects/workcheck_img.webp",
        technologies : ["HTML", "CSS",],
        liveUrl : "#",
        gitHubUrl : "#",
        isResponsive: false,
        hasData: false,
        isUI : true
    },

    {
        id: 3,
        title: "Music Ministry Landing Page",
        description: "A church music ministry landing page featuring ministry information, team profiles and testimonials",
        image : "images/projects/Stephens_Band_img.webp",
        technologies : ["HTML", "CSS",],
        liveUrl : "https://st-stephens-band.netlify.app/",
        gitHubUrl : "#",
        isResponsive: true,
        hasData: false,
        isUI : true
    },

    {
        id: 4,
        title: "CodersHub - Learning Progress Platform",
        description: "A developer learning platform featuring user registration, login, and personalized dashboard",
        image : "images/projects/codershub_dashboard.webp",
        technologies : ["HTML", "CSS", "JavaScript"],
        liveUrl : "#",
        gitHubUrl : "#",
        isResponsive : false,
        hasData: true,
        isUI : false
    },

    {
        id: 5,
        title: "OA Graphix - Graphic Design Website",
        description: "A developer learning platform featuring user registration, login, and personalized dashboard",
        image : "images/projects/OAGraphix_project.webp",
        technologies : ["HTML", "CSS", "JavaScript"],
        liveUrl : "https://oagraphix.netlify.app/",
        gitHubUrl : "#",
        isResponsive : true,
        hasData: false,
        isUI : true
    },

    {
        id: 6,
        title: "FreddyCodz Academy Web Development Learning Platform",
        description: "A web development academy website introducing beginners to coding through course overviews, learning  opportunites and student registration",
        image : "images/projects/FreddyCodzAcademy_img.webp",
        technologies : ["HTML", "CSS", "JavaScript"],
        liveUrl : "https://freddycodz-academy.netlify.app",
        gitHubUrl : "#",
        isResponsive : true,
        hasData: false,
        isUI : true
    },

    {
        id: 7,
        title: "To-Do List Applciation",
        description: "A simple task management app built with HTML, CSS, and JavaScript, featuring task creation, editing, deletion, completion tracking, and Local Storage persistence.",
        image : "images/projects/todo_list_project.webp",
        technologies : ["HTML", "CSS", "JavaScript"],
        liveUrl : "https://edoghotuazibaodiedia-hue.github.io/todo-list-app/",
        gitHubUrl : "https://github.com/edoghotuazibaodiedia-hue/todo-list-app",
        isResponsive : true,
        hasData: true,
        isUI : true
    },
]

const allFilterBtn = document.getElementById("allFilterBtn")
const responsiveFilterBtn = document.getElementById("responsiveFilterBtn")
const dataFilterBtn = document.getElementById("dateFilterBtn")
const uiBtn = document.getElementById("uiBtn")

const projectDisplayContainer = document.getElementById("projectDisplayContainer")

allFilterBtn.addEventListener("click", () => {
    allFilterBtn.classList.add("activeFilter")

    responsiveFilterBtn.classList.remove("activeFilter")
    dataFilterBtn.classList.remove("activeFilter")
    uiBtn.classList.remove("activeFilter")

    renderAllProjects()
});

function renderAllProjects(){
    projectDisplayContainer.innerHTML = ""

    for(const project of projects){
        const projectBox = document.createElement("div")
        projectBox.classList.add("projectBox")

        const projectImage = document.createElement("img")
        projectImage.classList.add("projectImage")
        projectImage.setAttribute("src", project.image)

        const projectTitle = document.createElement("h4")
        projectTitle.textContent = project.title

        const projectDescription = document.createElement("p")
        projectDescription.textContent = project.description

        const toolsContainer = document.createElement("div")
        toolsContainer.classList.add("toolsContainer")

        for(const tools of project.technologies){
            const toolCircle = document.createElement("span")
            
            const toolBtn = document.createElement("button")
            toolBtn.textContent = tools
            
            toolBtn.appendChild(toolCircle)
            toolsContainer.appendChild(toolBtn)
        }

        const viewBtn = document.createElement("button")
        viewBtn.classList.add("viewBtn")
        viewBtn.textContent = "View Live"
        viewBtn.onclick = () => {
            window.open(project.liveUrl, "_blank")
        }

        projectBox.appendChild(projectImage)
        projectBox.appendChild(projectTitle)
        projectBox.appendChild(projectDescription)
        projectBox.appendChild(toolsContainer)
        projectBox.appendChild(viewBtn)
        projectDisplayContainer.appendChild(projectBox)
    }
}

renderAllProjects()

responsiveFilterBtn.addEventListener("click", () => {
    responsiveFilterBtn.classList.add("activeFilter")

    allFilterBtn.classList.remove("activeFilter")
    dataFilterBtn.classList.remove("activeFilter")
    uiBtn.classList.remove("activeFilter")

    renderResponsiveProjects()
});

function renderResponsiveProjects(){
    projectDisplayContainer.innerHTML = ""

    const responsiveProjects = projects.filter(function(project) {
        return (
            project.isResponsive
        )
    });

    
    for(const project of responsiveProjects){
        const projectBox = document.createElement("div")
        projectBox.classList.add("projectBox")

        const projectImage = document.createElement("img")
        projectImage.classList.add("projectImage")
        projectImage.setAttribute("src", project.image)

        const projectTitle = document.createElement("h4")
        projectTitle.textContent = project.title

        const projectDescription = document.createElement("p")
        projectDescription.textContent = project.description

        const toolsContainer = document.createElement("div")
        toolsContainer.classList.add("toolsContainer")

        for(const tools of project.technologies){
            const toolCircle = document.createElement("span")
            
            const toolBtn = document.createElement("button")
            toolBtn.textContent = tools
            
            toolBtn.appendChild(toolCircle)
            toolsContainer.appendChild(toolBtn)
        }

        const viewBtn = document.createElement("button")
        viewBtn.classList.add("viewBtn")
        viewBtn.textContent = "View Live"
        viewBtn.onclick = () => {
            window.open(project.liveUrl, "_blank")
        }

        projectBox.appendChild(projectImage)
        projectBox.appendChild(projectTitle)
        projectBox.appendChild(projectDescription)
        projectBox.appendChild(toolsContainer)
        projectBox.appendChild(viewBtn)
        projectDisplayContainer.appendChild(projectBox)
    }
}

dataFilterBtn.addEventListener("click", () => {
    dataFilterBtn.classList.add("activeFilter")

    allFilterBtn.classList.remove("activeFilter")
    responsiveFilterBtn.classList.remove("activeFilter")
    uiBtn.classList.remove("activeFilter")

    renderDataProjects()
});

function renderDataProjects(){
    projectDisplayContainer.innerHTML = ""

    const dataProjects = projects.filter(function(project) {
        return (
            project.hasData
        )
    });

    
    for(const project of dataProjects){
        const projectBox = document.createElement("div")
        projectBox.classList.add("projectBox")

        const projectImage = document.createElement("img")
        projectImage.classList.add("projectImage")
        projectImage.setAttribute("src", project.image)

        const projectTitle = document.createElement("h4")
        projectTitle.textContent = project.title

        const projectDescription = document.createElement("p")
        projectDescription.textContent = project.description

        const toolsContainer = document.createElement("div")
        toolsContainer.classList.add("toolsContainer")

        for(const tools of project.technologies){
            const toolCircle = document.createElement("span")
            
            const toolBtn = document.createElement("button")
            toolBtn.textContent = tools
            
            toolBtn.appendChild(toolCircle)
            toolsContainer.appendChild(toolBtn)
        }

        const viewBtn = document.createElement("button")
        viewBtn.classList.add("viewBtn")
        viewBtn.textContent = "View Live"
        viewBtn.onclick = () => {
            window.open(project.liveUrl, "_blank")
        }

        projectBox.appendChild(projectImage)
        projectBox.appendChild(projectTitle)
        projectBox.appendChild(projectDescription)
        projectBox.appendChild(toolsContainer)
        projectBox.appendChild(viewBtn)
        projectDisplayContainer.appendChild(projectBox)
    }
}

uiBtn.addEventListener("click", () => {
    uiBtn.classList.add("activeFilter")

    allFilterBtn.classList.remove("activeFilter")
    responsiveFilterBtn.classList.remove("activeFilter")
    dataFilterBtn.classList.remove("activeFilter")

    renderUiProjects()
});

function renderUiProjects(){
    projectDisplayContainer.innerHTML = ""

    const uiProjects = projects.filter(function(project) {
        return (
            project.isUI
        )
    });

    
    for(const project of uiProjects){
        const projectBox = document.createElement("div")
        projectBox.classList.add("projectBox")

        const projectImage = document.createElement("img")
        projectImage.classList.add("projectImage")
        projectImage.setAttribute("src", project.image)

        const projectTitle = document.createElement("h4")
        projectTitle.textContent = project.title

        const projectDescription = document.createElement("p")
        projectDescription.textContent = project.description

        const toolsContainer = document.createElement("div")
        toolsContainer.classList.add("toolsContainer")

        for(const tools of project.technologies){
            const toolCircle = document.createElement("span")
            
            const toolBtn = document.createElement("button")
            toolBtn.textContent = tools
            
            toolBtn.appendChild(toolCircle)
            toolsContainer.appendChild(toolBtn)
        }

        const viewBtn = document.createElement("button")
        viewBtn.classList.add("viewBtn")
        viewBtn.textContent = "View Live"
        viewBtn.onclick = () => {
            window.open(project.liveUrl, "_blank")
        }

        projectBox.appendChild(projectImage)
        projectBox.appendChild(projectTitle)
        projectBox.appendChild(projectDescription)
        projectBox.appendChild(toolsContainer)
        projectBox.appendChild(viewBtn)
        projectDisplayContainer.appendChild(projectBox)
    }
}