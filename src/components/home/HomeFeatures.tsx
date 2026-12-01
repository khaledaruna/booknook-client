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
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#bd7656] hover:shadow-md"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-muted text-primary">
                  <Icon size={28} />
                </div>

                <h3 className="mb-3 font-serif text-xl font-bold text-foreground">
                  {feature.title}
                </h3>

                <p className="leading-7 text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
