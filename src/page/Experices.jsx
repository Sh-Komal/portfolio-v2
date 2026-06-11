import React from "react";
import { motion } from 'framer-motion';

const TimelineItem = ({ role, company, date, logo, points, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      className="flex flex-col md:flex-row gap-6 mb-12 max-w-4xl mx-auto"
    >
      {/* Timeline Line */}
      <div className="hidden md:flex flex-col items-center">
        <div className="w-14 h-14 border-4 border-blue-50 flex items-center justify-center bg-white rounded-full overflow-hidden shadow-md">
          {logo ? (
            <img
              src={logo}
              alt={company}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-bold text-xl text-blue-600">
              {company[0]}
            </span>
          )}
        </div>
        <div className="h-full w-0.5 bg-gradient-to-b from-blue-200 to-transparent mt-4 rounded"></div>
      </div>

      {/* Content */}
      <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex-1 border border-gray-100">
        <div className="flex items-center gap-4 mb-4 md:hidden">
          <div className="w-12 h-12 border-2 border-blue-50 flex items-center justify-center bg-gray-50 rounded-full overflow-hidden shrink-0">
             <span className="font-bold text-lg text-blue-600">
               {company[0]}
             </span>
          </div>
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{date}</p>
        </div>
        <p className="hidden md:block text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wider">{date}</p>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{role}</h3>
        <p className="text-lg font-medium text-gray-700 mb-6">{company}</p>

        <ul className="list-disc pl-5 space-y-3 text-gray-600">
          {points.map((point, i) => (
            <li key={i} className="leading-relaxed">{point}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Experices = () => {
  const data = [
    {
      role: "REACT.JS DEVELOPER",
      company: "Avua International Pvt. Ltd.",
      date: "avua.com • Sept 2023 - Jan 2026",
      logo: "", // Assuming no specific logo available
      points: [
        "Resume Builder — Real-time CV editor that drove $20,000 in direct conversions. Custom pagination engine calculating DOM heights for pixel-perfect PDF-like breaks, drag-and-drop section reordering with React DnD, multiple templates, live font customization, and one-click PDF export.",
        "GPT-Based Skill Assessment — AI-powered testing interface using OpenAI API; dynamic question generation per skill domain, timed sessions with auto-submit, automated scoring, and structured candidate report generation.",
        "Auth & Onboarding — End-to-end authentication with OAuth 2.0 (Google, LinkedIn), JWT session management, and multi-step onboarding flows for both candidate and recruiter personas.",
        "Candidate Vetting Pipeline — Full vetting UI — application review, shortlisting, multi-filter search (skills, experience, location), real-time status tracking, and instant state updates across recruiter dashboards.",
        "CV Analysis Pages — Resume upload and AI-powered parsing UI; structured improvement reports covering missing sections and keyword gaps.",
        "IAM & Multi-Tenant Dashboards — Role-based access control with hierarchical permissions, protected routes, multi-tenant dashboards, and request-approval workflows built with React Context.",
        "Payment Integration — Stripe and Razorpay subscription billing and payment processing integrated across candidate and recruiter plans.",
        "AI Interview Platform (Team) — Contributed to React candidate flow; OpenAI Real-Time Voice API integration, WebRTC and SDP exchange, automated report generation from transcripts.",
        "Performance & SEO — Core Web Vitals optimization via code splitting, lazy loading, React.memo, useMemo, useCallback — contributed to indexing 200,000+ SEO pages."
      ],
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            What I have done so far
          </p>
        </motion.div>

        <div className="relative">
          {data.map((exp, index) => (
            <TimelineItem key={index} index={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experices;