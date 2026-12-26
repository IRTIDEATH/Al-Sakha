import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import CoffeeText from "@/components/ui/coffee-text";
import { Divider } from "@/components/ui/divider";
import { internships } from "@/constants/internship";

type Params = { slug: string };

export function generateStaticParams() {
  return internships.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = internships.find((item) => item.slug === slug);

  if (!work) {
    return { title: "Not Found | Irtideath" };
  }

  const metaDescription = `${work.description} ${work.note}`;

  return {
    title: `${work.company} | Irtideath`,
    description: metaDescription,
    openGraph: {
      title: work.company,
      description: metaDescription,
      url: `https://irtideath.engineer/works/${work.slug}`,
      siteName: "irtideath.engineer",
      type: "article",
      locale: "en_US",
    },
    alternates: { canonical: `/works/${work.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = internships.findIndex((item) => item.slug === slug);
  const work = internships[index];

  if (!work) {
    notFound();
  }

  const prevWork = index > 0 ? internships[index - 1] : null;
  const nextWork =
    index < internships.length - 1 ? internships[index + 1] : null;

  return (
    <main className="mt-12">
      <header className="mb-10 flex w-full flex-col items-start sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <h1 className="font-medium text-3xl">{work.company}</h1>
          <p className="font-geist text-base text-zeta">{work.position}</p>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 font-geist text-sm sm:mt-0">
          <time dateTime={work.datetime} className="text-zeta">
            {work.date}
          </time>
          <span className="select-none text-zeta">|</span>
          <Link
            rel="noopener noreferrer"
            target="_blank"
            href={work.link}
            aria-label={`view ${work.company} on linkedin`}
            className="text-foreground underline"
          >
            linkedin
          </Link>
        </div>
      </header>
      <Divider />
      <article>
        <Badge className="mb-3 text-xs">{work.type}</Badge>
        <p className="text-[16px] text-zeta">{work.description}</p>
        <p className="mt-2 text-[16px] text-zeta">
          <CoffeeText>{work.note}</CoffeeText>
        </p>
      </article>
      <nav
        className={
          `mt-14 flex flex-col justify-between sm:flex-row` +
          (prevWork && nextWork ? "gap-4" : "")
        }
      >
        {prevWork ? (
          <Link
            href={`/works/${prevWork.slug}`}
            className="group flex w-full flex-col items-start border border-foreground p-4 font-geist no-underline transition-colors duration-300 hover:bg-foreground active:bg-foreground active:text-background"
          >
            <span className="text-xs text-zeta group-hover:text-background">
              {"<-"} Previous
            </span>
            <span className="mt-1 text-lg transition-colors ease-in-out group-hover:text-background">
              {prevWork.company}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextWork ? (
          <Link
            href={`/works/${nextWork.slug}`}
            className="group flex w-full flex-col items-end border border-foreground p-4 font-geist no-underline transition-colors duration-300 hover:bg-foreground active:bg-foreground active:text-background"
          >
            <span className="text-xs text-zeta group-hover:text-background">
              Next {"->"}
            </span>
            <span className="mt-1 text-lg transition-colors ease-in-out group-hover:text-background">
              {nextWork.company}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
