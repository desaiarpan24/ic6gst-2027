import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Mail,
  MapPin,
  Building2,
  ExternalLink,
  Info,
  Globe,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact IC6GST 2027 Secretariat — Department of ICT, School of Technology, PDEU, Gandhinagar.",
};

export default function ContactPage() {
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
              Get in Touch
            </Badge>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Reach out for inquiries regarding paper submissions, registrations, or general conference coordination.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Conference Secretariat & Contact Info */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div className="text-center mb-10">
              <Badge className="mb-3 text-xs bg-teal-DEFAULT text-white">
                Conference Organizing Secretariat
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-navy">
                IC6GST 2027 Secretariat
              </h2>
              <div className="section-divider mx-auto mt-4" />
            </div>

            {/* Main Secretariat Card */}
            <div className="p-8 sm:p-10 rounded-3xl border border-teal-DEFAULT/30 bg-gradient-to-br from-background via-white to-teal-DEFAULT/5 shadow-lg mb-8">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-teal-DEFAULT/15 flex items-center justify-center flex-shrink-0 shadow-inner">
                  <Building2 size={32} className="text-teal-DEFAULT" />
                </div>
                <div className="flex-1 w-full">
                  <h3 className="font-black text-navy text-xl sm:text-2xl mb-2">
                    Department of Information and Communication Technology (ICT)
                  </h3>
                  <p className="text-slate-light text-base leading-relaxed mb-4">
                    School of Technology, Pandit Deendayal Energy University (PDEU)
                  </p>

                  <div className="mb-6">
                    <a
                      href="https://pdeu.ac.in/school-of-technology/academics/information-and-communication-technology"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-DEFAULT/10 hover:bg-teal-DEFAULT text-teal-DEFAULT hover:text-white font-semibold text-xs sm:text-sm transition-all border border-teal-DEFAULT/30 shadow-sm"
                    >
                      <span>Visit Department of ICT Website</span>
                      <ExternalLink size={14} className="flex-shrink-0" />
                    </a>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-gray-100">
                    {/* Official Inquiry Email */}
                    <a
                      href="mailto:ic6gst@gmail.com"
                      className="flex items-center gap-4 p-3 rounded-2xl bg-white border border-gray-100 hover:border-teal-DEFAULT/40 hover:shadow-sm transition-all group"
                    >
                      <span className="w-11 h-11 rounded-xl bg-teal-DEFAULT/10 flex items-center justify-center group-hover:bg-teal-DEFAULT transition-all flex-shrink-0">
                        <Mail size={18} className="text-teal-DEFAULT group-hover:text-white" />
                      </span>
                      <div className="flex-1">
                        <p className="text-xs text-slate-light font-medium">Official Inquiry Email</p>
                        <p className="text-teal-DEFAULT font-bold text-base sm:text-lg">ic6gst@gmail.com</p>
                      </div>
                      <span className="text-xs font-semibold text-teal-DEFAULT hidden sm:inline-flex items-center gap-1 group-hover:underline pr-2">
                        Send Mail <ExternalLink size={12} />
                      </span>
                    </a>

                    {/* Official Conference Website */}
                    <a
                      href="https://www.ic6gst.co.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 rounded-2xl bg-white border border-gray-100 hover:border-teal-DEFAULT/40 hover:shadow-sm transition-all group"
                    >
                      <span className="w-11 h-11 rounded-xl bg-teal-DEFAULT/10 flex items-center justify-center group-hover:bg-teal-DEFAULT transition-all flex-shrink-0">
                        <Globe size={18} className="text-teal-DEFAULT group-hover:text-white" />
                      </span>
                      <div className="flex-1">
                        <p className="text-xs text-slate-light font-medium">Official Conference Website</p>
                        <p className="text-teal-DEFAULT font-bold text-base sm:text-lg">https://www.ic6gst.co.in</p>
                      </div>
                      <span className="text-xs font-semibold text-teal-DEFAULT hidden sm:inline-flex items-center gap-1 group-hover:underline pr-2">
                        Visit Site <ExternalLink size={12} />
                      </span>
                    </a>

                    {/* Conference Venue Address */}
                    <div className="flex items-start gap-4 p-3 rounded-2xl bg-white border border-gray-100">
                      <span className="w-11 h-11 rounded-xl bg-teal-DEFAULT/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MapPin size={18} className="text-teal-DEFAULT" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-light font-medium">Conference Venue Address</p>
                        <p className="font-semibold text-navy text-sm sm:text-base leading-relaxed mt-0.5">
                          Pandit Deendayal Energy University, Knowledge Corridor,
                          Raisan, Gandhinagar – 382 426, Gujarat, India
                        </p>
                      </div>
                    </div>

                    {/* Spam Folder Notice */}
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
                      <Info size={18} className="text-amber-700 mt-0.5 flex-shrink-0" />
                      <p className="leading-relaxed">
                        <strong>Note:</strong> Please make sure to check your <strong>spam / junk folder</strong> for email replies from the organizing committee (<code>ic6gst@gmail.com</code>).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="https://www.ic6gst.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-2xl border border-gray-100 hover:border-teal-DEFAULT/30 hover:shadow-md transition-all text-center group bg-white"
              >
                <p className="text-3xl mb-2">🌐</p>
                <p className="font-bold text-navy text-base group-hover:text-teal-DEFAULT transition-colors">
                  Official Website
                </p>
                <p className="text-xs text-slate-light mt-1">https://www.ic6gst.co.in</p>
              </a>
              <a
                href="https://app.confconnects.com/conference/nbCZz3fX1pFSgGiOY9NZ/mypapers"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-2xl border border-gray-100 hover:border-teal-DEFAULT/30 hover:shadow-md transition-all text-center group bg-white"
              >
                <p className="text-3xl mb-2">💻</p>
                <p className="font-bold text-navy text-base group-hover:text-teal-DEFAULT transition-colors">
                  ConfConnects Portal
                </p>
                <p className="text-xs text-slate-light mt-1">Submit & Manage Papers</p>
              </a>
              <a
                href="mailto:ic6gst@gmail.com?subject=IC6GST 2027 Query"
                className="p-6 rounded-2xl border border-gray-100 hover:border-teal-DEFAULT/30 hover:shadow-md transition-all text-center group bg-white"
              >
                <p className="text-3xl mb-2">✉️</p>
                <p className="font-bold text-navy text-base group-hover:text-teal-DEFAULT transition-colors">
                  Direct Email Inquiry
                </p>
                <p className="text-xs text-slate-light mt-1">ic6gst@gmail.com</p>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
