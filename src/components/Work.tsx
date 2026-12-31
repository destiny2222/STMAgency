import Image from "next/image";
import { getProjects, picture } from "@/lib/content";

export async function Work() {
  const projects = await getProjects();

  return (
    <section id="work" className="px-3 pb-28 pt-32 sm:px-6 lg:pb-40 lg:pt-44">
      <h1 className="display px-2 text-[clamp(2.5rem,8vw,7.5rem)] sm:px-4">
        Our <span className="text-cream">work</span>
      </h1>

      <div className="mt-12 grid gap-4">
        {projects.map((project) => {
          const image = picture(project.image);

          if (image) {
            return (
              <article key={project.id} className="group grid overflow-hidden rounded-3xl bg-night-soft md:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 sm:p-12 md:self-end lg:p-16">
                  <p className="font-bold text-cream">{project.client}</p>
                  <h2 className="display mt-3 text-[clamp(1.6rem,2.8vw,2.6rem)]">{project.title}</h2>
                  <p className="mt-5 max-w-md text-lg font-medium text-white/85">{project.text}</p>
                </div>
              </article>
            );
          }

          return (
            <article
              key={project.id}
              className="grid gap-12 rounded-3xl bg-cream p-7 text-brand sm:p-12 lg:grid-cols-2 lg:items-end lg:p-16"
            >
              {(project.bigText || project.bigLabel) && (
                <p className="display leading-[0.8]">
                  <span className="block text-[clamp(7rem,21vw,19rem)]">{project.bigText}</span>
                  <span className="mt-4 block text-[clamp(1.75rem,4.6vw,4.2rem)]">{project.bigLabel}</span>
                </p>
              )}
              <div className="max-w-lg lg:col-start-2 lg:justify-self-end">
                <p className="font-bold">{project.client}</p>
                <h2 className="display mt-3 text-[clamp(1.6rem,2.8vw,2.6rem)]">{project.title}</h2>
                <p className="mt-5 text-lg font-medium">{project.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
