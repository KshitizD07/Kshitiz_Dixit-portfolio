import { motion } from 'framer-motion';
import { MaskedLineReveal } from './MotionPrimitives';
import './Skills.css';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.06,
    },
  },
};

const CATEGORY_NODE_VARIANTS = [
  // 1. Cloud & DevOps: Drop down and settle
  {
    hidden: { opacity: 0, y: -26, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  },
  // 2. Backend & Databases: Slide in from left
  {
    hidden: { opacity: 0, x: -36, scale: 0.96 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  },
  // 3. Programming Languages: Spring pop-in from center
  {
    hidden: { opacity: 0, scale: 0.72 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 260, damping: 18 },
    },
  },
  // 4. Core CS & Fundamentals: Slide in from right with subtle tilt
  {
    hidden: { opacity: 0, x: 36, rotate: 1.5 },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
    },
  },
];

function Skills() {
  
  // 1. CLEANED DATA STRUCTURE
  // Removed all "level" tags. Now it's just a clean array of strings.
  const skillCategories = [
    {
      id: 1,
      category: "Cloud & DevOps",
      skills: ["Docker", "K8s", "AWS", "OCI", "CI/CD Pipeline", "Git / GitHub", "Linux", "Bash"]
    },
    {
      id: 2,
      category: "Backend & Databases",
      skills: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Prisma ORM", "RESTful APIs", "Socket.IO"]
    },
    {
      id: 3,
      category: "Programming Languages",
      skills: ["JavaScript", "Python", "C++", "SQL"]
    },
    {
      id: 4,
      category: "Core CS & Fundamentals",
      skills: ["Data Structures & Algorithms", "Operating Systems", "Networking & Security", "DBMS", "System Design Basics"]
    }
  ];
  
  return (
    <section className="skills section" id="skills">
      <div className="container">
        
        {/* Section Header */}
        <div className="skills-header">
          <MaskedLineReveal>
            <h2 className="section-title">Skills</h2>
          </MaskedLineReveal>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Technical capabilities and areas of expertise
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="skills-content">
          
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              className="skill-category"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              
              {/* Category Title */}
              <h3 className="category-title">{category.category}</h3>
              
              {/* Skills in this category */}
              <motion.div
                className="skills-grid"
                variants={gridVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                
                {/* 2. CLEANED JSX */}
                {/* Now simply maps over the strings directly without rendering any badges */}
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="skill-node"
                    variants={CATEGORY_NODE_VARIANTS[catIdx % CATEGORY_NODE_VARIANTS.length]}
                    whileHover={{ y: -3, transition: { duration: 0.18 } }}
                  >
                    
                    {/* Skill Name */}
                    <div className="skill-name">{skill}</div>
                    
                    {/* Decorative dot (will become node in Phase 3+) */}
                    <div className="skill-dot"></div>
                    
                  </motion.div>
                ))}
                
              </motion.div>
              
            </motion.div>
          ))}
          
        </div>
        
      </div>
    </section>
  );
}

export default Skills;