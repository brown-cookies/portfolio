'use client';

import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

export function AboutMeBento() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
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
      y: [-15, 15, -15],
      x: [-5, 5, -5],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.section
      id="overview"
      className="relative mb-16 md:mb-24 lg:mb-32"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
    >
      {/* Enhanced Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="md:blur-4xl absolute right-4 top-10 size-16 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-xl md:right-16 md:top-20 md:size-24 md:from-blue-400/30 md:to-purple-400/30"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: '3s' }}
          className="absolute bottom-8 left-4 size-24 rounded-full bg-gradient-to-br from-green-400/15 to-cyan-400/15 blur-xl md:bottom-16 md:left-16 md:size-40 md:from-green-400/20 md:to-cyan-400/20 md:blur-2xl"
        />
        <motion.div
          variants={floatVariants}
          animate="animate"
          style={{ animationDelay: '6s' }}
          className="absolute left-1/3 top-1/2 hidden size-16 rounded-full bg-gradient-to-br from-pink-400/25 to-orange-400/25 blur-xl md:block"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10"
      >
        {/* Main Content Grid */}
        <div className="grid items-start gap-6 px-4 md:gap-8 lg:grid-cols-12">
          {/* Main Profile Section */}
          <motion.div variants={itemVariants} className="lg:col-span-8">
            <div className="space-y-6 md:space-y-8">
              {/* Introduction Card */}
              <div className="relative rounded-2xl border border-white/30 bg-gradient-to-br from-white/90 to-white/50 p-4 shadow-2xl backdrop-blur-xl md:rounded-3xl md:p-6 lg:p-8 dark:border-gray-700/40 dark:from-gray-800/90 dark:to-gray-900/50">
                {/* Decorative Elements */}
                <div className="absolute right-4 top-4 size-3 animate-pulse rounded-full bg-green-400 md:right-6 md:top-6 md:size-4"></div>
                <div className="absolute right-10 top-4 size-2 animate-pulse rounded-full bg-blue-400 delay-300 md:right-14 md:top-6 md:size-3"></div>
                <div className="absolute right-20 top-6 hidden size-2 animate-pulse rounded-full bg-purple-400 delay-500 md:block"></div>

                <div className="space-y-4 md:space-y-6">
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-900 sm:text-2xl md:mb-4 md:gap-3 md:text-3xl dark:text-white">
                      <span className="text-2xl sm:text-3xl md:text-4xl">
                        👋
                      </span>
                      Hello, I&apos;m Muhammad Ramazan
                    </h3>
                    <p className="mb-4 text-base leading-relaxed text-gray-600 md:mb-6 md:text-lg lg:text-xl dark:text-gray-300">
                      A passionate{' '}
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        Full Stack Developer
                      </span>{' '}
                      and
                      <span className="font-bold text-purple-600 dark:text-purple-400">
                        &nbsp; AI enthusiast
                      </span>{' '}
                      with
                      <span className="font-bold text-green-600 dark:text-green-400">
                        {' '}
                        5+ years
                      </span>{' '}
                      of experience crafting digital experiences that users
                      love.
                    </p>
                  </div>

                  {/* Expanded About Content */}
                  <div className="space-y-3 border-t border-gray-200/50 pt-4 md:space-y-4 md:pt-6 dark:border-gray-700/50">
                    <p className="text-sm leading-relaxed text-gray-700 md:text-base dark:text-gray-300">
                      I specialize in building scalable web and mobile
                      applications using React, Next.js, TypeScript, and modern
                      development technologies. I thrive on turning complex
                      problems into elegant solutions that users love.
                    </p>
                    <p className="text-sm leading-relaxed text-gray-700 md:text-base dark:text-gray-300">
                      Beyond work, I love exploring emerging technologies,
                      contributing to open-source projects, and mentoring
                      aspiring developers. I believe in continuous learning and
                      staying at the forefront of technological innovation.
                    </p>
                  </div>

                  {/* Skills Highlight */}
                  <div className="border-t border-gray-200/50 pt-4 md:pt-6 dark:border-gray-700/50">
                    <h4 className="mb-3 flex items-center gap-2 font-bold text-gray-900 md:mb-4 dark:text-white">
                      <Icon
                        icon="solar:lightning-bold"
                        className="size-4 text-yellow-500 md:size-5"
                        width={20}
                        height={20}
                      />
                      Core Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {[
                        'AI Integration',
                        'React',
                        'Next.js',
                        'TypeScript',
                        'Node.js',
                        'Python',
                        'AWS',
                        'UI/UX Design',
                        'Healthcare IT',
                      ].map((skill, index) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.2 + index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          className="rounded-lg border border-blue-200/50 bg-gradient-to-r from-blue-50 to-purple-50 px-3 py-1.5 text-xs font-medium text-gray-800 transition-all duration-300 hover:shadow-lg md:rounded-xl md:px-4 md:py-2 md:text-sm dark:border-blue-800/30 dark:from-blue-950/30 dark:to-purple-950/30 dark:text-gray-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Roles Grid */}
              <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="flex flex-col rounded-xl border border-blue-200/50 bg-gradient-to-br from-blue-50/80 to-blue-100/50 p-4 shadow-xl backdrop-blur-sm md:rounded-2xl md:p-6 dark:border-blue-800/30 dark:from-blue-950/30 dark:to-blue-900/20"
                >
                  <div className="mb-3 flex items-start gap-3 md:mb-4 md:gap-4">
                    <div className="rounded-lg bg-blue-500 p-2 shadow-lg md:rounded-xl md:p-3">
                      <Icon
                        icon="solar:code-bold"
                        className="size-5 text-white md:size-6"
                        width={24}
                        height={24}
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 md:text-lg dark:text-white">
                        Software Developer
                      </h4>
                      <p className="text-sm font-medium text-blue-600 md:text-base dark:text-blue-400">
                        Upwork Freelancer
                      </p>
                      <p className="mt-1 text-xs text-gray-600 md:text-sm dark:text-gray-400">
                        2020 — Present
                      </p>
                    </div>
                  </div>
                  <p className="mb-2 flex-1 text-xs leading-relaxed text-gray-700 md:mb-3 md:text-sm dark:text-gray-300">
                    Delivering high-quality projects across diverse domains,
                    specializing in web applications, API development, and cloud
                    integrations.
                  </p>
                  <div className="mt-auto flex items-center gap-2 text-xs md:text-sm">
                    <Icon
                      icon="solar:star-bold"
                      className="size-3 text-yellow-500 md:size-4"
                      width={16}
                      height={16}
                    />
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      Top Rated • 91% Success Score
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="flex flex-col rounded-xl border border-green-200/50 bg-gradient-to-br from-green-50/80 to-green-100/50 p-4 shadow-xl backdrop-blur-sm md:rounded-2xl md:p-6 dark:border-green-800/30 dark:from-green-950/30 dark:to-green-900/20"
                >
                  <div className="mb-3 flex items-start gap-3 md:mb-4 md:gap-4">
                    <div className="rounded-lg bg-green-500 p-2 shadow-lg md:rounded-xl md:p-3">
                      <Icon
                        icon="solar:hospital-bold"
                        className="size-5 text-white md:size-6"
                        width={24}
                        height={24}
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 md:text-lg dark:text-white">
                        HIMS Master Trainer
                      </h4>
                      <p className="text-sm font-medium text-green-600 md:text-base dark:text-green-400">
                        Public Health Organization
                      </p>
                      <p className="mt-1 text-xs text-gray-600 md:text-sm dark:text-gray-400">
                        2019 — Present
                      </p>
                    </div>
                  </div>
                  <p className="mb-2 flex-1 text-xs leading-relaxed text-gray-700 md:mb-3 md:text-sm dark:text-gray-300">
                    Leading digital transformation in healthcare, integrating
                    45+ radiology machines and training teams on modern HIMS and
                    PACS systems.
                  </p>
                  <div className="mt-auto flex items-center gap-2 text-xs md:text-sm">
                    <Icon
                      icon="solar:shield-check-bold"
                      className="size-3 text-blue-500 md:size-4"
                      width={16}
                      height={16}
                    />
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Healthcare IT Specialist
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Sidebar */}
          <motion.div
            variants={itemVariants}
            className="mt-6 space-y-6 lg:col-span-4 lg:mt-0"
          >
            {/* Contact Card */}
            <div className="rounded-2xl border border-white/30 bg-gradient-to-br from-purple-50/90 to-pink-50/90 p-6 shadow-xl backdrop-blur-sm dark:border-gray-700/40 dark:from-purple-950/30 dark:to-pink-950/30">
              <h4 className="mb-6 flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                <Icon
                  icon="solar:chat-round-dots-bold"
                  className="size-5 text-purple-500"
                  width={20}
                  height={20}
                />
                Let&apos;s Connect
              </h4>
              <div className="space-y-3">
                <motion.a
                  href="mailto:mramazan1@yahoo.com"
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-3 rounded-lg border border-white/20 bg-white/70 p-3 transition-all duration-300 hover:bg-white/90 dark:border-gray-700/30 dark:bg-gray-800/30 dark:hover:bg-gray-800/50"
                >
                  <div className="rounded-md bg-gradient-to-r from-orange-500 to-red-500 p-1 shadow-md transition-all group-hover:from-orange-600 group-hover:to-red-600">
                    <Icon
                      icon="solar:letter-bold"
                      className="size-4 text-white"
                      width={16}
                      height={16}
                    />
                  </div>
                  <div>
                    <div className="break-all text-sm font-bold text-gray-900 dark:text-white">
                      mramazan1@yahoo.com
                    </div>
                  </div>
                </motion.a>

                <motion.div
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex items-center gap-3 rounded-lg border border-white/20 bg-white/70 p-3 dark:border-gray-700/30 dark:bg-gray-800/30"
                >
                  <div className="rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 p-1 shadow-md">
                    <Icon
                      icon="solar:global-bold"
                      className="size-4 text-white"
                      width={16}
                      height={16}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                      mramazan.dev
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="flex items-center gap-3 rounded-lg bg-white/70 p-3 dark:bg-gray-800/30"
                >
                  <div className="rounded-md border border-white/20 bg-gradient-to-r from-red-500 to-pink-500 p-1 shadow-md dark:border-gray-700/30">
                    <Icon
                      icon="solar:map-point-bold"
                      className="size-4 text-white"
                      width={16}
                      height={16}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                      Islamabad, Pakistan
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Achievement Highlights */}
            <div className="rounded-2xl border border-white/30 bg-gradient-to-br from-amber-50/90 to-yellow-50/90 p-6 shadow-xl backdrop-blur-sm dark:border-gray-700/40 dark:from-amber-950/30 dark:to-yellow-950/30">
              <h4 className="mb-6 flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                <Icon
                  icon="solar:cup-star-bold"
                  className="size-5 text-amber-600"
                  width={20}
                  height={20}
                />
                Achievements
              </h4>
              <div className="space-y-4">
                {[
                  {
                    icon: 'solar:star-bold',
                    text: 'Top Rated on Upwork',
                    color: 'text-yellow-600',
                  },
                  {
                    icon: 'solar:cpu-bolt-bold-duotone',
                    text: 'Expert in AI Integration',
                    color: 'text-blue-600',
                  },
                  {
                    icon: 'solar:code-square-bold',
                    text: '50+ Projects Delivered',
                    color: 'text-green-600',
                  },
                ].map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 + index * 0.2 }}
                    className="group flex items-center gap-3 rounded-lg border border-white/20  bg-amber-100/70 p-3 transition-all duration-300 dark:border-gray-700/30 dark:bg-gray-800/30"
                  >
                    <Icon
                      icon={achievement.icon}
                      className={`${achievement.color} size-5`}
                      width={20}
                      height={20}
                    />
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-300">
                      {achievement.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Available for Hire */}
            <div className="rounded-2xl border border-white/30 bg-gradient-to-br from-emerald-50/90 to-cyan-50/90 p-6 shadow-xl backdrop-blur-sm dark:border-gray-700/40 dark:from-emerald-950/30 dark:to-cyan-950/30">
              <h4 className="mb-6 flex items-center gap-2 font-bold text-gray-900 dark:text-white">
                <Icon
                  icon="solar:rocket-bold"
                  className="size-5 text-emerald-600"
                  width={20}
                  height={20}
                />
                Available for Hire
              </h4>
              <div className="space-y-3.5">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.0 }}
                  className="group flex items-center gap-3 rounded-lg border border-white/20  bg-green-100/70 p-3 transition-all duration-300 dark:border-gray-700/30 dark:bg-gray-800/30"
                >
                  <Icon
                    icon="solar:check-circle-bold"
                    className="size-5 text-green-600"
                    width={20}
                    height={20}
                  />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-300">
                    Open to New Opportunities
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2 }}
                  className="group flex items-center gap-3 rounded-lg border border-white/20  bg-green-100/70 p-3 transition-all duration-300 dark:border-gray-700/30 dark:bg-gray-800/30"
                >
                  <Icon
                    icon="solar:planet-2-bold"
                    className="size-5 text-cyan-600"
                    width={20}
                    height={20}
                  />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-300">
                    Open to Relocation
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.4 }}
                  className="group flex items-center gap-3 rounded-lg border border-white/20  bg-green-100/70 p-3 transition-all duration-300 dark:border-gray-700/30 dark:bg-gray-800/30"
                >
                  <Icon
                    icon="solar:clock-circle-bold"
                    className="size-5 text-blue-600"
                    width={20}
                    height={20}
                  />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-300">
                    Remote & On-site Available
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
