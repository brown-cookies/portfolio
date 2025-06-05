'use client';

import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';
import Link from 'next/link';

import { SectionHeading } from '@/components/section-heading';

const projects = [
  {
    title: 'Checkersvip.com',
    subtitle: 'Professional Online Checkers Platform',
    description:
      'A comprehensive multiplayer American checkers platform designed for competitive play with real-time communication capabilities. Currently undergoing official recognition process with the American Checkers Federation (ACF).',
    features: [
      'Real-time multiplayer gameplay with WebSocket technology',
      'Advanced drag-and-drop game mechanics using DnDKit',
      'Live chat system with emoji support and moderation',
      'Player ranking and tournament management system',
      'Spectator mode with real-time game observation',
      'Mobile-responsive design for cross-platform play',
      'Game replay and analysis tools',
      'Social features including friend lists and challenges',
    ],
    deliverables: [
      'Fully functional web application deployed on production',
      'Real-time multiplayer game engine',
      'User authentication and profile management',
      'Admin dashboard for game moderation',
      'Tournament management system',
      'Mobile-optimized responsive interface',
      'Integration with payment systems for premium features',
    ],
    tech: [
      'Next.js',
      'NextUI',
      'Tailwind CSS',
      'DnDKit',
      'Fastify',
      'Redis',
      'Socket.io',
      'PostgreSQL',
      'Prisma',
      'JWT Authentication',
      'Stripe API',
    ],
    github: 'https://github.com',
    live: 'https://checkersvip.com',
    gradient: 'from-blue-500 to-cyan-500',
    status: 'Live',
    category: 'Web Application',
    highlight: 'Featured',
    timeline: '6 months',
    clientType: 'Gaming Industry',
  },
  {
    title: 'AskRudy.ai',
    subtitle: 'AI-Powered Document Intelligence Platform',
    description:
      'An advanced RAG-based AI chatbot that revolutionizes document interaction through multilingual translation and intelligent conversation capabilities. Features cutting-edge OpenAI multimodal technology for screenshot analysis and real-time text translation.',
    features: [
      'RAG (Retrieval-Augmented Generation) architecture for accurate responses',
      'Multi-format document support (PDF, DOCX, TXT, images)',
      'OpenAI GPT-4 Vision integration for screenshot analysis',
      'Real-time multilingual translation (50+ languages)',
      'Intelligent document chunking and vector embeddings',
      'Conversational AI with context-aware responses',
      'Document highlighting and annotation tools',
      'Export capabilities for translations and summaries',
      'Collaborative workspace for team document analysis',
    ],
    deliverables: [
      'Production-ready AI chatbot platform',
      'Document processing pipeline with OCR capabilities',
      'Multi-language translation engine',
      'User dashboard with document management',
      'Subscription management with Stripe integration',
      'API documentation and integration guides',
      'Mobile-responsive Progressive Web App',
      'Analytics dashboard for usage tracking',
    ],
    tech: [
      'Next.js',
      'NextUI',
      'Vercel AI SDK',
      'React-PDF',
      'Firebase',
      'LangChain',
      'OpenAI GPT-4',
      'Pinecone',
      'Stripe',
      'Tesseract.js',
      'PDF.js',
      'Zustand',
    ],
    github: 'https://github.com',
    live: 'https://askrudy.ai',
    gradient: 'from-purple-500 to-pink-500',
    status: 'Live',
    category: 'AI Platform',
    highlight: 'Featured',
    timeline: '8 months',
    clientType: 'EdTech & Enterprise',
  },
];

export default function ProjectsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      x: [-5, 5, -5],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      className="relative mb-16 overflow-hidden md:mb-24 lg:mb-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.175,
        }}
        viewport={{
          once: true,
        }}
      >
        <SectionHeading
          heading="Featured Projects"
          content="Work I'm proud of — every project includes its own unique case study."
        />
      </motion.div>
      {/* Enhanced Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="md:blur-4xl absolute right-2 top-5 size-12 rounded-full bg-gradient-to-br from-purple-400/15 to-pink-400/15 blur-xl sm:size-16 md:right-16 md:top-20 md:size-32 md:from-purple-400/20 md:to-pink-400/20"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: '2s' }}
          className="absolute bottom-5 left-2 size-16 rounded-full bg-gradient-to-br from-blue-400/10 to-cyan-400/10 blur-xl sm:size-20 md:bottom-20 md:left-16 md:size-40 md:from-blue-400/15 md:to-cyan-400/15 md:blur-2xl"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: '4s' }}
          className="absolute right-1/3 top-1/3 hidden size-20 rounded-full bg-gradient-to-br from-green-400/20 to-emerald-400/20 blur-xl lg:block"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10"
      >
        {/* Full-Width Stacked Projects */}
        <div className="mx-auto max-w-7xl space-y-8 px-3 md:space-y-12 md:px-4 lg:space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="group"
            >
              <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/80 shadow-lg backdrop-blur-xl transition-all duration-500 hover:border-gray-300 hover:shadow-xl md:rounded-3xl md:shadow-xl md:hover:shadow-2xl dark:border-gray-700/40 dark:bg-gray-900/80 dark:hover:border-gray-600">
                {/* Project Header with Gradient */}
                <div
                  className={`relative bg-gradient-to-br ${project.gradient} p-4 sm:p-6 md:p-8 lg:p-10`}
                >
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[length:20px_20px] md:bg-[length:30px_30px]" />
                  </div>

                  {/* Floating tech icons - hidden on mobile */}
                  <div className="absolute inset-0 hidden opacity-20 transition-opacity duration-500 group-hover:opacity-30 md:block">
                    {[
                      { icon: 'logos:react', pos: { top: '15%', left: '80%' } },
                      {
                        icon: 'logos:nextjs-icon',
                        pos: { top: '60%', right: '4%' },
                      },
                      {
                        icon: 'logos:typescript-icon',
                        pos: { bottom: '20%', left: '75%' },
                      },
                      {
                        icon: 'logos:nodejs-icon',
                        pos: { top: '25%', right: '15%' },
                      },
                      {
                        icon: 'logos:tailwindcss-icon',
                        pos: { bottom: '30%', left: '85%' },
                      },
                      {
                        icon: 'logos:postgresql',
                        pos: { top: '40%', right: '20%' },
                      },
                      {
                        icon: 'simple-icons:langchain',
                        pos: { bottom: '10%', left: '70%' },
                      },
                      {
                        icon: 'logos:redis',
                        pos: { top: '20%', right: '25%' },
                      },
                      {
                        icon: 'logos:socket-io',
                        pos: { bottom: '25%', left: '90%' },
                      },
                      {
                        icon: 'logos:stripe',
                        pos: { top: '30%', right: '30%' },
                      },
                      {
                        icon: 'logos:vercel-icon',
                        pos: { bottom: '15%', left: '65%' },
                      },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-2xl text-white md:text-3xl"
                        style={item.pos}
                        animate={{
                          y: [0, -8, 0],
                          rotate: [0, 5, 0],
                        }}
                        transition={{
                          duration: 4 + i * 0.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <Icon
                          icon={item.icon}
                          width={24}
                          height={24}
                          className="md:size-8"
                        />
                      </motion.div>
                    ))}
                  </div>

                  <div className="relative z-10">
                    {/* Project Meta Info */}
                    <div className="mb-4 flex flex-wrap items-center gap-2 md:mb-6 md:gap-3">
                      <motion.span
                        className="rounded-full border border-white/30 bg-white/20 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm md:px-4 md:py-2 md:text-sm"
                        whileHover={{ scale: 1.05 }}
                      >
                        {project.category}
                      </motion.span>

                      {project.highlight && (
                        <motion.span
                          className="flex items-center gap-1 rounded-full border border-yellow-400/30 bg-yellow-500/20 px-2.5 py-1.5 text-xs font-semibold text-yellow-200 backdrop-blur-sm md:gap-2 md:px-4 md:py-2 md:text-sm"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Icon
                            icon="solar:star-bold"
                            width={12}
                            height={12}
                            className="md:size-4"
                          />
                          <span className="hidden sm:inline">
                            {project.highlight}
                          </span>
                        </motion.span>
                      )}

                      <motion.span
                        className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold backdrop-blur-sm md:gap-2 md:px-4 md:py-2 md:text-sm ${
                          project.status === 'Live'
                            ? 'border border-green-400/30 bg-green-500/20 text-green-200'
                            : 'border border-orange-400/30 bg-orange-500/20 text-orange-200'
                        }`}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div
                          className={`size-1.5 rounded-full md:size-2 ${
                            project.status === 'Live'
                              ? 'bg-green-400'
                              : 'bg-orange-400'
                          } animate-pulse`}
                        />
                        {project.status}
                      </motion.span>

                      <span className="rounded-full border border-white/20 bg-black/20 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm md:px-4 md:py-2 md:text-sm">
                        {project.timeline}
                      </span>

                      <span className="hidden rounded-full border border-white/20 bg-black/20 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:inline-block md:px-4 md:py-2 md:text-sm">
                        {project.clientType}
                      </span>
                    </div>

                    {/* Project Title & Description */}
                    <div className="mb-6 md:mb-8">
                      <h3 className="mb-2 text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                        {project.title}
                      </h3>
                      <p className="mb-3 text-sm font-medium text-white/90 sm:text-base md:mb-4 md:text-lg lg:text-xl xl:text-2xl">
                        {project.subtitle}
                      </p>
                      <p className="max-w-4xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
                        {project.description}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                      <Link
                        href={project.github}
                        className="flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/20 px-4 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:bg-white/30 hover:shadow-xl active:scale-95 md:gap-3 md:rounded-xl md:px-6 md:py-3"
                      >
                        <Icon
                          icon="solar:code-bold"
                          width={18}
                          height={18}
                          className="md:size-5"
                        />
                        <span>View Repository</span>
                      </Link>

                      <Link
                        href={project.live}
                        className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-gray-900 shadow-lg transition-all duration-300 hover:bg-gray-100 hover:shadow-xl active:scale-95 md:gap-3 md:rounded-xl md:px-6 md:py-3"
                      >
                        <Icon
                          icon="solar:arrow-up-outline"
                          width={18}
                          height={18}
                          className="md:size-5"
                        />
                        <span>Live Demo</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Project Details Content */}
                <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                  <div className="grid gap-6 md:gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* Features Section */}
                    <div>
                      <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900 md:mb-6 md:gap-3 md:text-xl lg:text-2xl dark:text-white">
                        <div className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 md:rounded-xl md:p-2">
                          <Icon
                            icon="solar:settings-bold"
                            className="size-[18px] text-white md:size-6"
                          />
                        </div>
                        <span>Key Features</span>
                      </h4>
                      <ul className="space-y-2.5 md:space-y-3">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: featureIndex * 0.1 }}
                            className="flex items-start gap-2.5 text-gray-700 md:gap-3 dark:text-gray-300"
                          >
                            <Icon
                              icon="solar:check-circle-bold"
                              className="mt-0.5 size-4 shrink-0 text-green-500 md:size-5"
                            />
                            <span className="text-sm leading-relaxed md:text-base">
                              {feature}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables Section */}
                    <div className="mt-6 lg:mt-0">
                      <h4 className="fo\nt-bold mb-4 flex items-center gap-2 text-lg text-gray-900 md:mb-6 md:gap-3 md:text-xl lg:text-2xl dark:text-white">
                        <div className="rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 p-1.5 md:rounded-xl md:p-2">
                          <Icon
                            icon="solar:delivery-bold"
                            className="size-[18px] text-white md:size-6"
                          />
                        </div>
                        <span>Deliverables</span>
                      </h4>
                      <ul className="space-y-2.5 md:space-y-3">
                        {project.deliverables.map(
                          (deliverable, deliverableIndex) => (
                            <motion.li
                              key={deliverableIndex}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: deliverableIndex * 0.1 }}
                              className="flex items-start gap-2.5 text-gray-700 md:gap-3 dark:text-gray-300"
                            >
                              <Icon
                                icon="solar:box-bold"
                                className="mt-0.5 size-4 shrink-0 text-blue-500 md:size-5"
                              />
                              <span className="text-sm leading-relaxed md:text-base">
                                {deliverable}
                              </span>
                            </motion.li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Tech Stack Section */}
                  <div className="mt-6 border-t border-gray-200/50 pt-6 md:mt-8 md:pt-8 lg:mt-12 dark:border-gray-700/50">
                    <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900 md:mb-6 md:gap-3 md:text-xl lg:text-2xl dark:text-white">
                      <div className="rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 p-1.5 md:rounded-xl md:p-2">
                        <Icon
                          icon="solar:code-bold"
                          className="size-[18px] text-white md:size-6"
                        />
                      </div>
                      <span>Technology Stack</span>
                    </h4>
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {project.tech.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: techIndex * 0.05 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="rounded-lg border border-gray-200 bg-gradient-to-r from-gray-100 to-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-700 transition-all duration-200 hover:shadow-md md:rounded-xl md:px-4 md:py-2 md:text-sm md:hover:shadow-lg dark:border-gray-600 dark:from-gray-800 dark:to-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
