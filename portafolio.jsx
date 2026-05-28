import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Download, Code2, Layers, User } from 'lucide-react';

// Datos de ejemplo (puedes adaptarlos o vincularlos a tus propios arrays)
const projects = [
  {
    title: "Proyecto Alpha",
    description: "Una aplicación web de alto rendimiento construida para optimizar flujos de trabajo.",
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "https://github.com/santiquiroga-s",
    demo: "https://tu-demo.com"
  },
  {
    title: "Modelado de Sistemas",
    description: "Diseño y estructura de software aplicando estándares UML y análisis de requerimientos.",
    tech: ["UML", "Software Design", "Scilab"],
    github: "https://github.com/santiquiroga-s",
    demo: "https://tu-demo.com"
  }
];

const skills = [
  { category: "Frontend", items: ["React", "JavaScript", "Tailwind CSS", "HTML5/CSS3"] },
  { category: "Backend & Herramientas", items: ["Node.js", "Git", "GitHub", "Scilab", "UML"] }
];

export default function PortfolioSantiagoQuiroga() {
  const [showMiniName, setShowMiniName] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  // 1. Detectar scroll para mostrar/ocultar el nombre pequeño en el Header
  useEffect(() => {
    const handleScroll = () => {
      // Si scrolleamos más de 300px (donde el banner principal ya no se ve), aparece el mini nombre
      if (window.scrollY > 300) {
        setShowMiniName(true);
      } else {
        setShowMiniName(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Lógica para el cursor personalizado
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Función para Scroll Suave nativo al hacer clic en el menú
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30 overflow-x-hidden relative">
      
      {/* CURSOR PERSONALIZADO (Se oculta en pantallas táctiles) */}
      <div 
        className="hidden md:block fixed top-0 left-0 w-8 h-8 border border-blue-400 rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />
      <div 
        className="hidden md:block fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* FONDO ANIMADO SUTIL (Efecto código/tecnológico en movimiento) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.4, 0.8, 0.4] 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex flex-col justify-around text-[10px] font-mono text-blue-500/10 select-none px-4"
        >
          <div>const developer = "Santiago Quiroga";</div>
          <div className="text-right">if (learning) grow();</div>
          <div>portfolio.map(project =&gt; render(project));</div>
        </motion.div>
      </div>

      {/* HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-900 z-40 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Nombre Condicional con Animación */}
          <div className="h-8 flex items-center">
            <AnimatePresence>
              {showMiniName && (
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"
                >
                  Santiago Quiroga
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Menú de Navegación con Scroll Suave */}
          <nav className="flex gap-6 text-sm font-medium text-slate-400">
            <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Sobre mí</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-white transition-colors">Tecnologías</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-white transition-colors">Proyectos</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contacto</button>
          </nav>
        </div>
      </header>

      {/* HERO SECTION (Presentación Principal) */}
      <section className="relative max-w-6xl mx-auto px-6 pt-40 pb-24 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-400 font-mono text-sm tracking-wider uppercase bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Disponible para trabajar
          </span>
          {/* Nombre Grande */}
          <h1 className="text-5xl md:text-7xl font-extrabold mt-6 mb-4 tracking-tight">
            Hola, soy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">Santiago Quiroga</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            Developer enfocado en crear soluciones tecnológicas eficientes, modelado de software estructurado y análisis lógico.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              Contrátame
            </button>
            <a 
              href="/tu-cv.pdf" // Reemplaza por la ruta real de tu archivo PDF
              download
              className="flex items-center gap-2 border border-slate-700 hover:border-slate-500 bg-slate-900/50 px-6 py-3 rounded-xl font-semibold transition-all active:scale-95"
            >
              <Download size={18} /> Descargar CV
            </a>
          </div>
        </motion.div>
      </section>

      {/* SECCIÓN: SOBRE MÍ */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/40 border border-slate-900 rounded-3xl p-8 md:p-12 backdrop-blur-md"
        >
          <div className="flex items-center gap-3 mb-6">
            <User className="text-blue-400" />
            <h2 className="text-3xl font-bold">Sobre mí</h2>
          </div>
          <p className="text-slate-400 text-lg leading-relaxed max-w-4xl">
            Me apasiona transformar problemas complejos en código limpio y arquitecturas bien diseñadas. Cuento con una sólida base en análisis lógico, sistemas de ecuaciones lineales y modelado técnico bajo estándares UML, lo que me permite abordar el desarrollo de software desde una perspectiva analítica y sumamente organizada.
          </p>
        </motion.div>
      </section>

      {/* SECCIÓN: SKILLS (TECNOLOGÍAS) */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <Layers className="text-blue-400" />
            <h2 className="text-3xl font-bold">Tecnologías y Aptitudes</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-slate-900/30 border border-slate-900 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4 text-cyan-400">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, sIdx) => (
                    <span key={sIdx} className="bg-slate-800/60 border border-slate-700/50 text-slate-300 px-3 py-1.5 rounded-lg text-sm font-mono">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SECCIÓN: PROYECTOS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <Code2 className="text-blue-400" />
            <h2 className="text-3xl font-bold">Proyectos Destacados</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group bg-slate-900/40 border border-slate-900 rounded-3xl p-8 flex flex-col justify-between hover:border-slate-800 transition-all duration-300 hover:-translate-y-1 backdrop-blur-md">
                <div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  {/* Tags de tecnología individuales */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, tIdx) => (
                      <span key={tIdx} className="text-xs bg-blue-500/10 border border-blue-400/20 text-blue-300 px-3 py-1 rounded-full font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enlaces de Proyectos */}
                <div className="flex gap-4 border-t border-slate-900 pt-4">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
                    <Github size={16} /> Código
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                    <ExternalLink size={16} /> Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SECCIÓN: CONTACTO */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-24 z-10 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-900/60 to-cyan-900/40 text-white rounded-[2rem] p-12 text-center shadow-2xl border border-blue-500/20 backdrop-blur-md"
        >
          <h2 className="text-4xl font-bold mb-4">¿Te gustaría contactarme?</h2>
          <p className="text-blue-200/80 mb-8 max-w-2xl mx-auto text-lg">
            Estoy en búsqueda de oportunidades para desarrollarme en el área IT y seguir creciendo profesionalmente.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:santquiroga10@gmail.com?subject=Contacto%20desde%20Portfolio"
              className="flex items-center justify-center gap-2 bg-white text-slate-950 px-7 py-3 rounded-2xl font-semibold hover:bg-slate-100 transition-all duration-300 shadow-lg active:scale-95"
            >
              <Mail size={18} /> Enviar Email
            </a>
            <a
              href="https://www.linkedin.com/in/santiagoquiroga10"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-500 bg-slate-900/40 px-7 py-3 rounded-2xl font-semibold transition-all duration-300 active:scale-95"
            >
              <Linkedin size={18} /> Ver LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/80 backdrop-blur-xl relative z-10">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 Santiago Quiroga · Portfolio Developer
          </p>

          {/* Iconos reales vectoriales profesionales */}
          <div className="flex items-center gap-5 text-slate-400">
            <a href="https://github.com/santiquiroga-s" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/santiagoquiroga10" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors duration-300">
              <Linkedin size={20} />
            </a>
            <a href="mailto:santquiroga10@gmail.com?subject=Contacto%20desde%20Portfolio" className="hover:text-blue-400 transition-colors duration-300">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}