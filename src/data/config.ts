const config = {
  title: "Dhruvin Patel | Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Dhruvin, a full-stack developer and creative technologist specializing in interactive web experiences, 3D animations, and innovative projects. Discover my latest work, including Coding Ducks, The Booking Desk, Ghostchat, and more. Let's build something amazing together!",
    short:
      "Discover the portfolio of Dhruvin, a full-stack developer creating interactive web experiences and innovative projects.",
  },
  keywords: [
    "Dhruvin",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "Coding Ducks",
    "The Booking Desk",
    "Ghostchat",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Spline",
    "Framer Motion",
  ],
  author: "Dhruvin Patel",
  email: "pateldhruvin2506@gmail.com",
  site: "https://dhruvinsportfolio.vercel.app",

  // for github stars button
  githubUsername: "Dhruvinpatel06",
  githubRepo: "Dhruvin-s_portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/PatelDhruvin_",
    linkedin: "https://www.linkedin.com/in/dhruvin-patel-14a741310/",
    instagram: "https://www.instagram.com/dhruvinpatel_25/?hl=en",
    github: "https://github.com/Dhruvinpatel06",
  },
};
export { config };
