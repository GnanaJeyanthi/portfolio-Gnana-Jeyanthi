import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative flex flex-col lg:flex-row gap-12 py-20 border-b border-border last:border-0"
    >
      <div className="flex-1 space-y-8">
        <div className="flex flex-wrap gap-3">
          {project.tech.map((t) => (
            <span key={t} className="px-4 py-1.5 glass rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-primary border-primary/20">
              {t}
            </span>
          ))}
        </div>
        
        <div className="space-y-4">
          <h3 className="text-5xl md:text-7xl font-black tracking-tighter group-hover:text-primary transition-colors duration-500">
            {project.title}
          </h3>
          <p className="text-xl text-muted-foreground max-w-xl font-medium leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex items-center gap-6 pt-4">
          <motion.a
            whileHover={{ scale: 1.1, rotate: 5 }}
            href={project.github}
            className="p-4 glass rounded-2xl border-white/5 hover:border-primary/50 transition-all"
          >
            <Github size={24} />
          </motion.a>
          <motion.a
            whileHover={{ x: 5, y: -5 }}
            href={project.link}
            className="flex items-center gap-2 text-xl font-bold group/link"
          >
            Live Demo
            <div className="p-2 bg-primary rounded-full group-hover/link:scale-125 transition-transform">
              <ArrowUpRight size={20} className="text-white" />
            </div>
          </motion.a>
        </div>
      </div>

      <div className="flex-1 relative group/image">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity" />
        <motion.div 
          whileHover={{ scale: 1.05, rotateY: -10, rotateX: 5 }}
          className="relative z-10 aspect-video rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-700"
        >
          <img
            src={project.image}
            alt={project.title}
            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-transparent" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-4 bg-background/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-8 mb-20">

          <div className="relative">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              className="h-[4px] bg-primary mb-4"
            />
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              Featured <br /><span className="text-gradient">Projects</span>
            </h2>
          </div>
        </div>

        <div className="space-y-0">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 text-center"
        >
          <a href="#" className="inline-flex items-center gap-4 text-3xl font-black tracking-tighter hover:text-primary transition-all group">
            View More Creations
            <ExternalLink className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
