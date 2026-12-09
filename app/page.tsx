import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  ExternalLink,
  Zap,
  Radio,
  Cpu,
  Globe,
  Award,
  Mic,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import CountdownTimer from "@/components/CountdownTimer";

export const metadata: Metadata = {
  title: "Home",
  description:
    "IC6GST 2027 — International Conference on Intelligent Computing, 6G-and-Beyond Communication and Sustainable Technologies. October 2–3, 2027 at PDEU, Gandhinagar.",
};

const newsItems = [
  "✨ KEYNOTE ANNOUNCEMENT: We are delighted to announce that Dr. R. David Koilpillai (Chair, Bharat 6G Alliance & Qualcomm Chair Professor, IIT Madras) will deliver the Keynote Address: “Cellular Evolution to 6G – An India Perspective”",
  "📢 Call for papers is now open!! Submit your research to IC6GST 2027",
  "🎙️ Keynote and plenary talks by leading experts from academia, industry and the Bharat 6G ecosystem",
  "🤝 Technically Co-sponsored by IEEE Gujarat Section and IEEE Signal Processing Society, Gujarat Chapter",
  "🏆 Best paper Awards in all 5 tracks",
  "🎯 Full paper submission deadline: May 15, 2027",
  "📄 Accepted papers will be submitted for possible inclusion into IEEE Xplore subject to meeting IEEE Xplore’s scope and quality requirements",
  "📅 Physical Conference: October 2–3, 2027 at PDEU, Gandhinagar, Gujarat, India",
];

const highlights = [
  {
    icon: Zap,
    title: "5 Technical Tracks",
    desc: "Covering AI & Signal Processing, 6G Wireless Systems, Cybersecurity & Cloud, VLSI & Hardware, and Sustainable ICT",
  },
  {
    icon: Mic,
    title: "Keynote & Plenary Talks",
    desc: "Keynote and plenary talks by leading experts from academia, industry and the Bharat 6G ecosystem on AI, 6G networks and sustainable technologies.",
    link: "/keynote-plenary",
  },
  {
    icon: Cpu,
    title: "IEEE Xplore® Publication Opportunity",
    desc: "Accepted papers will be submitted for possible inclusion into IEEE Xplore subject to meeting IEEE Xplore’s scope and quality requirements.",
  },
  {
    icon: Award,
    title: "Best Paper Awards",
    desc: "Prestigious Best Paper Awards across all 5 technical tracks recognizing outstanding research",
  },
  {
    icon: Globe,
    title: "Global Participation",
    desc: "World-class researchers, scientists, engineers, and industry leaders uniting at PDEU Gandhinagar",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* NEWS HEADLINES TICKER - Above Date & Hero */}
      <section className="bg-navy border-b border-teal-DEFAULT/30 py-2.5 overflow-hidden shadow-lg relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-3 sm:gap-4">
          {/* Breaking News Badge */}
          <div className="flex-shrink-0 flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-navy-dark px-3.5 py-1 rounded-full font-black text-xs uppercase tracking-wider shadow-md">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            <span className="hidden sm:inline">Latest</span> Updates
          </div>

          {/* Scrolling News Headlines Marquee */}
          <div className="news-ticker-wrap flex-1 overflow-hidden">
            <div className="news-ticker-content flex items-center gap-8 text-sm sm:text-base">
              {[...newsItems, ...newsItems].map((item, i) => (
                <div key={i} className="flex items-center gap-8 flex-shrink-0">
                  <span className="text-white font-medium hover:text-teal-accent transition-colors flex items-center gap-2">
                    {item}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-accent/70 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KEYNOTE HIGHLIGHT ANNOUNCEMENT BANNER */}
      <section className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white py-2.5 px-4 shadow-lg border-b border-amber-400/40 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-2.5 text-xs sm:text-sm">
            <span className="px-3 py-1 rounded-full bg-white text-navy font-black text-[11px] uppercase tracking-wider shadow-sm flex-shrink-0 animate-pulse">
              ⭐ Event Highlight
            </span>
            <span className="leading-snug">
              We are delighted to announce that <strong>Dr. R. David Koilpillai</strong> (Chair, Bharat 6G Alliance &amp; Qualcomm Chair Professor, IIT Madras) will deliver the Keynote Address: <strong className="text-amber-100 font-bold">&ldquo;Cellular Evolution to 6G – An India Perspective&rdquo;</strong>
            </span>
          </div>
          <Link
            href="/keynote-plenary"
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy text-teal-accent hover:text-white hover:bg-navy-dark font-bold text-xs transition-all border border-teal-DEFAULT/40 shadow-sm hover:scale-105"
          >
            <span>View Keynote Details</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-center bg-navy-dark overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 hero-grid" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/60 via-navy-dark/40 to-navy-dark" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 xl:col-span-7">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-DEFAULT/20 border border-teal-DEFAULT/40 mb-6">
                <span className="w-2 h-2 rounded-full bg-teal-accent animate-pulse" />
                <span className="text-teal-accent text-xs sm:text-sm font-semibold uppercase tracking-wider">
                  October 2–3, 2027
                </span>
              </div>

              {/* Title with distinct fonts highlighting IC, 6G, ST (Indian Flag theme: Saffron, White, Green) */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-none mb-4 tracking-tight">
                <span
                  className="font-ic text-[#FF9933] inline-block hover:scale-105 transition-transform drop-shadow-[0_0_15px_rgba(255,153,51,0.35)]"
                  title="Intelligent Computing"
                >
                  IC
                </span>
                <span
                  className="font-6g text-white inline-block mx-0.5 hover:scale-105 transition-transform tracking-wider drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                  title="6G & Beyond Communication"
                >
                  6G
                </span>
                <span
                  className="font-st text-[#22c55e] inline-block hover:scale-105 transition-transform drop-shadow-[0_0_15px_rgba(34,197,94,0.35)]"
                  title="Sustainable Technologies"
                >
                  ST
                </span>
                <span className="block gradient-text">2027</span>
              </h1>

              {/* Full Conference Name */}
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mb-4 leading-snug tracking-tight">
                International Conference on Intelligent Computing, 6G-and-Beyond Communication and Sustainable Technologies
              </h2>

              {/* Technical Co-Sponsorship Highlight */}
              <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-500/15 border border-teal-400/40 text-xs sm:text-sm text-cyan-200 mb-6 backdrop-blur-md">
                <span className="flex items-center gap-1.5 font-bold text-teal-accent">
                  <span className="w-2 h-2 rounded-full bg-teal-accent animate-pulse" />
                  Technically Co-Sponsored by:
                </span>
                <span className="font-semibold text-white">
                  IEEE Gujarat Section &amp; IEEE Signal Processing Society, Gujarat Chapter
                </span>
              </div>

              {/* Domain Breakdown Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-6 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-400/30 text-[#FF9933] font-ic">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF9933]" />
                  <strong className="font-bold">IC:</strong> Intelligent Computing
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white font-6g">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <strong className="font-bold">6G:</strong> 6G &amp; Beyond
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 border border-green-400/30 text-emerald-400 font-st">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                  <strong className="font-bold">ST:</strong> Sustainable Tech
                </span>
              </div>

              <p className="text-lg sm:text-2xl text-gray-300 font-light mb-6 leading-relaxed">
                Towards 6G and Beyond:{" "}
                <span className="text-teal-accent font-semibold block sm:inline">
                  Intelligent, Secure and Sustainable
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-gray-400 text-sm mb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-teal-DEFAULT flex-shrink-0" />
                  <span>October 2–3, 2027 (Physical Conference)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-teal-DEFAULT flex-shrink-0" />
                  <span>PDEU, Gandhinagar, Gujarat, India</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="https://app.confconnects.com/conference/nbCZz3fX1pFSgGiOY9NZ/mypapers"
                  id="cta-submit-paper"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-DEFAULT text-white font-bold rounded-full hover:bg-teal-600 transition-all hover:shadow-2xl hover:shadow-teal-DEFAULT/40 hover:-translate-y-1 text-base sm:text-lg"
                >
                  Submit Paper <ArrowRight size={20} />
                </Link>
                <Link
                  href="/key-dates"
                  id="cta-key-dates"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:border-teal-accent hover:text-teal-accent transition-all hover:-translate-y-1 text-base sm:text-lg"
                >
                  View Key Dates <Calendar size={20} />
                </Link>
              </div>
            </div>

            {/* Right Column: Featured Keynote Speaker Announcement & Countdown */}
            <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-center lg:items-end w-full min-w-0 space-y-5">
              {/* Featured Keynote Announcement Card */}
              <div className="w-full max-w-sm sm:max-w-md p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-amber-500/10 backdrop-blur-md border border-amber-400/50 shadow-2xl shadow-amber-500/10 relative overflow-hidden group hover:border-amber-400 transition-all">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />
                
                {/* Badge Header */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-xs uppercase tracking-wider shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    Keynote Address
                  </span>
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">Highlight of Event</span>
                </div>

                <div className="flex items-start gap-4 mb-3.5">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-amber-400/60 flex-shrink-0 shadow-lg">
                    <img
                      src="/images/speakers/dr-r-david-koilpillai.jpg"
                      alt="Dr. R. David Koilpillai"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base sm:text-lg leading-tight group-hover:text-amber-300 transition-colors">
                      Dr. R. David Koilpillai
                    </h3>
                    <p className="text-amber-300 text-xs font-bold leading-tight mt-1">
                      Chair, Bharat 6G Alliance
                    </p>
                    <p className="text-gray-300 text-xs leading-tight mt-0.5">
                      Qualcomm Chair Professor, IIT Madras
                    </p>
                  </div>
                </div>

                {/* Talk title box */}
                <div className="p-3.5 rounded-2xl bg-navy-dark/80 border border-white/15 mb-3.5">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-teal-accent mb-1 flex items-center gap-1.5">
                    <Mic size={13} className="text-teal-accent" /> Keynote Talk Title:
                  </p>
                  <p className="text-white text-xs sm:text-sm font-bold leading-snug">
                    &ldquo;Cellular Evolution to 6G – An India Perspective&rdquo;
                  </p>
                </div>

                <Link
                  href="/keynote-plenary"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500 hover:to-orange-500 text-amber-200 hover:text-white border border-amber-400/40 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-amber-500/30"
                >
                  <span>Explore Keynote &amp; Plenary Details</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Countdown Timer */}
              <div className="w-full max-w-sm sm:max-w-md p-4 sm:p-5 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 glow-teal shadow-2xl overflow-hidden">
                <CountdownTimer dark label="Full Paper Submission Deadline" />
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* KEY DATES TIMELINE SUMMARY */}
      <section className="py-14 bg-navy-dark border-t border-b border-teal-DEFAULT/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div className="text-center mb-8">
              <span className="text-teal-accent font-semibold uppercase tracking-widest text-xs">
                Milestones
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 mb-2">
                Important <span className="gradient-text">Timeline</span>
              </h2>
              <div className="section-divider mx-auto" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                label: "Paper Submission",
                date: "May 15, 2027",
                desc: "Submit your full manuscript (11:59 PM IST) via ConfConnects.",
                icon: "📄",
                status: "Deadline",
                highlight: true,
              },
              {
                label: "Acceptance Notification",
                date: "June 30, 2027",
                desc: "Review results and acceptance decisions sent to authors.",
                icon: "✉️",
                status: "Upcoming",
              },
              {
                label: "Camera-Ready & Early Bird",
                date: "July 31, 2027",
                desc: "Final IEEE PDF eXpress upload, eCF, and early registration.",
                icon: "🏆",
                status: "Upcoming",
              },
              {
                label: "Conference Days",
                date: "October 2–3, 2027",
                desc: "In-person sessions, keynotes, and workshops at PDEU.",
                icon: "🎉",
                status: "Main Event",
              },
            ].map((milestone, i) => (
              <AnimatedSection key={milestone.label} delay={i * 0.1}>
                <div
                  className={`p-7 sm:p-8 rounded-3xl border text-center transition-all duration-300 h-full flex flex-col items-center justify-center hover:-translate-y-1 hover:shadow-xl ${
                    milestone.highlight
                      ? "bg-teal-DEFAULT/15 border-teal-DEFAULT/50 shadow-lg shadow-teal-DEFAULT/15"
                      : "bg-white/5 border-white/15 hover:border-teal-DEFAULT/40"
                  }`}
                >
                  <div className="text-4xl sm:text-5xl mb-3">{milestone.icon}</div>
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                      milestone.highlight
                        ? "bg-red-500/20 text-red-300 border border-red-500/40"
                        : "bg-teal-DEFAULT/20 text-teal-accent border border-teal-DEFAULT/30"
                    }`}
                  >
                    {milestone.status}
                  </span>
                  <h3 className="text-white font-black text-lg sm:text-xl">{milestone.label}</h3>
                  <p className="text-teal-accent font-extrabold text-base sm:text-lg mt-1.5">
                    {milestone.date}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm mt-2 max-w-xs leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/key-dates"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-teal-accent hover:text-white font-semibold transition-colors"
            >
              View Full Conference Schedule &amp; Deadlines <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-teal-DEFAULT font-semibold uppercase tracking-widest text-sm">
                Conference Highlights
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-navy mt-3 mb-4">
                Why Attend IC6GST 2027?
              </h2>
              <div className="section-divider mx-auto" />
            </div>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-6">
            {highlights.map((h, i) => (
              <AnimatedSection
                key={h.title}
                delay={i * 0.1}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex"
              >
                <div className="group p-8 rounded-2xl border border-gray-100 hover:border-teal-DEFAULT/30 hover:shadow-xl hover:shadow-teal-DEFAULT/10 transition-all duration-300 hover:-translate-y-2 bg-white text-center w-full flex flex-col justify-start">
                  <div className="w-14 h-14 rounded-xl bg-teal-DEFAULT/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-teal-DEFAULT group-hover:scale-110 transition-all">
                    <h.icon
                      size={26}
                      className="text-teal-DEFAULT group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-2">{h.title}</h3>
                  <p className="text-slate-light text-sm leading-relaxed mb-3">{h.desc}</p>
                  {h.link && (
                    <Link
                      href={h.link}
                      className="mt-auto inline-flex items-center justify-center gap-1.5 text-xs font-bold text-teal-DEFAULT hover:text-teal-600 transition-colors pt-2 border-t border-gray-100"
                    >
                      <span>View Speakers & Details</span>
                      <ArrowRight size={12} />
                    </Link>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* WELCOME & CONFERENCE VENUE REGION */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text description */}
            <div className="lg:col-span-6">
              <AnimatedSection direction="left">
                <span className="text-teal-DEFAULT font-semibold uppercase tracking-widest text-sm">
                  Welcome
                </span>
                <h2 className="text-4xl sm:text-5xl font-black text-navy mt-3 mb-6">
                  A Premier Forum for
                  <span className="gradient-text block">Next-Gen Technologies</span>
                </h2>
                <p className="text-slate-body leading-relaxed mb-5">
                  IC6GST 2027 provides a premier international platform for engineers,
                  researchers, scientists, and industry professionals to share cutting-edge
                  research, exchange ideas, and foster collaborations in intelligent
                  computing, 6G-and-beyond wireless communication, and sustainable ICT
                  solutions.
                </p>
                <p className="text-slate-body leading-relaxed mb-5">
                  Hosted by the Department of ICT at Pandit Deendayal Energy University
                  (PDEU) — a NAAC A++ accredited institution — in Gandhinagar, Gujarat,
                  the conference brings together global thought leaders at the frontiers
                  of technology.
                </p>
                <div className="mb-6 flex flex-wrap gap-2 text-xs sm:text-sm">
                  <span className="px-4 py-2 rounded-xl bg-teal-DEFAULT/10 text-navy font-bold border border-teal-DEFAULT/30 flex items-center gap-2">
                    <span>🤝</span> Technically Co-Sponsored by IEEE Gujarat Section and IEEE Signal Processing Society, Gujarat Chapter
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-teal-DEFAULT/10 border border-teal-DEFAULT/20 text-slate-body text-sm mb-8">
                  <p className="font-semibold text-navy mb-1">Publication Opportunity:</p>
                  <p>
                    Accepted papers will be submitted for possible inclusion into IEEE Xplore
                    subject to meeting IEEE Xplore’s scope and quality requirements.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-semibold rounded-full hover:bg-navy-light transition-all hover:-translate-y-0.5"
                  >
                    Learn More <ArrowRight size={18} />
                  </Link>
                  <a
                    href="https://www.pdpu.ac.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy text-navy font-semibold rounded-full hover:border-teal-DEFAULT hover:text-teal-DEFAULT transition-all hover:-translate-y-0.5"
                  >
                    Visit PDEU <ExternalLink size={18} />
                  </a>
                </div>
              </AnimatedSection>
            </div>

            {/* Conference Venue Region Image — Statue of Unity, Gujarat */}
            <div className="lg:col-span-6">
              <AnimatedSection direction="right">
                <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-2xl transition-all hover:shadow-teal-DEFAULT/20">
                  <div className="relative w-full overflow-hidden bg-navy-dark">
                    <img
                      src="/images/statue-of-unity.png"
                      alt="Statue of Unity, Gujarat"
                      className="w-full h-auto max-h-[420px] object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1.5 rounded-full bg-navy/85 backdrop-blur-md text-teal-accent font-bold text-xs uppercase tracking-wider shadow-lg border border-teal-DEFAULT/30">
                        Gujarat, India
                      </span>
                    </div>
                  </div>
                  <div className="p-6 bg-white">
                    <div className="mb-2">
                      <h3 className="font-black text-navy text-xl sm:text-2xl">
                        Statue of Unity, Gujarat
                      </h3>
                    </div>
                    <p className="text-slate-body text-sm leading-relaxed mb-4">
                      Statue of Unity, Ekta Nagar (Kevadia) – about 200 km from Gandhinagar, a day trip by road. Standing at 182 meters as the world’s tallest statue, the Statue of Unity
                      symbolizes national unity and engineering excellence in Gujarat. Attendees
                      of IC6GST 2027 are invited to explore the rich heritage and landmark
                      marvels of Gujarat alongside the academic sessions at PDEU.
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-slate-light">
                      <span className="flex items-center gap-1.5 font-medium">
                        <MapPin size={14} className="text-teal-DEFAULT" />
                        Ekta Nagar (Kevadia) – ~200 km from Gandhinagar
                      </span>
                      <Link
                        href="/venue"
                        className="text-teal-DEFAULT hover:underline font-semibold flex items-center gap-1"
                      >
                        Explore Venue &amp; Attractions →
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 bg-navy-dark relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
              Ready to Submit Your
              <span className="gradient-text block">Research?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Join top researchers and engineers from around the world at IC6GST 2027.
              Accepted papers will be submitted for possible inclusion into IEEE Xplore
              subject to meeting IEEE Xplore’s scope and quality requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/call-for-papers"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-teal-DEFAULT text-white font-bold rounded-full text-lg hover:bg-teal-600 hover:shadow-2xl hover:shadow-teal-DEFAULT/30 transition-all hover:-translate-y-1"
              >
                View Call for Papers <ArrowRight size={22} />
              </Link>
              <Link
                href="/registration"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-white/40 text-white font-bold rounded-full text-lg hover:border-teal-accent hover:text-teal-accent transition-all hover:-translate-y-1"
              >
                Registration Fees
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
