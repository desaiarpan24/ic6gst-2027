import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from "@/components/AnimatedSection";
import { Star, Award, Handshake, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Sponsorship",
  description:
    "Sponsor IC6GST 2027 — Partnership tiers and opportunities to showcase your organization at PDEU, Gandhinagar.",
};

const sponsorTiers = [
  {
    tier: "Platinum Sponsor",
    icon: Star,
    color: "text-purple-400",
    bg: "bg-purple-900/30",
    border: "border-purple-700/50",
    perks:
      "₹2,00,000 — Prime keynote presentation, prominent logo across all conference materials & backdrop, 5 complimentary registrations, prime exhibition booth.",
  },
  {
    tier: "6G Session Partner",
    icon: Handshake,
    color: "text-teal-400",
    bg: "bg-teal-900/30",
    border: "border-teal-700/50",
    perks:
      "₹1,50,000 — Exclusive co-hosting privileges for the 6G Bharat Industry Session, panel speaker invitation, 4 complimentary registrations, executive networking.",
  },
  {
    tier: "Gold Sponsor",
    icon: Award,
    color: "text-yellow-400",
    bg: "bg-yellow-900/30",
    border: "border-yellow-700/50",
    perks:
      "₹1,00,000 — Prominent branding on conference kit and website, 3 complimentary registrations, dedicated exhibition booth space.",
  },
  {
    tier: "Silver Sponsor",
    icon: Star,
    color: "text-gray-300",
    bg: "bg-gray-800/50",
    border: "border-gray-600/50",
    perks:
      "₹50,000 — Logo in conference proceedings and website, 2 complimentary delegate registrations.",
  },
  {
    tier: "Bronze Sponsor",
    icon: Star,
    color: "text-orange-400",
    bg: "bg-orange-900/30",
    border: "border-orange-700/50",
    perks:
      "₹25,000 — Logo on official website and banner acknowledgments, 1 complimentary registration.",
  },
];

const SPONSORSHIP_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdnnvG8d3R9Uv91eqYN8Y6lc-GDXm4tvZOyzCqN3pvJIrFJDQ/viewform";

export default function SponsorshipPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy-dark py-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <Badge
              variant="outline"
              className="border-teal-accent text-teal-accent mb-4"
            >
              Partnership Opportunities
            </Badge>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              Sponsor <span className="gradient-text">IC6GST 2027</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Showcase your organization&apos;s leadership in AI, 6G communication, and sustainable technologies before leading international academics and industry decision-makers.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-20 bg-navy-dark/95 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-teal-accent font-semibold uppercase tracking-widest text-sm">
                Sponsorship Packages
              </span>
              <h2 className="text-4xl font-black text-white mt-3 mb-4">
                Available Tiers &amp; Benefits
              </h2>
              <div className="section-divider mx-auto" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {sponsorTiers.map((s) => (
              <AnimatedSection key={s.tier}>
                <div
                  className={`p-6 rounded-2xl border ${s.border} ${s.bg} backdrop-blur h-full flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <s.icon size={20} className={s.color} />
                      <h3 className="font-bold text-white text-lg">{s.tier}</h3>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {s.perks}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <div className="text-center p-8 rounded-3xl bg-white/5 border border-teal-DEFAULT/30 max-w-2xl mx-auto">
              <p className="text-white text-lg font-semibold mb-2">
                Interested in Sponsoring IC6GST 2027 or 6G Session Partnership?
              </p>
              <p className="text-gray-300 text-sm mb-6">
                Submit your organization&apos;s details and sponsorship interest through our official sponsorship form.
              </p>
              <a
                href={SPONSORSHIP_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-teal-DEFAULT text-white font-bold rounded-full hover:bg-teal-600 transition-all hover:shadow-xl hover:-translate-y-0.5 text-sm"
              >
                <ExternalLink size={16} /> Fill Sponsorship Form
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
