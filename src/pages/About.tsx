import { Link } from 'react-router-dom';
import { Mail, Heart, Book, Music, Camera, Plane, GraduationCap, Award, Briefcase, Rocket } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const interests = [
    { icon: Book, title: 'Lecture', desc: 'Romans et essais sur la tech' },
    { icon: Music, title: 'Musique', desc: 'Jazz et musique électronique' },
    { icon: Camera, title: 'Photographie', desc: 'Paysages et architecture' },
    { icon: Plane, title: 'Voyages', desc: 'Découvrir de nouvelles cultures' },
  ];

  const timeline = [
    {
      year: '2024',
      icon: Rocket,
      title: 'Lancement Freelance',
      description: 'Création de mon activité de consultante en Data & Automatisation',
      color: 'from-pink-500 to-rose-500',
    },
    {
      year: '2022',
      icon: Briefcase,
      title: 'Data Analyst Senior',
      description: 'Lead de projets data et implémentation de solutions RPA',
      color: 'from-purple-500 to-violet-500',
    },
    {
      year: '2020',
      icon: Award,
      title: 'Certification RPA',
      description: 'Obtention de la certification UiPath Advanced RPA Developer',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      year: '2019',
      icon: Briefcase,
      title: 'Premier poste Data',
      description: 'Data Analyst junior dans une startup FinTech',
      color: 'from-cyan-500 to-teal-500',
    },
    {
      year: '2018',
      icon: GraduationCap,
      title: 'Master Data Science',
      description: 'Master spécialisé en Data Science et Machine Learning',
      color: 'from-emerald-500 to-green-500',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="px-4 mb-16">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 rounded-3xl shadow-elegant p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="mb-4 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
                  Qui suis-je ?
                </h1>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Je suis Sarah, passionnée par la transformation digitale et l'optimisation des processus métier. 
                  Avec plus de 5 ans d'expérience dans l'analyse de données et l'automatisation, j'aide les 
                  entreprises à prendre de meilleures décisions grâce aux données.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Mon approche combine rigueur analytique, créativité technique et une forte orientation 
                  résultats. Je crois fermement que la technologie doit servir l'humain et faciliter le quotidien.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 gradient-primary rounded-3xl blur-2xl opacity-20" />
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzUxMjQxOHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Sarah Dubois"
                    className="relative w-80 h-80 object-cover rounded-3xl shadow-elegant"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 mb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-12 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Mes valeurs
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-3 text-gray-900">Excellence</h3>
              <p className="text-gray-600">
                Je m'engage à fournir un travail de qualité supérieure, en accordant une attention 
                particulière aux détails et à l'expérience utilisateur.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-3 text-gray-900">Innovation</h3>
              <p className="text-gray-600">
                Je cherche constamment à explorer de nouvelles technologies et méthodologies pour 
                proposer des solutions innovantes et efficaces.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-3 text-gray-900">Partage</h3>
              <p className="text-gray-600">
                Je crois en l'importance du partage de connaissances et du mentorat pour faire 
                progresser l'ensemble de la communauté tech.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="px-4 mb-16 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-4 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Mon parcours
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Les étapes clés qui ont façonné ma carrière et mes compétences
          </p>

          <div className="space-y-6">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className="bg-white rounded-3xl shadow-card hover:shadow-elegant transition-all p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex items-center gap-4 md:w-1/4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <span className={`text-2xl bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                        {item.year}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="mb-2 text-gray-900">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="px-4 mb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-12 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
            Mes centres d'intérêt
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest) => (
              <div
                key={interest.title}
                className="group bg-white rounded-3xl p-6 shadow-card hover:shadow-elegant transition-all hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <interest.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-2 text-gray-900">{interest.title}</h3>
                <p className="text-sm text-gray-600">{interest.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="px-4 mb-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-elegant p-8 md:p-12">
            <h2 className="text-center mb-8 bg-gradient-to-r from-[#ee4c9a] to-[#7b2cbf] bg-clip-text text-transparent">
              Mon histoire
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Mon parcours dans la tech a commencé il y a plus de 5 ans, lorsque j'ai découvert 
                la puissance des données pour transformer les entreprises. Diplômée d'un Master en 
                Data Science, j'ai rapidement développé une expertise en analyse prédictive et en 
                business intelligence.
              </p>
              
              <p>
                Au fil des années, j'ai élargi mes compétences vers le développement web et 
                l'automatisation RPA, convaincue que la polyvalence est essentielle dans le monde 
                technologique actuel. Cette approche multidisciplinaire me permet de créer des 
                solutions complètes et innovantes.
              </p>
              
              <p>
                Aujourd'hui, en tant que consultante freelance, je mets mon expertise au service 
                des entreprises qui souhaitent exploiter pleinement leurs données et automatiser 
                leurs processus. Chaque projet est une opportunité d'apprendre, d'innover et de 
                créer de la valeur.
              </p>
              
              <p>
                En dehors du travail, je suis passionnée par le partage de connaissances. Je participe 
                régulièrement à des meetups tech, j'écris des articles sur les bonnes pratiques en 
                data science, et je mentor de jeunes développeurs qui débutent leur carrière.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4">
        <div className="max-w-4xl mx-auto">
          <div className="gradient-primary rounded-3xl shadow-elegant p-8 md:p-12 text-center text-white">
            <h2 className="mb-4 text-white">
              Travaillons ensemble
            </h2>
            <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
              Vous avez un projet en data, développement ou automatisation ? 
              Je serais ravie d'en discuter avec vous.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#ee4c9a] rounded-full hover:shadow-elegant transition-all hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              Me contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
