import { Link } from 'react-router-dom';
import {
  Download,
  ArrowRight,
  MapPin,
  Mail,
  Calendar,
  Linkedin,
  Github,
  Facebook,
  MessageCircle,
  Database,
  Brain,
  Code,
  Zap,
  Users,
  Target,
  MessageSquare,
  BookOpen,
  Briefcase,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

const projectImages: Record<string, string> = {
  '1': 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2MzUyOTgyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  '2': 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjM0NTg1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  '3': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzaG9wcGluZ3xlbnwxfHx8fDE3NjM0MzQyOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  '4': 'https://images.unsplash.com/photo-1752614671052-92e18f534db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbWF0aW9uJTIwcm9ib3R8ZW58MXx8fHwxNzYzNTQ1NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  '5': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyfGVufDF8fHx8MTc2MzQ1NzIzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
};

export function Home() {
  const technicalSkills = [
    { icon: Database, title: 'Data Analysis', desc: 'SQL, Python, Power BI' },
    { icon: Brain, title: 'Intelligence Artificielle', desc: 'ML, NLP, TensorFlow' },
    { icon: Code, title: 'Développement', desc: 'React, Node.js, TypeScript' },
    { icon: Zap, title: 'Automatisation RPA', desc: 'UiPath, Python, Excel' },
  ];

  const softSkills = [
    { icon: Users, title: 'Leadership', desc: 'Gestion d\'équipe' },
    { icon: Target, title: 'Résolution de problèmes', desc: 'Approche analytique' },
    { icon: MessageSquare, title: 'Communication', desc: 'Clarté et efficacité' },
    { icon: BookOpen, title: 'Pédagogie', desc: 'Formation et mentorat' },
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-600' },
    { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-gray-800' },
    { icon: MessageCircle, label: 'WhatsApp', href: '#', color: 'hover:text-green-600' },
    { icon: Facebook, label: 'Facebook', href: '#', color: 'hover:text-blue-700' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-10" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-white/30 rounded-full blur-3xl" />
              <ImageWithFallback
                src="src\CV\image_2.jpg"
                alt="Sarah Profile"
                className="relative w-40 h-40 rounded-full object-cover border-4 border-white shadow-elegant"
              />
            </div>
          </div>

          <h1 className="text-white mb-4">
            Marie Génévieve Dagua
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Data-Analyst | Bi Analyst | Data-Scientist | Développeuse | Automatisation RPA
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="src\CV\CV_DAGUA_MARIE-GENEVIEVE_FR.pdf"
            download="CV_DAGUA_MARIE-GENEVIEVE_FR.pdf">
               <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#ee4c9a] rounded-full hover:shadow-elegant transition-all hover:scale-105">
              <Download className="w-5 h-5" />
              Télécharger mon CV
            </button>
            </a>
           
            <Link
              to="/projets"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-full hover:bg-white/20 transition-all"
            >
              Voir mes projets
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Personal Info Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-elegant p-8 md:p-12">
            <h2 className="text-center mb-12 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
              Informations personnelles
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl gradient-card">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Âge</p>
                  <p className="text-gray-900">28 ans</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl gradient-card">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Localisation</p>
                  <p className="text-gray-900">Paris, France</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl gradient-card">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Métier</p>
                  <p className="text-gray-900">Data Analyst</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl gradient-card">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-gray-900 text-sm">sarah.d@email.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-card p-8">
            <h3 className="text-center mb-8 text-gray-900">Restons connectés</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={`flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-pink-50 to-purple-50 text-gray-700 ${social.color} transition-all hover:shadow-card hover:scale-105`}
                >
                  <social.icon className="w-5 h-5" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-4 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Compétences techniques
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Une expertise polyvalente en data, développement et automatisation
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technicalSkills.map((skill) => (
              <div
                key={skill.title}
                className="group bg-white rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <skill.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-gray-900">{skill.title}</h3>
                    <p className="text-gray-600">{skill.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Skills */}
      <section className="py-16 px-4 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-12 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Compétences humaines
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softSkills.map((skill) => (
              <div
                key={skill.title}
                className="bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-elegant transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                  <skill.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="mb-2 text-gray-900">{skill.title}</h4>
                <p className="text-sm text-gray-600">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="mb-2 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
                Aperçu de mes projets
              </h2>
              <p className="text-gray-600">Découvrez mes réalisations récentes</p>
            </div>
            <Link
              to="/projets"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full hover:shadow-elegant transition-all hover:scale-105"
            >
              Tous les projets
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {projects.slice(0, 5).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                imageUrl={projectImages[project.id] || ''}
              />
            ))}
          </div>

          <div className="text-center sm:hidden">
            <Link
              to="/projets"
              className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full hover:shadow-elegant transition-all"
            >
              Tous les projets
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Qui suis-je ?
          </h2>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            Passionnée par la data et l'automatisation, je transforme les données en insights actionnables 
            et crée des solutions innovantes qui optimisent les processus métier. Mon approche allie 
            rigueur analytique et créativité technique.
          </p>
          <Link
            to="/a-propos"
            className="inline-flex items-center gap-2 px-8 py-4 gradient-primary text-white rounded-full hover:shadow-elegant transition-all hover:scale-105"
          >
            En savoir plus
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}