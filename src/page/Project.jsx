import { useState } from 'react';
import { motion } from 'framer-motion';


const Project = () => {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (title) => {
    setExpanded(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const projects = [
    {
      title: 'CareerPilot – Job Application Tracker',
      description: 'Full-stack job tracking platform with dual authentication, AI-powered cover letter generation, recruiter CRM, and per-user data isolation. Actively used to track 250+ applications.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Next.js', 'React.js', 'MongoDB', 'NextAuth.js', 'Google Gemini API', 'Mongoose', 'REST APIs', 'OAuth 2.0', 'bcrypt', 'Vercel'],
      source: "https://github.com/Sh-Komal/job-hunt-hq",
      sourceText: "Source Code",
      liveLink: "https://myjoblog.vercel.app/",
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Avua – AI-Powered Hiring Platform',
      description: 'A scalable AI-driven hiring platform used by recruiters globally. Engineered and shipped core production features from scratch, including a dynamic drag-and-drop resume builder, real-time AI interview modules utilizing WebRTC & WebSockets, and role-based multi-tenant dashboards. Focused on optimizing complex state management, heavy API integrations, and driving user conversions.',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React.js', 'JavaScript', 'Redux', 'OpenAI API', 'WebRTC', 'OAuth 2.0', 'JWT', 'Stripe', 'Razorpay', 'Tailwind CSS', 'Java Spring Boot', 'MongoDB', 'AWS', 'Docker', 'Jenkins CI/CD'],
      source: "#",
      sourceText: "Private Repo",
      liveLink: "https://avua.com",
      gradient: 'from-indigo-500 to-blue-600'
    },
    {
      title: 'Expense Tracker Pro',
      description: 'Secure MERN-stack financial dashboard with JWT authentication, real-time Chart.js visual analytics, and automated Excel report exports. Deployed using Vercel and Render.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Chart.js'],
      source: "https://github.com/Sh-Komal/ExpenseTracker",
      sourceText: "Source Code",
      liveLink: "https://expensaitrax.vercel.app/login",
      gradient: 'from-emerald-500 to-cyan-600',
    }
  ];

  return (
    <>
      <section id="project" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Here are some of my recent projects that showcase my skills and passion for creating amazing web experiences
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {expanded[project.title] || project.description.length <= 190
                      ? project.description
                      : `${project.description.substring(0, 190)}...`}

                    {project.description.length > 190 && (
                      <button
                        onClick={() => toggleExpand(project.title)}
                        className="text-blue-600 font-semibold ml-2 hover:underline text-sm focus:outline-none"
                      >
                        {expanded[project.title] ? "See Less" : "See More"}
                      </button>
                    )}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4 mt-auto">
                    {project.liveLink && (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 text-sm font-medium"
                      >
                        <span>Live</span>
                      </motion.a>
                    )}
                    {project.source === "#" || !project.source ? (
                      <span className="text-sm font-medium text-gray-500 italic ml-2 flex items-center">
                        🔒 {project.sourceText || "Private Codebase"}
                      </span>
                    ) : (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 text-sm font-medium"
                      >
                        <span>{project.sourceText || "Source Code"}</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Project;
