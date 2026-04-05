import ContactForm from "@/components/contact/ContactForm";
import { GithubIcon, LinkedinIcon, InstagramIcon, TwitterXIcon, MailIcon, MapPinIcon } from "@/components/ui/icons";

export default function ContactPage() {
  return (
    <section className="py-24 md:py-32 min-h-screen">
      <div className="container-portfolio">
        {/* Header */}
        <div className="mb-16">
          <span className="eyebrow inline-block mb-4">Get in Touch</span>
          <h1 className="text-display text-white max-w-2xl leading-[1.05]">
            Let&apos;s build something{" "}
            <span className="text-[#BFFF00]">remarkable</span>.
          </h1>
          <p className="text-[#A0A0A0] font-inter text-lg mt-6 max-w-xl leading-relaxed">
            Have a project in mind, a question, or just want to say hello?
            I&apos;d love to hear from you. Currently accepting new projects for Q2 2025.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="card p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#1F1F1F] flex items-center justify-center shrink-0">
                  <MailIcon size={18} className="text-[#BFFF00]" />
                </div>
                <div>
                  <p className="text-[#5A5A5A] text-xs font-syne uppercase tracking-widest mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:hello@khanguyen.design"
                    className="text-white font-inter text-sm hover:text-[#BFFF00] transition-colors"
                  >
                    hello@khanguyen.design
                  </a>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#1F1F1F] flex items-center justify-center shrink-0">
                  <MapPinIcon size={18} className="text-[#BFFF00]" />
                </div>
                <div>
                  <p className="text-[#5A5A5A] text-xs font-syne uppercase tracking-widest mb-1">
                    Location
                  </p>
                  <p className="text-white font-inter text-sm">
                    Ho Chi Minh City, Vietnam
                  </p>
                  <p className="text-[#5A5A5A] font-inter text-xs mt-1">
                    UTC+7 — Available for remote worldwide
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#1F1F1F] flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div>
                  <p className="text-[#5A5A5A] text-xs font-syne uppercase tracking-widest mb-1">
                    Availability
                  </p>
                  <p className="text-white font-inter text-sm">
                    Open for new projects
                  </p>
                  <p className="text-[#5A5A5A] font-inter text-xs mt-1">
                    Available from April 2025
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-[#5A5A5A] text-xs font-syne uppercase tracking-widest mb-4">
                Connect
              </p>
              <div className="flex gap-3">
                {[
                  { icon: GithubIcon, href: "https://github.com/khanguyen", label: "GitHub" },
                  { icon: LinkedinIcon, href: "https://linkedin.com/in/khanguyen", label: "LinkedIn" },
                  { icon: InstagramIcon, href: "https://instagram.com/kha.designs", label: "Instagram" },
                  { icon: TwitterXIcon, href: "https://x.com/khanguyn", label: "X / Twitter" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-11 h-11 border border-[#1F1F1F] flex items-center justify-center text-[#A0A0A0] hover:border-[#BFFF00] hover:text-[#BFFF00] transition-all duration-200 cursor-pointer"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card p-6 md:p-8">
              <h2 className="font-syne text-lg font-bold text-white mb-6">
                Send a message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
