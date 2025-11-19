import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Target, Lightbulb, Code, TrendingUp, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { getProjectById, getRelatedProjects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';

const projectImages: Record<string, string> = {
  '1': 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2MzUyOTgyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  '2': 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjM0NTg1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  '3': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzaG9wcGluZ3xlbnwxfHx8fDE3NjM0MzQyOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  '4': 'https://images.unsplash.com/photo-1752614671052-92e18f534db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbWF0aW9uJTIwcm9ib3R8ZW58MXx8fHwxNzYzNTQ1NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  '5': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyfGVufDF8fHx8MTc2MzQ1NzIzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  '6': 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGklMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjM0OTU5NzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
  '7': 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwcmVwb3J0fGVufDF8fHx8MTc2MzUzMzM0OXww&ixlib=rb-4.1.0&q=80&w=1080',
  '8': 'https://images.unsplash.com/photo-1684487747720-1ba29cda82f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGF0Ym90JTIwYWl8ZW58MXx8fHwxNzYzNTQ1NjczfDA&ixlib=rb-4.1.0&q=80&w=1080',
};

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-gray-900">Projet non trouvé</h1>
          <Link
            to="/projets"
            className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full hover:shadow-elegant transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour aux projets
          </Link>
        </div>
      </div>
    );
  }

  const relatedProjects = getRelatedProjects(project.id, project.category);

  const categoryColors: Record<string, string> = {
    Data: 'bg-purple-100 text-purple-700',
    Développement: 'bg-pink-100 text-pink-700',
    Automatisation: 'bg-indigo-100 text-indigo-700',
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Back Button */}
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#ee4c9a] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour
        </button>
      </div>

      {/* Hero Banner */}
      <div className="relative h-80 mb-12 overflow-hidden">
        <div className="absolute inset-0 gradient-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <span className={`inline-block px-4 py-2 rounded-full mb-4 ${categoryColors[project.category]}`}>
              {project.category} • {project.subcategory}
            </span>
            <h1 className="text-white">{project.title}</h1>
            <p className="text-white/90 text-lg mt-2">{project.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        {/* Main Image */}
        <div className="mb-12">
          <ImageWithFallback
            src={projectImages[project.id] || ''}
            alt={project.title}
            className="w-full h-96 object-cover rounded-3xl shadow-elegant"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 bg-gradient-to-r from-pink-50 to-purple-50 text-purple-700 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Content Sections */}
        <div className="space-y-8 mb-12">
          {/* Context */}
          <div className="bg-white rounded-3xl shadow-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-gray-900">Contexte</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">{project.context}</p>
          </div>

          {/* Objectives */}
          <div className="bg-white rounded-3xl shadow-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-gray-900">Objectifs</h2>
            </div>
            <ul className="space-y-3">
              {project.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-gray-700">{objective}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="bg-white rounded-3xl shadow-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-gray-900">Technologies utilisées</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 gradient-card border border-purple-100 rounded-full text-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl shadow-card p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-gray-900">Résultats</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">{project.results}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          {project.githubLink && (
            <a
              href={project.githubLink}
              className="inline-flex items-center gap-2 px-8 py-4 gradient-primary text-white rounded-full hover:shadow-elegant transition-all hover:scale-105"
            >
              <Github className="w-5 h-5" />
              Voir sur GitHub
            </a>
          )}
          {project.demoLink && (
            <a
              href={project.demoLink}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#ee4c9a] text-[#ee4c9a] rounded-full hover:shadow-card transition-all hover:scale-105"
            >
              <ExternalLink className="w-5 h-5" />
              Voir la démo
            </a>
          )}
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
                Projets similaires
              </h2>
              <Link
                to="/projets"
                className="inline-flex items-center gap-2 text-[#ee4c9a] hover:gap-3 transition-all"
              >
                Tous les projets
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject) => (
                <ProjectCard
                  key={relatedProject.id}
                  project={relatedProject}
                  imageUrl={projectImages[relatedProject.id] || ''}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
