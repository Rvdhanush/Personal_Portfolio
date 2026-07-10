'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, TrendingUp } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      company: 'CropIn Technology Solutions',
      position: 'Data Science Intern',
      duration: 'Jun 2026 – Present',
      location: 'Bangalore, India',
      team: 'AI Labs Applied Research Team',
      products: [],
      achievements: [
        {
          title: 'Geospatial Foundation Model Evaluation',
          description: 'Evaluating 15+ geospatial foundation models (TerraMind, Presto, OLMoEarth) for satellite-based crop detection using Sentinel-1/Sentinel-2 imagery.',
          impact: 'Comprehensive benchmarking across multiple remote sensing architectures'
        },
        {
          title: 'Self-Supervised Learning Architecture Analysis',
          description: 'Analyzing self-supervised learning architectures and benchmark performance across remote sensing tasks to identify optimal models for agricultural applications.',
          impact: 'Driving model selection for satellite-based crop intelligence pipelines'
        }
      ],
      technologies: [
        'Python', 'PyTorch', 'Remote Sensing', 'Sentinel-1', 'Sentinel-2',
        'Geospatial ML', 'Self-Supervised Learning', 'Foundation Models'
      ]
    },
    {
      company: 'InCruiter India Pvt. Ltd.',
      position: 'Data Scientist Intern',
      duration: 'Nov 2025 – May 2026',
      location: 'Bengaluru, India',
      team: 'AI Services & Product Team',
      products: ['IncBot', 'IncScreen', 'IncServe'],
      achievements: [
        {
          title: 'STT/TTS Pipeline & Interview Call Scheduling',
          description: 'Architected STT/TTS pipeline for IncScreen telephonic AI interviews, benchmarking VAPI, Millis AI, Azure Speech, and Whisper across 7 Indian languages. Built InterviewCallScheduler agent with dynamic model distribution, edge-case handling, and SSML-tuned TTS.',
          impact: 'Sub-500ms TTS latency achieved in production telephonic interview pipeline'
        },
        {
          title: 'Proctoring, Lip-sync Evaluation & DSPy Scoring',
          description: 'Developed MTCNN proctoring pipeline (face/blur/lighting) for IncBot video interviews with real-candidate threshold tuning. Evaluated SyncNet, Wav2Lip, TalkNet, and LipFD lip-sync models. Implemented DSPy-based scoring optimization for candidate transcript evaluation.',
          impact: 'Automated visual integrity checks across video interview sessions, reducing manual review overhead'
        },
        {
          title: 'LLM Observability, CEFR Assessment & IncServe Benchmarking',
          description: 'Created unified LLM observability layer (LLMDecorator + UnifiedLLMService) with Structlog logging and Jinja2/Mako prompt templating. Developed CEFR English assessment module with 4-section question bank and time-constrained multi-level scoring. Benchmarked 120B reasoning model for IncServe CandidateFeedback, CodingFeedback, and InterviewApproval.',
          impact: 'Full structured observability across LLM calls covering latency, cost, token usage, and error traces'
        },
        {
          title: 'MLOps Observability & Workflow Automation',
          description: 'Established LLM/API observability architecture using Prometheus, Grafana, and Loki. Engineered workflow automation pipelines via n8n with Azure GPT-4.1, MongoDB, and 8+ API tools. Explored Azure custom voice cloning for regional TTS and constructed psychometric scoring modules with custom weightage schema.',
          impact: 'End-to-end monitoring and automated orchestration across AI product pipelines'
        }
      ],
      technologies: [
        'Python', 'VAPI', 'Millis AI', 'Azure Speech', 'Whisper', 'MTCNN',
        'DSPy', 'Structlog', 'Jinja2', 'LangChain', 'LangGraph', 'OpenAI API',
        'Prometheus', 'Grafana', 'Loki', 'n8n', 'MongoDB', 'FastAPI', 'Docker', 'Git'
      ]
    },
    {
      company: 'Schnell Energy',
      position: 'Data Science Intern',
      duration: 'Jul 2024 – Dec 2024',
      location: 'Coimbatore, India',
      team: 'Data Engineering & Analytics',
      products: [],
      achievements: [
        {
          title: 'Domain-Specific RAG Chatbot',
          description: 'Deployed domain-specific RAG chatbot using GPT-4 + FAISS with semantic retrieval and custom prompt engineering via FastAPI and Docker. Integrated with company knowledge base for field engineer query resolution.',
          impact: 'Improved field engineer query resolution by 50%'
        },
        {
          title: 'Real-time IoT ETL Pipelines on GCP',
          description: 'Built real-time IoT ETL pipelines on GCP (BigQuery, Pub/Sub, Cloud Functions). Optimized BigQuery schema with partitioning and clustering strategies for smart lighting telemetry.',
          impact: 'Improved query performance by 25% and reduced manual data effort by 30%'
        },
        {
          title: 'IoT Server Migration to GCP',
          description: 'Led IoT server migration to GCP, establishing scalable ETL architecture and automated data ingestion for smart lighting telemetry with real-time monitoring dashboards.',
          impact: 'Improved system reliability by 50% while achieving scalable cloud-native architecture'
        }
      ],
      technologies: [
        'Python', 'GCP', 'BigQuery', 'Pub/Sub', 'Cloud Functions', 'FastAPI',
        'Docker', 'GPT-4', 'FAISS', 'SQL', 'IoT', 'Tableau', 'Pandas', 'NumPy', 'Git'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="experience" className="section-padding section-light">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05, margin: "0px 0px -80px 0px" }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-4">
              Hands-on experience in building and deploying intelligent systems at scale
            </p>
          </motion.div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((experience, expIndex) => (
              <motion.div key={expIndex} variants={itemVariants} className="card">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div className="flex items-center gap-3 mb-4 lg:mb-0">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{experience.position}</h3>
                      <p className="text-xl text-primary-600 font-semibold">{experience.company}</p>
                      {experience.team && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">{experience.team}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{experience.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{experience.location}</span>
                    </div>
                  </div>
                </div>

                {/* Products */}
                {experience.products.length > 0 && (
                  <div className="mb-6 flex flex-wrap gap-2 items-center">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Products:</span>
                    {experience.products.map((product, i) => (
                      <span key={i} className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-md text-xs font-medium border border-indigo-200 dark:border-indigo-700">
                        {product}
                      </span>
                    ))}
                  </div>
                )}

                {/* Achievements */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">Key Achievements & Impact</h4>

                  {experience.achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="border-l-4 border-primary-200 pl-4 py-2"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <h5 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                            {achievement.title}
                          </h5>
                          <p className="text-gray-600 dark:text-gray-300 mb-2">
                            {achievement.description}
                          </p>
                          <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span className="text-green-700 dark:text-green-400 font-medium">
                              {achievement.impact}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Technologies Used */}
                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">Technologies & Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-medium border border-primary-200 dark:border-primary-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Future Focus */}
          <motion.div variants={itemVariants} className="mt-8 text-center">
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-primary-200 dark:border-primary-700">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                Looking Forward
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                I'm actively seeking full-time opportunities to apply my ML engineering skills in challenging environments,
                where I can contribute to building next-generation AI systems and continue growing as a professional.
                My internships across AI product development and data engineering have given me a strong foundation in
                building production-grade intelligent systems.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
