import { motion } from 'framer-motion';
import { Cpu, Code2, Palette, Terminal, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SkillCard = ({ skill, index }) => {
  const icons = {
    Frontend: <Code2 size={20} />,
    Tools: <Terminal size={20} />,
    Design: <Palette size={20} />,
    Backend: <Cpu size={20} />,
    Other: <Layers size={20} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative p-6 glass rounded-3xl border-white/5 hover:border-primary/30 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary/10 text-primary rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
            {icons[skill.category] || icons.Other}
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
            {skill.category}
          </span>
        </div>
        
        <h3 className="text-xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">
          {skill.name}
        </h3>
        
        <div className="w-full h-1 bg-border/30 rounded-full mt-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-primary to-accent"
          />
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-sm mb-4"
            >
              <div className="w-10 h-[2px] bg-primary" />
              Expertise
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
              Modern Tech <br /><span className="text-gradient">Stack & Mastery</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-sm font-medium leading-relaxed italic">
            "Pushing the boundaries of what's possible with the latest digital tools."
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioData.skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
