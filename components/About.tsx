'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Mail, TrendingUp, Zap, User, Satellite, Brain, Leaf } from 'lucide-react'

const About = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const currentWork = [
    { icon: Satellite, label: 'Geospatial Foundation Models', detail: 'Evaluating TerraMind, Presto, OLMoEarth for satellite crop detection' },
    { icon: Brain,     label: 'Self-Supervised Learning',     detail: 'Benchmarking SSL architectures across remote sensing tasks' },
    { icon: Leaf,      label: 'Crop Intelligence',            detail: 'Sentinel-1/Sentinel-2 imagery for agricultural monitoring' },
  ]

  return (
    <section id="about" className="section-padding section-light relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05, margin: "0px 0px -80px 0px" }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Professional Summary */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="card h-full">
                {/* Currently badge */}
                <div className="flex items-center gap-2 text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                  </span>
                  Currently @ CropIn Technology, Bengaluru
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Professional Summary</h3>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                    I am a <span className="font-semibold text-primary-600">results-driven Machine Learning Engineer</span> with a proven track record of building and deploying intelligent systems at scale. With hands-on experience in deploying production-ready ML solutions, I specialize in building end-to-end ML workflows, real-time data pipelines, and LLM-powered applications that drive measurable business impact.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <div className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-primary-600" />
                      <span className="text-sm font-medium text-primary-700 dark:text-primary-300">Proven Impact</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                      <Zap className="w-5 h-5 text-primary-600" />
                      <span className="text-sm font-medium text-primary-700 dark:text-primary-300">Fast Execution</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={() => window.location.href = 'mailto:veludhanush93@gmail.com?subject=Interested in Hiring - Dhanush Rathinavelu&body=Hi Dhanush,%0D%0A%0D%0AI came across your portfolio and would like to discuss potential opportunities.%0D%0A%0D%0ABest regards,'}
                      className="btn-primary inline-flex items-center gap-2 w-full sm:w-auto justify-center"
                    >
                      <Mail size={20} />
                      Hire Me
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right column */}
            <motion.div variants={itemVariants} className="space-y-6">

              {/* What I'm building now */}
              <div className="card">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-4">
                  What I'm building now
                </h3>
                <div className="space-y-4">
                  {currentWork.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary-50 dark:bg-primary-900/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Education</h3>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">MSc in Artificial Intelligence & Machine Learning</h4>
                  <p className="text-gray-600 dark:text-gray-300">Coimbatore Institute of Technology</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">2021 – 2026 · 82%</p>
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
