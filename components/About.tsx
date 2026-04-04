'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Mail, MapPin, Mic, Eye, BarChart3 } from 'lucide-react'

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
    {
      icon: Mic,
      label: 'Multilingual STT/TTS',
      detail: 'VAPI · Millis AI · Azure · Whisper — 7 Indian languages'
    },
    {
      icon: BarChart3,
      label: 'LLM Observability',
      detail: 'Prometheus · Grafana · Loki — full call-level visibility'
    },
    {
      icon: Eye,
      label: 'AI Proctoring',
      detail: 'MTCNN face/blur/lighting detection for video interviews'
    }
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

            {/* Main narrative — the story */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="card h-full space-y-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                  </span>
                  Currently @ InCruiter, Bengaluru
                </div>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                  I'm part of InCruiter's AI Services team, building the infrastructure behind AI-driven interviews —
                  a <span className="font-semibold text-gray-900 dark:text-white">multilingual STT/TTS pipeline</span> that
                  benchmarks VAPI, Millis AI, Azure Speech, and Whisper across 7 Indian languages,
                  a <span className="font-semibold text-gray-900 dark:text-white">unified LLM observability layer</span> with
                  Prometheus, Grafana, and Loki, and <span className="font-semibold text-gray-900 dark:text-white">MTCNN-based
                  proctoring</span> for real-time video integrity checks across IncBot and IncScreen.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                  Before this, I was at Schnell Energy handling the data engineering layer — real-time IoT pipelines
                  on GCP, BigQuery schema design, and a RAG chatbot for field engineers built with GPT-4 + FAISS.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                  The through-line across everything I've built: I care most about the gap between a
                  working model and a system that actually holds up in production — pipelines, observability,
                  reliability, and the fine-tuning that makes models work on real data. My Tanglish ASR
                  fine-tune is a good example — targeted LoRA on Whisper-small that outperformed the
                  larger IndicWhisper baseline on code-switched speech, published on HuggingFace.
                </p>

                <button
                  onClick={() => window.location.href = 'mailto:veludhanush93@gmail.com?subject=Interested in Hiring - Dhanush Rathinavelu&body=Hi Dhanush,%0D%0A%0D%0AI came across your portfolio and would like to discuss potential opportunities.%0D%0A%0D%0ABest regards,'}
                  className="btn-primary inline-flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <Mail size={18} />
                  Get in Touch
                </button>
              </div>
            </motion.div>

            {/* Right column */}
            <motion.div variants={itemVariants} className="space-y-6">

              {/* Currently building */}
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
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-primary-600" />
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Education</h3>
                </div>
                <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm leading-snug">
                  MSc — Artificial Intelligence & Machine Learning
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Coimbatore Institute of Technology
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">2021 – 2026 · 82%</p>
                <div className="flex items-center gap-1 mt-3 text-xs text-gray-400 dark:text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span>Bengaluru, Karnataka</span>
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
