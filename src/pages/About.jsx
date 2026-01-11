import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META ===== */}
      <Helmet>
        <title>Mohit Kumar Chhatar | B.Sc IST Student & Web Intern at AediaX</title>

        <meta
          name="description"
          content="Mohit Kumar Chhatar is a B.Sc IST student from Sambalpur, Odisha, and a Web Intern at AediaX Tech Private Limited with a strong interest in web development and modern technologies."
        />

        <meta
          name="keywords"
          content="Mohit Kumar Chhatar, BSc IST Student, Web Intern, AediaX Tech, Web Development Student, Odisha"
        />

        <meta name="author" content="Mohit Kumar Chhatar" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="About Mohit Kumar Chhatar" />
        <meta
          property="og:description"
          content="B.Sc IST student & Web Intern at AediaX Tech Private Limited from Odisha."
        />
        <meta property="og:type" content="profile" />
      </Helmet>

      {/* ===== CONTENT ===== */}
      <Box className={styles.aboutContainer}>
        {/* Title */}
        <Typography variant="h2" className={styles.title}>
          About Me
        </Typography>

        <Typography variant="h5" className={styles.subtitle}>
          B.Sc IST Student | Web Intern at AediaX Tech Private Limited
        </Typography>

        {/* Bio */}
        <Typography className={styles.bio}>
          Mohit Kumar Chhatar (born 14 Feb 2006) is a student from Belpahar, Odisha,
          currently pursuing a Bachelor of Science in Information Science and Telecommunication (B.Sc IST).
          He is passionate about web development, frontend technologies, and building
          modern, user-friendly web applications.
        </Typography>

        <Typography className={styles.bio}>
          He is currently working as a Web Intern at AediaX Tech Private Limited,
          where he is gaining real-world experience in website development,
          UI implementation, and professional project workflows.
        </Typography>

        {/* Cards Section */}
        <Box className={styles.cardContainer}>
          {/* Education */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Education
              </Typography>
              <Typography className={styles.cardText}>
                Bachelor of Science (B.Sc) in Information Science & Telecommunication (IST).
                Focused on core computing concepts, programming, and web technologies.
              </Typography>
            </CardContent>
          </Card>

          {/* Internship */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Internship
              </Typography>
              <Typography className={styles.cardText}>
                Web Intern at AediaX Tech Private Limited. Working on frontend
                development, responsive UI design, and gaining exposure to
                real-world software development practices.
              </Typography>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Technical Skills
              </Typography>
              <Typography className={styles.cardText}>
                HTML, CSS, JavaScript, React (Basics), UI Development,
                Git & GitHub (Basics), Responsive Web Design.
              </Typography>
            </CardContent>
          </Card>

          {/* Career Goal */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Career Objective
              </Typography>
              <Typography className={styles.cardText}>
                Aspiring web developer seeking continuous learning, hands-on
                experience, and opportunities to grow into a skilled frontend
                or full-stack developer.
              </Typography>
            </CardContent>
          </Card>

          {/* Personal Info */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Personal Details
              </Typography>
              <Typography className={styles.cardText}>
                📍 Sambalpur, Odisha <br />
                🎂 Date of Birth: 14 Feb 2006
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </>
  );
}

export default About;
