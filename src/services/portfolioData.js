// Portfolio data structure

export const portfolioData = {
  personalInfo: {
    name: "Mukesh Ullipalepu",
    profession: "Full Stack Developer",
    bio: "Passionate developer with expertise in modern web technologies. I love building scalable applications and solving complex problems.",
    resumeLink: "https://drive.google.com/file/d/198c9L8RizD9t6XHUlmEmoCsDP3cBo5NP/view?usp=drivesdk",
    socialLinks: {
      github: "https://github.com/MukeshUllipalepu",
      linkedin: "https://www.linkedin.com/in/mukesh-ullipalepu",
      twitter: "https://twitter.com",
      email: "mailto:john.doe@example.com"
    }
  },
  skills: [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "Python", level: 75 },
    { name: "CSS/HTML", level: 95 },
    { name: "MongoDB", level: 70 },
    { name: "Git", level: 85 },
    { name: "TypeScript", level: 75 }
  ],
  projects: [
    {
      id: 1,
      title: "Quizvers",
      description: "A fully interactive quiz web application featuring category-based questions, timer, progress tracking, theme switching, and persistent highscores stored in LocalStorage. Includes auto-resume functionality if the user reloads or quits mid-quiz.",
      image: "https://api.microlink.io/screenshot?url=https://quizvers.vercel.app/&width=800&height=600",
      tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
      repoLink: "https://github.com/MukeshUllipalepu/Quizvers",
      demoLink: "https://quizvers.vercel.app/"
    },
    {
      id: 2,
      title: "EduBoard",
      description: "A modern, responsive multi-student progress dashboard built with HTML, CSS, and JavaScript. Features student switching, subject progress tracking, attendance monitoring, GPA display, and upcoming deadlines.",
      image: "https://api.microlink.io/screenshot?url=https://edu-board-theta.vercel.app/&width=800&height=600",
      tech: ["HTML5", "CSS3", "JavaScript", "Font Awesome"],
      repoLink: "https://github.com/MukeshUllipalepu/EduBoard",
      demoLink: "https://edu-board-theta.vercel.app/"
    },
    {
      id: 3,
      title: "FoodMunch",
      description: "A responsive food delivery website built using Bootstrap and Flexbox. Features modern UI design with smooth animations, mobile-first approach, and clean layout for showcasing food items and services.",
      image: "https://via.placeholder.com/400x250/FF6B6B/FFFFFF?text=FoodMunch+Bootstrap+Project",
      tech: ["HTML5", "CSS3", "Bootstrap", "Flexbox"],
      repoLink: "https://github.com/MukeshUllipalepu/FOODMUNCH-using-BOOTSTRAP-FLEXBOX",
      demoLink: "#"
    }
  ]
}

