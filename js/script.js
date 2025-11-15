document.addEventListener("DOMContentLoaded", function () {
  new Typed("#typed-text", {
    strings: [
      "Software Engineer.",
      "Code Artist.",
      "Problem Solver.",
      "Tech Enthusiast.",
      "I build clean, scalable systems.",
      "I turn coffee into code ☕💻.",
    ],
    typeSpeed: 50,
    backSpeed: 30,
    smartBackspace: true,
    backDelay: 2000,
    loop: true,
  });
  let skills = [
    // 🔹 Frontend
    {
      id: 0,
      name: "HTML5",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
    },
    {
      id: 1,
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
    },
    {
      id: 2,
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    },
    {
      id: 4,
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg",
    },
    {
      id: 5,
      name: "Vue.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original-wordmark.svg",
    },

    // 🔹 Backend
    {
      id: 6,
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg",
    },
    {
      id: 7,
      name: "Express.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original-wordmark.svg",
    },
    {
      id: 8,
      name: "PHP",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
    },
    {
      id: 9,
      name: "Laravel",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original-wordmark.svg",
    },

    // 🔹 Databases
    {
      id: 10,
      name: "MySQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
    },
    {
      id: 12,
      name: "MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original-wordmark.svg",
    },
    {
      id: 13,
      name: "Firebase",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain-wordmark.svg",
    },
    {
      id: 14,
      name: "Supabase",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original-wordmark.svg",
    },

    // 🔹 Tools & DevOps
    {
      id: 15,
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original-wordmark.svg",
    },
    {
      id: 16,
      name: "GitHub",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original-wordmark.svg",
    },

    // 🔹 Mobile Development
    {
      id: 19,
      name: "Flutter",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
    },
    {
      id: 20,
      name: "Dart",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg",
    },

    // 🔹 UI/UX Design
    {
      id: 21,
      name: "Figma",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    },

    // 🔹 Programming Languages
    {
      id: 22,
      name: "C++",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    },
    {
      id: 23,
      name: "Python",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg",
    },
    {
      id: 24,
      name: "Arduino",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original-wordmark.svg",
    },
  ];

  let projects = [
    {
      id: 0,
      name: "Cake Factory",
      image: "images/cake.jpg",
      repo: "https://github.com/AmrKhaled03/task30_N.git",
    },
    {
      id: 1,
      name: "Squeeze",
      image: "images/squeeze.jpg",
      repo: "https://github.com/AmrKhaled03/task26_N.git",
    },
    {
      id: 2,
      name: "Movies",
      image: "images/movies.jpg",
      repo: "https://github.com/AmrKhaled03/task27_N.git",
    },
    {
      id: 3,
      name: "Elmenu",
      image: "images/elmenu.jpg",
      repo: "https://github.com/AmrKhaled03/task44.git",
    },
  ];
let certifications = [
  { id: 0, name: "cer1", img: "images/IMG_3415.jpg" },
  { id: 1, name: "cer2", img: "images/IMG_3416.jpg" },
  { id: 2, name: "cer3", img: "images/IMG_3417.jpg" },
  { id: 3, name: "cer4", img: "images/IMG_3418.jpg" },
  { id: 4, name: "cer5", img: "images/IMG_3419.jpg" },
  { id: 5, name: "cer6", img: "images/IMG_3420.jpg" },
  { id: 6, name: "cer7", img: "images/IMG_3421.jpg" },
  { id: 7, name: "cer8", img: "images/IMG_3422.jpg" },
  { id: 8, name: "cer9", img: "images/IMG_3423.jpg" },
  { id: 9, name: "cer10", img: "images/IMG_3424.jpg" },
  { id: 10, name: "cer11", img: "images/IMG_3425.jpg" },
  { id: 11, name: "cer12", img: "images/IMG_3426.jpg" },
  { id: 12, name: "cer13", img: "images/IMG_3427.jpg" },
  { id: 13, name: "cer14", img: "images/IMG_3428.jpg" },
  { id: 14, name: "cer15", img: "images/IMG_3429.jpg" },
  { id: 15, name: "cer16", img: "images/IMG_3430.jpg" },
  { id: 16, name: "cer17", img: "images/IMG_3431.jpg" },
  { id: 17, name: "cer18", img: "images/IMG_3432.jpg" },
  { id: 18, name: "cer19", img: "images/IMG_3433.jpg" },
  { id: 19, name: "cer20", img: "images/IMG_3434.jpg" },
  { id: 20, name: "cer21", img: "images/IMG_3435.jpg" },
  { id: 21, name: "cer22", img: "images/IMG_3436.jpg" },
  { id: 22, name: "cer23", img: "images/IMG_3437.jpg" },
  { id: 23, name: "cer24", img: "images/IMG_3438.jpg" },
  { id: 24, name: "cer25", img: "images/IMG_3439.jpg" },
  { id: 25, name: "cer26", img: "images/IMG_3440.jpg" },
  { id: 26, name: "cer27", img: "images/IMG_3441.jpg" },
  { id: 27, name: "cer28", img: "images/IMG_3442.jpg" },
  { id: 28, name: "cer29", img: "images/IMG_3443.jpg" },
  { id: 29, name: "cer30", img: "images/IMG_3444.jpg" },
  { id: 30, name: "cer31", img: "images/IMG_3445.jpg" },
];
const getCertifications=()=>{
let certificationBox=document.getElementById("certifications-container");
certificationBox.innerHTML="";
certifications.forEach((certification)=>{
  certificationBox.innerHTML +=`
     <div class="col-lg-3 col-md-4 col-sm-6">
        <div class="card">
          <img src="${certification.img}" alt="${certification.name}" class="img-fluid" loading="lazy" width="100%" height="100%">
          <div class="card-body">
<a href="${certification.img}" class="btn btn-primary w-100" target="_blank" download>Download</a>
          </div>
        </div>
      </div>
  `;
})
}
getCertifications();
  const getProjects = () => {
    let projectsBox = document.getElementById("projects-container");
    projectsBox.innerHTML = "";
    projects.forEach((project) => {
      projectsBox.innerHTML += `
       <div class="col-lg-4 col-md-6 col-sm-12 g-2">
      <div class="card">
      <img src="${project.image}" alt="${project.name}" class="img-fluid" width="100%" loading="lazy">

        <div class="card-body">
          <h4 class="card-title">${project.name}</h4>
            <a href=${project.repo} class="btn btn-primary" target="_blank">Repo Link</a>
        </div>
      </div>
    </div>
      `;
    });
  };
  getProjects();
  const getSkills = () => {
    let skillsBox = document.getElementById("skills-container");
    skillsBox.innerHTML = "";
    skills.forEach((skill) => {
      skillsBox.innerHTML += `

    <div class="skill-image" id="skill-image">
  <img src=${skill.icon} alt="${skill.name}" title="${skill.name}" class="img-fluid" loading="lazy">
</div>

    
    `;
    });
  };
  getSkills();
  const sections = document.querySelectorAll("section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transform = "translateZ(50px) rotateX(0deg)";
          entry.target.style.opacity = "1";
        }
      });
    },
    { threshold: 0.1 }
  );
  sections.forEach((section) => {
    section.style.transform = "translateZ(-100px) rotateX(10deg)";
    section.style.opacity = "0";
    section.style.transition = "transform 0.8s ease, opacity 0.8s ease";
    observer.observe(section);
  });
});
