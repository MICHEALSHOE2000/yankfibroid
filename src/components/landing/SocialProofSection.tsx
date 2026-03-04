import { motion } from "framer-motion";
import beforeFib from "@/assets/before-fib.jpg";

const stats = [
  { value: "3,200+", label: "Women supported" },
  { value: "4.7★", label: "Average rating" },
  { value: "1000s", label: "Cycles improved" },
  { value: "100s", label: "Avoided surgery" },
];

const testimonials = [
  {
    text: "I was experiencing extremely heavy bleeding during my menstrual cycle, I would have to bring an extra set of clothing with me. I had to center my life around the times that my cycle was there and was not and that wasn't fun. The Utero Clear relieves me of this pain.",
    name: "Joyce Tanney",
    location: "Australia",
  },
  {
    text: "I had a cyst the size of an egg on my ovary & fibroids on my uterus. I was told I would probably need a hysterectomy from my gynecologist. He told me to come back in 30 days. I got on the internet & found Utero Clear & read of similar situations. I took it as recommended & went back to the Dr. & my sonogram was totally clear after 30 days. He was surprised & so was I!",
    name: "Sarah M.",
    location: "London, UK",
  },
];

const moreReviews = [
  { text: "After about 8 weeks of consistent use, my follow-up scan showed noticeable improvement. My cycles are lighter and the constant bloating has reduced significantly.", name: "Sarah M.", location: "London, UK" },
  { text: "I was exploring non-surgical options before committing to further treatment. This fit well into my routine, and I've felt more balanced overall.", name: "Amanda R.", location: "Austin, Texas, USA" },
  { text: "My practitioner suggested monitoring my symptoms closely. Over the last month, discomfort during my cycle has reduced and my energy levels improved.", name: "Chloe W.", location: "Sydney, Australia" },
  { text: "I appreciated the clear instructions and the fact that it doesn't rely on hormones. Shipping was smooth and communication was professional.", name: "Emily K.", location: "Manchester, UK" },
];

const SocialProofSection = () => {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Why permanent */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 items-center mb-20"
        >
          <img src={beforeFib} alt="Root cause vs symptom control" className="rounded-2xl shadow-lg w-full" loading="lazy" />
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">Why Utero Clear Is a Permanent Cure</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Most treatments only relieve pain temporarily. But Utero Clear works from the root by shrinking the fibroid, flushing it out, and balancing your hormones. That's why the result is permanent.
            </p>
            <ul className="mt-4 space-y-2">
              {["Shrinks fibroids naturally without chemicals", "Improves menstrual health and balances hormones", "Relieves bloating, cramps, and discomfort", "Restores fertility and overall wellness"].map((t, i) => (
                <li key={i} className="flex items-center gap-2 text-foreground text-sm">
                  <span className="text-primary">✓</span> {t}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-primary p-8 md:p-12 text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary-foreground/70">Real Results</span>
          <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-primary-foreground">Here's What the Results Show</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">{s.value}</div>
                <div className="mt-1 text-sm text-primary-foreground/70">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Featured testimonials */}
        <h2 className="text-center font-display text-2xl md:text-3xl font-bold text-foreground mb-8">What Women Are Saying</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <p className="text-foreground italic leading-relaxed text-sm">"{t.text}"</p>
              <div className="mt-4 font-semibold text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.location}</div>
            </motion.div>
          ))}
        </div>

        {/* More reviews */}
        <h3 className="text-center font-display text-xl font-bold text-foreground mb-6">Customer Reviews</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {moreReviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-muted/50 p-5"
            >
              <p className="text-sm text-foreground italic">"{r.text}"</p>
              <p className="mt-3 text-xs font-semibold text-foreground">{r.name} · <span className="text-muted-foreground">{r.location}</span></p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
