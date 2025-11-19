import { useState } from 'react';
import { Filter } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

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

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('Tous');

  const categories = ['Tous', 'Data', 'Développement', 'Automatisation'];

  const subcategories: Record<string, string[]> = {
    Data: ['Tous', 'Machine Learning', 'Business Intelligence', 'Data Engineering'],
    Développement: ['Tous', 'Web Development', 'Backend Development', 'IA & Chatbot'],
    Automatisation: ['Tous', 'RPA', 'Python Automation'],
  };

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === 'Tous') return true;
    if (selectedCategory !== project.category) return false;
    if (selectedSubcategory === 'Tous') return true;
    return project.subcategory === selectedSubcategory;
  });

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedSubcategory('Tous');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Tous mes projets
          </h1>
          <p className="text-gray-600 text-lg">
            Découvrez l'ensemble de mes réalisations en Data, Développement et Automatisation
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="bg-white rounded-3xl shadow-elegant p-6">
            <div className="flex items-center gap-2 mb-6">
              <Filter className="w-5 h-5 text-[#ee4c9a]" />
              <h3 className="text-gray-900">Filtrer par catégorie</h3>
            </div>

            {/* Main Categories */}
            <div className="flex flex-wrap gap-3 mb-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-6 py-3 rounded-full transition-all ${
                    selectedCategory === category
                      ? 'gradient-primary text-white shadow-card'
                      : 'bg-gradient-to-r from-pink-50 to-purple-50 text-gray-700 hover:shadow-card'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Subcategories */}
            {selectedCategory !== 'Tous' && subcategories[selectedCategory] && (
              <div className="pt-4 border-t border-purple-100">
                <p className="text-sm text-gray-500 mb-3">Sous-catégories</p>
                <div className="flex flex-wrap gap-2">
                  {subcategories[selectedCategory].map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setSelectedSubcategory(sub)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        selectedSubcategory === sub
                          ? 'bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] text-white'
                          : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            <span className="bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
              {filteredProjects.length}
            </span>{' '}
            {filteredProjects.length > 1 ? 'projets trouvés' : 'projet trouvé'}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              imageUrl={projectImages[project.id] || ''}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full gradient-primary mx-auto mb-6 flex items-center justify-center">
              <Filter className="w-12 h-12 text-white" />
            </div>
            <h3 className="mb-2 text-gray-900">Aucun projet trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos filtres</p>
          </div>
        )}
      </div>
    </div>
  );
}
