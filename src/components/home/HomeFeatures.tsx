import { BookOpen, Library, Users } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Discover Great Stories",
    description:
      "Explore a growing collection of books across different genres and find your next favorite read.",
  },
  {
    icon: Library,
    title: "Build Your Library",
    description:
      "Share books with the community and manage the books you contribute to BookNook.",
  },
  {
    icon: Users,
    title: "Read Together",
    description:
      "Join a community of readers, borrow books, and enjoy the stories that bring us together.",
  },
];

export function HomeFeatures() {
  
return (
  <section className="feature-section">
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#b47b45] dark:text-[#d98a64]">
          The BookNook Experience
        </p>

        <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
          Why Readers Choose BookNook
        </h2>

        <p className="mt-4 leading-7 text-muted-foreground">
          More than a library, BookNook is a place to discover stories,
          share knowledge, and connect through reading.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className="feature-card"
            >
              <div className="feature-icon">
                <Icon size={27} strokeWidth={1.6} />
              </div>

              <span className="feature-number">
                0{index + 1}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

}
