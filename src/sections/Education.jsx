import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy, Medal, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Education Section */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">
              <GraduationCap size={32} />
            </div>
            <h2 className="text-3xl font-bold">Education</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                  <GraduationCap size={48} />
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-full w-fit">
                    {edu.duration}
                  </span>
                  {edu.marks && (
                    <span className="text-sm font-semibold text-secondary-foreground bg-secondary px-2 py-0.5 rounded-full w-fit">
                      {edu.marks}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                <p className="text-muted-foreground font-medium mb-3">{edu.institution}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements / Certifications Section Below */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">
              <Award size={32} />
            </div>
            <h2 className="text-3xl font-bold">Certifications & Achievements</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Academic Certifications */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <Award size={24} />
                </div>
                <h3 className="text-2xl font-bold">Academic</h3>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {portfolioData.achievements.academic.map((ach, idx) => (
                  <motion.a
                    key={idx}
                    href={ach.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-5 bg-card border border-border rounded-xl flex items-center justify-between hover:border-primary/50 hover:shadow-lg transition-all group/card"
                  >
                    <div>
                      <h4 className="font-bold text-lg group-hover/card:text-primary transition-colors">{ach.title}</h4>
                      <p className="text-sm text-muted-foreground">{ach.provider} • {ach.year}</p>
                    </div>
                    <div className="p-2 bg-primary/5 rounded-lg group-hover/card:bg-primary group-hover/card:text-white transition-all">
                      <ExternalLink size={18} />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Sports Certifications */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-secondary/10 text-secondary rounded-lg">
                  <Medal size={24} />
                </div>
                <h3 className="text-2xl font-bold">Sports</h3>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {portfolioData.achievements.sports.map((ach, idx) => (
                  <motion.a
                    key={idx}
                    href={ach.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-5 bg-card border border-border rounded-xl flex items-center justify-between hover:border-secondary/50 hover:shadow-lg transition-all group/card"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-lg group-hover/card:text-secondary transition-colors">{ach.title}</h4>
                      <p className="text-sm text-muted-foreground">{ach.provider} • {ach.year}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Trophy className="text-amber-500 opacity-20 group-hover/card:opacity-100 transition-opacity" size={24} />
                      <div className="p-2 bg-secondary/5 rounded-lg group-hover/card:bg-secondary group-hover/card:text-white transition-all">
                        <ExternalLink size={18} />
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
