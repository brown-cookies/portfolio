'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

import { Button } from '@/components/button';
import { ContainerTextFlip } from '@/components/container-text-flip';
import { Icons } from '@/components/icons';
import { Button as MovingButton } from '@/components/moving-border';
import { useSectionInView } from '@/hooks/use-section-in-view';

export const Intro = () => {
  const words = [
    {
      text: 'Hi!',
    },
    {
      text: "I'm",
    },
    {
      text: 'Mielle',
      className: 'text-blue-500 dark:text-blue-500',
    },
    {
      text: 'Almedejar',
      className: 'text-blue-500 dark:text-blue-500',
    },
  ];
  const { ref } = useSectionInView('Home');

  return (
    <section
      ref={ref}
      id="home"
      className="my-10 flex scroll-mt-96 flex-col items-center gap-5 text-center sm:mt-28"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: 'tween',
          duration: 0.2,
        }}
      >
        <Link
          href="#contact"
          className="flex items-center gap-3 rounded border px-3 py-1"
        >
          <span className="relative flex size-2">
            <span className="absolute flex size-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative flex size-2 rounded-full bg-green-400"></span>
          </span>
          <span className="font-mono text-sm">Available for work!</span>
        </Link>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading max-w-3xl text-4xl font-extrabold md:text-5xl"
      >
        Hi I&#39;m{' '}
        <span className="bg-gradient-to-r from-fuchsia-700 to-violet-600 bg-clip-text text-transparent">
          Mielle Almedejar
        </span>{' '}
        a Fullstack developer creating modern web apps.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
        }}
        className="text-muted-foreground max-w-xl"
      >
        A frontend developer based in the Poland. I&#39;m passionate about
        building modern web applications using Next.js, React, and Tailwind CSS.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
        }}
        className="flex flex-row gap-2"
      >
        <MovingButton
          size="lg"
          className="border-indigo-800 bg-indigo-950/[0.8]"
        >
          <Link href="#contact">Get in touch</Link>
          <Icons.arrowRight className="ml-2 size-4" />
        </MovingButton>
        <MovingButton
          variant="outline"
          size="lg"
          className="hidden border-indigo-800 bg-indigo-950/[0.8] sm:flex"
        >
          <a href="/michalskolak.pdf" download>
            Download CV
          </a>
          <Icons.download className="ml-2 size-4" />
        </MovingButton>
        <Button variant="outline" size="icon" asChild>
          <Link
            href="https://www.linkedin.com/in/micha%C5%82-skolak-06905524b"
            aria-label="Linkedin"
            target="_blank"
          >
            <Icons.linkedin className="size-5" />
          </Link>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <Link
            href="https://github.com/Skolaczk"
            aria-label="Github"
            target="_blank"
          >
            <Icons.github className="size-5" />
          </Link>
        </Button>
      </motion.div>
    </section>
  );
};
