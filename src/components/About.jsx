import React from "react";

const About = () => {
  const skills = [
    "React",
    "JavaScript",
    "TypeScript",
    "HTML/CSS",
    "SASS",
    "Tailwind CSS",
    "Git",
    "REST APIs",
    "Responsive Design",
    "UI/UX",
    "Mantine Ui",
    "Material UI",
    "Bootstrap",
    "Figma to Code",
    "Agile Methodologies",
    "Problem-Solving",
    "Team Collaboration",
    "Communication",
    "Continuous Learning",
    "Ant Design",
    "Next.js",
    "Redux",
    "Context API",
    "Shadcn UI",
  ];

  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content glass">
        <div className="about-text">
          <p>
            About Me With 3 years of dedicated experience as a React.js
            developer, I specialize in building responsive, user-friendly, and
            high-performance web applications. I am passionate about achieving
            goals, continuously learning, and staying up to date with modern
            front-end technologies.
          </p>
          <p>
            I thrive in collaborative environments and am eager to work
            alongside senior developers to exchange knowledge and refine my
            expertise. My focus is not only on contributing technical skills to
            enhance organizational success but also on growing professionally by
            embracing new challenges and innovative solutions.
          </p>
          <div className="skills">
            <h3>Skills & Technologies</h3>
            <div className="skill-tags">
              {skills.map((skill, index) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
