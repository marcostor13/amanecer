/**
 * Hormozi Hero Generator Skill
 * Generates A/B variations based on "The Grand Slam Offer" principles.
 */

export interface HeroProps {
  dreamOutcome: string;
  perceivedLikelihood: string;
  timeDelay: string;
  effortSacrifice: string;
}

export const generateHeroAB = (props: HeroProps) => {
  const variationA = `
    <section class="py-20 bg-white border-b border-brand-accent/20">
      <div class="container mx-auto text-center px-4">
        <h1 class="text-5xl font-heading font-black mb-6 text-brand-primary">
          Get ${props.dreamOutcome} in ${props.timeDelay} without ${props.effortSacrifice}
        </h1>
        <p class="text-xl font-body mb-8 text-brand-neutral">Guaranteed results with our ${props.perceivedLikelihood} system.</p>
        <button class="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-brand-secondary hover:text-brand-primary transition-colors">Start Now</button>
      </div>
    </section>
  `;

  const variationB = `
    <section class="py-20 bg-brand-primary text-white">
      <div class="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="text-brand-secondary font-heading font-semibold uppercase tracking-widest text-sm">Grand Slam Offer</span>
          <h1 class="text-6xl font-heading font-black mt-4 leading-tight">
            Stop ${props.effortSacrifice}. Start ${props.dreamOutcome}.
          </h1>
          <p class="mt-6 font-body text-white/80 text-lg">
            We've optimized the ${props.perceivedLikelihood} specifically for speed. No more waiting ${props.timeDelay}.
          </p>
          <div class="mt-10 flex gap-4">
            <button class="bg-brand-secondary text-brand-primary px-10 py-4 rounded-lg font-bold hover:bg-white transition">
              Claim Your Offer
            </button>
          </div>
        </div>
        <div class="bg-white/10 aspect-video rounded-2xl flex items-center justify-center border border-white/20 backdrop-blur-sm">
          <p class="text-brand-secondary/80 font-heading">Amanecer Visual Asset</p>
        </div>
      </div>
    </section>
  `;

  return { variationA, variationB };
};
