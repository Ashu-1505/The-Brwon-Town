import { cormorant } from "@/lib/fonts";

export const metadata = {
  title: "About | The Brwontown",
  description:
    "The Brwontown is a modern clothing brand focused on minimal streetwear, earthy tones, and timeless brown aesthetics.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#40342B] text-white min-h-screen">

      <div className="max-w-5xl mx-auto px-6 py-20 space-y-20">

        {/* Hero Statement */}
        <section className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl tracking-[0.35em]">
            ABOUT
          </h1>

          <p className={`${cormorant.className} text-2xl md:text-3xl italic opacity-90`}>
            More than a color. It’s lowkey an obsession.
          </p>
        </section>

        {/* Why Brwontown */}
        <section className="space-y-6 max-w-3xl mx-auto text-center md:text-left">
          <h2 className="text-sm tracking-[0.3em] text-white/60">
            WHY THE BRWONTOWN
          </h2>

          <p className="text-base md:text-lg leading-relaxed text-white/80">
            We started The Brwontown to celebrate tones that are often overlooked —
            earthy, warm, and real. In a world chasing loud trends, we chose subtle power.
          </p>

          <p className="text-base md:text-lg leading-relaxed text-white/80">
            Brown isn’t basic here. It’s an identity.
          </p>
        </section>

        {/* Our Vibe */}
        <section className="space-y-8 max-w-3xl mx-auto">
          <h2 className="text-sm tracking-[0.3em] text-white/60 text-center md:text-left">
            OUR VIBE
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 text-white/80">
            <p> Minimal, but never boring</p>
            <p> Rooted in culture</p>
            <p> Designed for everyday expression</p>
            <p> Not made for trends. Made to last</p>
          </div>
        </section>

        {/* Made to feel right */}
        <section className="space-y-6 max-w-3xl mx-auto text-center md:text-left">
          <h2 className="text-sm tracking-[0.3em] text-white/60">
            MADE TO FEEL RIGHT
          </h2>

          <p className="text-base md:text-lg leading-relaxed text-white/80">
            Every tee is crafted for comfort and designed to stay.
            Premium fabrics. Relaxed fits. Prints that don’t fade into the background.
          </p>

          <p className="text-base md:text-lg leading-relaxed text-white/80">
            Because what you wear should hold its story — wash after wash.
          </p>
        </section>

        {/* Who is this for */}
        <section className="space-y-6 max-w-3xl mx-auto text-center md:text-left">
          <h2 className="text-sm tracking-[0.3em] text-white/60">
            WHO IS THIS FOR
          </h2>

          <div className="space-y-3 text-white/80">
            <p>You choose depth over noise.</p>
            <p>You like your style effortless.</p>
            <p>You don’t follow trends, you filter them.</p>
          </div>
        </section>

        <section className="text-center pt-10">
            <p className="text-lg sm:text-xl md:text-2xl tracking-[0.4em] text-[#ffffff] text-center">
            THE BRWONTOWN IS FOR THE EFFORTLESSLY STYLED.
            </p>        
        </section>

        {/* Closing */}
        <section className="text-center pt-10">
          <p className={`${cormorant.className} text-2xl md:text-3xl italic`}>
            We’re not just a brand.
            <br />
            We’re building a space where brown is bold.
          </p>
        </section>

      </div>
    </div>
  );
}