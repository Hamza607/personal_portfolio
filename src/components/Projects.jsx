import React from "react";
import kidsonTheYard from "../assets/kidson.png";
import knowella from "../assets/knowella.png";
import tattoNight from "../assets/tatto.png";
import lukeTemple from "../assets/luke.png";
import newrich from "../assets/newrich.png";

const Projects = () => {
  const dataProject = [
    {
      Image: newrich,
      title: "New Rich",
      paragrapgh:
        "New Rich is a feature-rich social application that connects creators and learners on one platform. Users can share posts, images, and educational content, offer both free and paid courses, and engage through likes, comments, chat, and subscriptions. The app also allows saving favorite posts with bookmarks and includes dedicated dashboards for content creators, admins, and users, making it a complete social and learning ecosystem.",
      Link: "Visit Website",
      hreflink: "https://newrich.com/login",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "JavaScript",
        "Mantine UI",
        "Context Api",
        "React Router",
        "React Query",
        "React Hook Form",
        "React Toastify",
        "React Hot Toast",
        "React Icons",
      ],
    },
    {
      Image: knowella,
      title: "Knowella",
      paragrapgh:
        "This is the knowella Web Application this is done the angular js I Make it fully responsive.",
      Link: "Visit Website",
      hreflink: "https://app.knowella.com",
      technologies: ["Angular.js", "JavaScript", "API Integration"],
    },
    {
      Image: kidsonTheYard,
      title: "KidsonTheYard",
      paragrapgh:
        "This the kidson on the yard Web App through which People Can insert Data they can find many Tutor for Childs.",
      Link: "Visit Website",
      hreflink: "https://v1.kidsontheyard.dev/",
      technologies: ["React", "Node.js", "MongoDB", "Express.js"],
    },
    {
      Image: tattoNight,
      title: "Tatto Night",
      paragrapgh:
        "I created a website for a tattoo shop where you can book appointments with available artists. To use it, you need to register first, and once approved by the admin, you can search and access all artist records",
      Link: "Visit Website",
      hreflink: "https://tattonight.com/",
      technologies: ["React", "Node.js", "MongoDB", "Express.js", "JavaScript"],
    },
    {
      Image: lukeTemple,
      title: "Luke Temple",
      paragrapgh:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates consequuntur eum recusandae ducimus molestias",
      Link: "Visit Website",
      hreflink:
        "https://65a127dcbec86dbcc7b528c3--singular-scone-f8c454.netlify.app/",
      technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {dataProject.map((project, index) => (
          <div key={index} className="project-card glass">
            <div className="project-image">
              <img src={project.Image} alt={project.title} />
              <div className="project-overlay">
                <div className="project-links">
                  <a
                    href={project.hreflink}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.Link}
                  </a>
                </div>
              </div>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.paragrapgh}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
