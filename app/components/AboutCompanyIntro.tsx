import Container from "./ui/Container";
import FounderPhoto from "./FounderPhoto";

/**
 * Company introduction shown at the very beginning of the About page,
 * ABOVE the page's original sections (which are left unchanged below it).
 * Uses the About page's existing type scale, colours and eyebrow style.
 */
export default function AboutCompanyIntro() {
  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="page-top relative isolate overflow-hidden bg-white"
    >
      <Container>
        {/* HEADER */}
        <div className="grid gap-10 md:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-orange-500">
              <span className="h-px w-8 bg-orange-400" />
              Who We Are
            </p>
          </div>

          <div>
            <h2
              id="company-heading"
              className="max-w-5xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-neutral-950 md:text-6xl lg:text-[76px]"
            >
              About Dahaman Energy
              <br />
              <span className="text-neutral-400">
                Powering a Sustainable Tomorrow
              </span>
            </h2>
          </div>
        </div>

        {/* FOUNDER + COMPANY STORY */}
        {/* From md up: story on the LEFT, photo on the RIGHT (order-last).
            Mobile keeps the photo first, stacked above the story. */}
        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-[1.35fr_0.65fr] md:gap-12">
          <div className="mx-auto w-full max-w-sm md:order-last md:mx-0 md:max-w-none">
            <FounderPhoto name="Mr. Divesh Jangid" role="Founder" />
          </div>

          <div className="flex flex-col justify-center">
            <div className="max-w-2xl space-y-6 text-base leading-7 text-neutral-500 md:text-lg md:leading-8">
              <p>
                Founded in 2021 by Mr. Divesh Jangid, Dahaman Energy was
                established with a vision to make clean, reliable and
                affordable solar energy accessible to homes, businesses and
                industries. Driven by a passion for renewable energy and a
                commitment to a greener future, the company aims to help people
                harness the power of the sun while reducing their dependence on
                conventional energy sources.
              </p>
              <p>
                Under the leadership of Divesh Jangid, Dahaman Energy strives to
                deliver dependable solar energy solutions with a strong focus on
                quality, innovation, customer satisfaction and long-term
                performance. We believe that solar energy is not just an
                alternative source of electricity; it is an investment in a
                smarter, more sustainable future.
              </p>
            </div>

            {/* MISSION + VISION */}
            <div className="mt-10 grid border-t border-black/10 sm:grid-cols-2">
              <div className="border-b border-black/10 py-7 sm:border-b-0 sm:border-r sm:pr-8">
                <h3 className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-orange-500">
                  <span className="h-px w-6 bg-orange-400" />
                  Our Mission
                </h3>
                <p className="mt-4 text-sm leading-7 text-neutral-600 md:text-base">
                  To empower homes and businesses with efficient, reliable, and
                  affordable solar energy solutions while contributing to a
                  cleaner and greener environment.
                </p>
              </div>

              <div className="py-7 sm:pl-8">
                <h3 className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-orange-500">
                  <span className="h-px w-6 bg-orange-400" />
                  Our Vision
                </h3>
                <p className="mt-4 text-sm leading-7 text-neutral-600 md:text-base">
                  To become a trusted name in the renewable energy sector by
                  promoting sustainable energy adoption and creating a future
                  powered by clean, accessible, and dependable solar energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
