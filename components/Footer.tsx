import Link from "next/link";
import { Mail, MapPin, ExternalLink, Globe } from "lucide-react";
import Logo from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/committees", label: "Committees" },
  { href: "/call-for-papers", label: "Call for Papers" },
  { href: "/key-dates", label: "Key Dates" },
  { href: "/registration", label: "Registration" },
  { href: "/keynote-plenary", label: "Keynote & Plenary Talks" },
  { href: "/venue", label: "Venue" },
  { href: "/contact", label: "Contact" },
  { href: "/sponsorship", label: "Sponsorship" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Logo inverted className="h-10 w-auto" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-[#0F172A] border border-slate-700/60 font-black text-base tracking-tight shadow-xs inline-flex items-center gap-0.5">
                  <span className="font-ic text-[#FF9933]">IC</span>
                  <span className="font-6g text-white tracking-wider">6G</span>
                  <span className="font-st text-[#22c55e]">ST</span>
                </span>
                <span className="text-white font-sans font-black text-lg">2027</span>
              </div>
              <p className="text-xs text-teal-accent">PDEU, Gandhinagar</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            International Conference on Intelligent Computing, 6G-and-Beyond Communication
            and Sustainable Technologies. October 2–3, 2027.
          </p>
          <div className="mt-4 flex flex-col gap-1.5">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-full bg-teal-DEFAULT/20 text-teal-accent text-xs">Technically co-sponsored by IEEE Gujarat Section</span>
              <span className="px-2.5 py-1 rounded-full bg-teal-DEFAULT/20 text-teal-accent text-xs">Peer Reviewed</span>
            </div>
            <p className="text-xs text-gray-400">Technically co-sponsored by IEEE Gujarat Section and IEEE Signal Processing Society, Gujarat Chapter</p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-400 text-sm hover:text-teal-accent transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-teal-DEFAULT group-hover:w-2 transition-all"></span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

                {/* Contact */}
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3 text-gray-400">
              <MapPin size={16} className="text-teal-accent mt-0.5 flex-shrink-0" />
              <span>Dept. of ICT, PDEU<br />Raisan, Gandhinagar – 382 426<br />Gujarat, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-teal-accent flex-shrink-0" />
              <a href="mailto:ic6gst@gmail.com" className="text-gray-400 hover:text-teal-accent transition-colors">
                ic6gst@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Globe size={16} className="text-teal-accent flex-shrink-0" />
              <a
                href="https://www.ic6gst.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-accent transition-colors"
              >
                https://www.ic6gst.co.in
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href="https://pdeu.ac.in/school-of-technology/academics/information-and-communication-technology"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-DEFAULT/20 hover:bg-teal-DEFAULT text-teal-accent hover:text-navy-dark font-semibold text-xs transition-all border border-teal-DEFAULT/40 w-fit group shadow-xs"
            >
              <span>Visit Dept. of ICT Website</span>
              <ExternalLink size={13} className="flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="https://www.pdpu.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-teal-accent transition-colors"
            >
              Visit PDEU Main Portal <ExternalLink size={11} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© 2026–2027 IC6GST 2027 — PDEU, Gandhinagar. All rights reserved.</p>
          <p>Organized by Department of ICT, Pandit Deendayal Energy University</p>
        </div>
      </div>
    </footer>
  );
}
