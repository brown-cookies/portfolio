import { About } from '@/components/about';
import Background from '@/components/background';
import { Contact } from '@/components/contact';
import { Experience } from '@/components/experience';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Intro } from '@/components/intro';
import { Projects } from '@/components/projects';
import ProjectsSection from '@/components/section/project-section';
import { SectionDivider } from '@/components/section-divider';
import { TechStack } from '@/components/tech-stack';
import { ThemeToggle } from '@/components/theme-toggle';

const HomePage = async () => {
  return (
    <>
      <div className="relative min-h-screen text-gray-900 dark:text-white">
        {/* Background */}
        {/* <Background /> */}

        <div className="container mx-auto flex max-w-6xl flex-col items-center px-6">
          <Header />
          <Intro />
          <SectionDivider />
          <About />
          <TechStack />
          <Experience />
          <ProjectsSection />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </div>
      <ThemeToggle className="bg-background hidden sm:fixed sm:bottom-8 sm:right-8 sm:flex" />
    </>
  );
};

export default HomePage;
