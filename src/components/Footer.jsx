import { Github, Linkedin, Instagram, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-2xl font-bold text-gradient">
            Gnana Jeyanthi
          </div>
          
          <div className="flex items-center gap-6">
            <a href={portfolioData.socials.github} className="text-muted-foreground hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href={portfolioData.socials.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={portfolioData.socials.instagram} className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
          </div>

          <div className="text-muted-foreground text-sm flex items-center gap-1">
            © {currentYear} Made with <Heart size={14} className="text-red-500 fill-red-500" /> by {portfolioData.name}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
