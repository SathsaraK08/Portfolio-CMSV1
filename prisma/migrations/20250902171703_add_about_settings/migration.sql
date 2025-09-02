-- CreateTable
CREATE TABLE "about_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL DEFAULT 'About Me',
    "subtitle" TEXT NOT NULL DEFAULT 'Get to know me better',
    "description" TEXT NOT NULL DEFAULT 'I''m a passionate developer with a love for creating amazing digital experiences.',
    "image" TEXT,
    "skills" TEXT NOT NULL DEFAULT 'JavaScript, TypeScript, React, Next.js, Node.js',
    "experience" TEXT NOT NULL DEFAULT '3+ years of experience in web development',
    "education" TEXT NOT NULL DEFAULT 'Computer Science Graduate',
    "interests" TEXT NOT NULL DEFAULT 'Web Development, UI/UX Design, Open Source',
    "downloadCV" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
