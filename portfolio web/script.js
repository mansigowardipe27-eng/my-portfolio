// Typing Effect

const words = [
  "Creative Developer",
  "Front-End Engineer",
  
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function type() {

  currentWord = words[wordIndex];

  if (!isDeleting) {
    typing.textContent =
      currentWord.substring(0, charIndex++);

    if (charIndex > currentWord.length) {
      isDeleting = true;

      setTimeout(type, 1500);
      return;
    }
  } else {

    typing.textContent =
      currentWord.substring(0, charIndex--);

    if (charIndex < 0) {
      isDeleting = false;
      wordIndex =
      (wordIndex + 1) % words.length;
    }
  }

  setTimeout(type,
    isDeleting ? 60 : 120);
}

type();

const projects = [
  
  
   {
    title: "Cafe Management ",
    description:
      "Collaborative Cafe management tool with real-time updates and project tracking.",
    image:
      "https://fruitbasket.limepack.com/blog/wp-content/uploads/2024/03/pexels-roman-odintsov-4551521-1.jpg",
       project_button: "./cafe-management/about.html",
    tags: ["HTML", "CSS", "Javascript"]
  },
  {
    title: "Portfolio Website",
    description:
      "Responsive portfolio website with animations and modern UI design.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tags: ["HTML", "CSS", "JavaScript"]
  }
];

let currentIndex = 0;

const image = document.getElementById("project-image");
const title = document.getElementById("project-title");
const description = document.getElementById("project-description");
const tagsContainer = document.getElementById("project-tags");
const project_button = document.querySelector(".project-btn");
const contact_btn = document.querySelector(".contact-btn");


     


const contact_btn2 = document.querySelector(".contact-btn2");



    contact_btn.onclick = ()=> {
    window.location.href = "./cafe-management/Contact.html";
    
    }

    contact_btn2.onclick = ()=> {
    window.location.href = "./cafe-management/Contact.html";
    }

    const contact3 = document.querySelector(".contact3");



    contact3.onclick = ()=> {
    window.location.href = "./cafe-management/Contact.html";
    }


function loadProject(index) {

      document.querySelector(".slide").style.opacity = "0";

        
  const project = projects[index];

    project_button.onclick = () => {
    window.location.href = project.project_button;
    }


  image.src = project.image;
  title.textContent = project.title;
  description.textContent = project.description;

  tagsContainer.innerHTML = "";


  project.tags.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsContainer.appendChild(span);
  });

   document.querySelector(".slide").style.opacity = "1";

  
}

document.querySelector(".next").addEventListener("click", () => {

  currentIndex++;

  if (currentIndex >= projects.length) {
    currentIndex = 0;
  }

  loadProject(currentIndex);
});

document.querySelector(".prev").addEventListener("click", () => {

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = projects.length - 1;
  }

  loadProject(currentIndex);
});

loadProject(currentIndex);