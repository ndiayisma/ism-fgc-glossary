import Link from "next/link";
import { Orbitron } from "next/font/google";
import { ArrowRight } from "lucide-react";

const orbitron = Orbitron({ subsets: ['latin'], weight: '700' });

export default function Home() {
  const categories = [
    {
      title: "Guide Débutants",
      description: "Apprenez les bases et commencez votre voyage",
      href: "/beginner_guide",
      icon: "🎓",
      color: "from-blue-500 to-purple-600",
    },
    {
      title: "Archétypes",
      description: "Découvrez les différents styles de jeu",
      href: "/archetypes",
      icon: "⚔️",
      color: "from-red-500 to-orange-600",
    },
    {
      title: "Quel jeu choisir ?",
      description: "Trouvez le jeu de combat fait pour vous",
      href: "/choose",
      icon: "🎮",
      color: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center px-4 py-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob"></div>
          <div className="absolute top-1/3 -right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-orange-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
        </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h1 className={`${orbitron.className} text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 animate-fade-in`}>
              BegiGuide : Guide pour apprendre le FGC
            </h1>

            <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
              Maîtrisez les jeux de combat avec un guide adapté aux débutants, nos archétypes de stratégie et nos tutoriels détaillés.
            </p>

            <div className="flex gap-4 justify-center flex-col sm:flex-row animate-fade-in animation-delay-400">
              <Link
                href="/beginner_guide"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Commencer
              </Link>
              <Link
                href="/archetypes"
                className="px-8 py-4 border-2 border-purple-400 text-purple-300 hover:bg-purple-400/10 rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
              >
                Explorer les Archétypes
              </Link>
            </div>
          </div>
      </section>

      {/* Catégories */}
      <section className="relative z-10 px-4 pb-24">
        <div className="max-w-5xl mx-auto">
          <h2 className={`${orbitron.className} text-2xl md:text-3xl font-bold text-white text-center mb-10`}>
            Par où commencer ?
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-white/25 hover:bg-white/10"
              >
                <span
                  aria-hidden="true"
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} text-2xl shadow-lg`}
                >
                  {category.icon}
                </span>
                <h3 className="text-xl font-semibold text-white mb-2">{category.title}</h3>
                <p className="text-gray-300 leading-relaxed flex-1">{category.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-300 transition-colors group-hover:text-pink-300">
                  Découvrir
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
