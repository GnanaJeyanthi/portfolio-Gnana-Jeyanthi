import { motion, useScroll, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Instagram, Download, ArrowRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Decorative Floating Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 left-10 w-24 h-24 border border-primary/20 rounded-2xl rotate-12 animate-float opacity-20 hidden lg:block"
      />
      <motion.div 
        style={{ y: y1, rotate: -12 }}
        className="absolute bottom-1/4 right-10 w-32 h-32 border border-accent/20 rounded-full animate-float opacity-20 hidden lg:block"
      />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 glass rounded-full border-primary/20 text-primary font-medium tracking-wider text-sm uppercase"
          >
            <Sparkles size={16} className="animate-pulse" />
            Software Engineering Student
          </motion.div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tighter leading-none">
            <span className="block text-foreground/80">Designing the</span>
            <span className="text-gradient drop-shadow-sm">Future Web</span>
          </h1>
          
          <div className="text-2xl md:text-4xl font-light text-muted-foreground mb-12 flex items-center justify-center gap-3">
            <TypeAnimation
              sequence={[
                'Fullstack Developer',
                2000,
                'Problem Solver',
                2000,
                'Java Developer',
                2000,
              ]}
              wrapper="span"
              className="font-bold text-foreground border-b-4 border-primary"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-10 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg flex items-center gap-3 transition-all"
            >
              View Work
              <ArrowRight size={20} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(var(--accent), 0.1)" }}
              whileTap={{ scale: 0.95 }}
              href={portfolioData.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border border-border glass rounded-xl font-bold text-lg flex items-center gap-3 transition-all"
            >
              <Download size={20} />
              Resume
            </motion.a>
          </div>

          <div className="flex items-center justify-center gap-8">
            {[
              { icon: Github, href: portfolioData.socials.github, label: 'GitHub' },
              { icon: Linkedin, href: portfolioData.socials.linkedin, label: 'LinkedIn' },
              { icon: Instagram, href: portfolioData.socials.instagram, label: 'Instagram' }
            ].map((social, index) => (
              <motion.a
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5, color: 'rgb(var(--primary))' }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="p-4 bg-card/50 border border-border rounded-2xl group-hover:border-primary/50 group-hover:shadow-lg transition-all">
                  <social.icon size={24} />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default Hero;
