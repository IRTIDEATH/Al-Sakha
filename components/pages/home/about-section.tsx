import Link from "next/link";
import CoffeeText from "@/components/ui/coffee-text";

const AboutSection = () => {
  return (
    <section className="mx-auto mt-10 w-full">
      <h1 className="mb-6 font-medium text-2xl">what about me?</h1>
      <p className="mb-6 text-start text-[16px] text-zeta">
        i never imagined myself in field of programming. now focusing on website
        development. unemployed and not in college, but i hope to stick with
        this career in the future. i&apos;m also learning to write. love
        drinking hot or iced <CoffeeText>coffee</CoffeeText> while working or
        studying. that&apos;s all about me. thank you.
      </p>
      <div className="flex">
        <Link
          href="/about"
          className="ml-auto whitespace-nowrap text-[16px] text-coffee underline"
          aria-label="About page"
        >
          <span aria-hidden="true" className="font-medium">
            {"-->"}
          </span>{" "}
          extended
        </Link>
      </div>
    </section>
  );
};

export default AboutSection;
