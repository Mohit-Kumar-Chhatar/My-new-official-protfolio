import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip
} from '@mui/material';

import LanguageIcon from '@mui/icons-material/Language';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import SchoolIcon from '@mui/icons-material/School';
import StorageIcon from '@mui/icons-material/Storage';
import PsychologyIcon from '@mui/icons-material/Psychology';

import styles from '../styles/Projects.module.css';

const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip
        key={i}
        label={t}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Projects() {
  const projects = [
    {
      title: "Portfolio & Resume",
      description:
        "A modern personal portfolio website built using React. Showcases skills, projects, experience, and contact information with SEO optimization & creating the resume with the help of overleaf .",
      tech: ['React', 'HTML', 'CSS', 'JavaScript', 'SEO'],
      icon: <LanguageIcon className={styles.icon} />,
      color: styles.blue
    },
    {
      title: "Cara Webpage (Frontend)",
      description:
        "A responsive frontend webpage for a cara-themed brand showcasing UI/UX design, layout structuring, and component-based development.",
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      icon: <LanguageIcon className={styles.icon} />,
      color: styles.green
    },
    {
      title: "Tomato Webpage (Frontend)",
      description:
        "A responsive frontend webpage for a Tomato-themed brand showcasing UI/UX design, layout structuring, and component-based development.",
      tech: ['HTML', 'CSS', 'JavaScript', 'React'],
      icon: <LanguageIcon className={styles.icon} />,
      color: styles.green
    },
    {
      title: "Professional Image Gallery Website",
      description:
        "A visually rich image gallery website focusing on layout design, responsiveness, and performance optimization.",
      tech: ['React', 'CSS', 'Responsive Design'],
      icon: <PhotoLibraryIcon className={styles.icon} />,
      color: styles.purple
    },
    {
      title: "AI-Based Online Examination Platform (Ongoing)",
      description:
        "An intelligent online examination system designed for colleges, focusing on automation, security, and AI-based evaluation. Currently under development.",
      tech: ['React', 'Python', 'AI/ML', 'Database'],
      icon: <PsychologyIcon className={styles.icon} />,
      color: styles.orange
    },
    {
      title: "College Practicals Project",
      description:
        "Frontend-based academic project developed for college practicals, demonstrating core web development concepts and UI structuring.",
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: <SchoolIcon className={styles.icon} />,
      color: styles.gray
    },
    {
      title: "FMOB Project",
      description:
        "A college-level project focused on frontend development concepts, layouts, and interactive UI elements.",
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: <StorageIcon className={styles.icon} />,
      color: styles.dark
    },
    {
      title: "ECEB Project",
      description:
        "An academic project built as part of coursework, emphasizing frontend structure, responsiveness, and user experience.",
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: <StorageIcon className={styles.icon} />,
      color: styles.red
    }
  ];

  const metaDescription = `Projects by Mohit Kumar Chhatar including portfolio websites, frontend applications, image gallery systems, and an AI-based online examination platform.`;

  return (
    <>
      <Helmet>
        <title>Projects | Mohit Kumar Chhatar – Frontend & AI Projects</title>

        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content="Mohit Kumar Chhatar projects, frontend projects, portfolio website, AI examination system, React projects, college projects"
        />

        <meta name="author" content="Mohit Kumar Chhatar" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Projects Portfolio - Mohit Kumar Chhatar",
            "description": "Frontend and academic projects by Mohit Kumar Chhatar",
            "numberOfItems": projects.length,
            "itemListElement": projects.map((project, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "CreativeWork",
                "name": project.title,
                "description": project.description,
                "keywords": project.tech.join(", "),
                "author": {
                  "@type": "Person",
                  "name": "Mohit Kumar Chhatar"
                }
              }
            }))
          })}
        </script>
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Work & Projects
        </Typography>

        <Typography className={styles.subtitle}>
          Frontend development, academic work, and AI-based systems
        </Typography>

        <Box className={styles.cards}>
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`${styles.card} ${project.color}`}
            >
              <CardContent>
                {project.icon}
                <Typography className={styles.cardTitle}>
                  {project.title}
                </Typography>
                <Typography className={styles.text}>
                  {project.description}
                </Typography>
                <TechStack tech={project.tech} />
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Projects;
