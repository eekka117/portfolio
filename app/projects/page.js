export default function Projects() {
  const projects = [
    {
      name: "React Store Site",
      description:
        "Simple react store site with a working shopping cart and checkout.",
      image: "https://placehold.co/400x250?text=React+Store+Site",
      link: "https://eeroja23fanikauppa2.node.treok.io/",
    },
    {
      name: "PHP Techstore Site",
      description:
        "Website built in PHP with login/register, shopping cart and item browsing.",
      image: "https://placehold.co/400x250?text=PHP+Techstore+Site",
      link: "https://techstore.eeroja23.treok.io/",
    },
    {
      name: "Iron Veil - Unity 2D game",
      description: "2D action platformer game made with Unity.",
      image: "https://placehold.co/400x250?text=Iron+Veil",
      link: "https://play.unity.com/en/games/753b6076-b1a3-4da3-bdfe-174ee9091c89/ironveil",
    },
    {
      name: "Retro To-Do App (Windows 98 Style)",
      description:
        "A simple Windows 98-style To-Do List web application built with HTML, CSS, and JavaScript.",
      image: "https://placehold.co/400x250?text=Retro+To-Do+App",
      link: "https://eekka117.github.io/retro-to-do-app/",
    },
  ];

  return (
    <div className="flex min-h-screen text-neutral-100">
      <main className="flex-1 pt-8 sm:pt-16 px-4 sm:px-8 md:px-16">
        <section className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Projects</h1>
          <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))]">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                className="block bg-neutral-800 rounded-xl overflow-hidden transform hover:scale-105 transition"
              >
                <div className="w-full aspect-[16/10] relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-xl font-semibold mb-2">{project.name}</h2>
                  <p className="text-neutral-300">{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
