import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  imageUrl: string;
}

export function ProjectCard({ project, imageUrl }: ProjectCardProps) {
  const categoryColors = {
    Data: 'bg-purple-100 text-purple-700',
    Développement: 'bg-pink-100 text-pink-700',
    Automatisation: 'bg-indigo-100 text-indigo-700',
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <span
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs ${
            categoryColors[project.category]
          }`}
        >
          {project.category}
        </span>
      </div>

      <div className="p-6">
        <h3 className="mb-2 text-gray-900">{project.title}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gradient-to-r from-pink-50 to-purple-50 text-purple-700 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          to={`/projet/${project.id}`}
          className="inline-flex items-center gap-2 text-sm bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent group-hover:gap-3 transition-all"
        >
          Voir détails
          <ArrowRight className="w-4 h-4 text-[#ee4c9a]" />
        </Link>
      </div>
    </div>
  );
}
