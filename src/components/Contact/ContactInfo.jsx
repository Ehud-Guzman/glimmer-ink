import { motion } from "@/utils/motion";
import { MapPin, Mail, Clock, Linkedin, Twitter, Instagram } from "lucide-react";
import { LOCATION_LABEL } from "@/data/location";
import { SITE_EMAIL, SITE_PHONE } from "@/data/schema";
import { OFFICE_HOURS } from "@/utils/studioTime";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import CallCard from "./CallCard";
import StudioClock from "./StudioClock";

const DETAIL = "text-sm text-gray-600 dark:text-gray-300";

// One shell for the three plain tiles, so they keep matching the live phone tile
// sitting between them (see CallCard) instead of drifting apart. The entrance is
// the CSS `.card-fade-in` rather than a JS animation, so the prerendered cards
// are visible before - and without - hydration.
const InfoCard = ({ icon, title, color, delay = 0, children }) => {
  const Icon = icon;

  return (
    <div
      style={{ "--fade-delay": `${delay}s` }}
      className="card-fade-in bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
};

const ContactInfo = () => {
  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/glimmerink",
      color:
        "bg-blue-600/10 dark:bg-blue-600/20 hover:bg-blue-600/20 dark:hover:bg-blue-600/30 text-blue-700 dark:text-blue-400",
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://x.com/GlimmerInk_",
      color:
        "bg-sky-500/10 dark:bg-sky-500/20 hover:bg-sky-500/20 dark:hover:bg-sky-500/30 text-sky-700 dark:text-sky-400",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/glimmerink.creations",
      color:
        "bg-pink-500/10 dark:bg-pink-500/20 hover:bg-pink-500/20 dark:hover:bg-pink-500/30 text-pink-700 dark:text-pink-400",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in touch</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard
            icon={MapPin}
            title="Location"
            color="bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400"
            delay={0}
          >
            <p className={DETAIL}>{LOCATION_LABEL}</p>
            <p className={DETAIL}>Meet in person or work remotely</p>
          </InfoCard>

          <CallCard delay={0.1} />

          <InfoCard
            icon={Mail}
            title="Email"
            color="bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400"
            delay={0.2}
          >
            <p className={`${DETAIL} break-words`}>{SITE_EMAIL}</p>
            <p className={DETAIL}>Response within 24h</p>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="inline-block mt-3 text-sm font-medium text-primary dark:text-primary-light hover:underline"
            >
              Send Email
            </a>
          </InfoCard>

          <InfoCard
            icon={Clock}
            title="Working Hours"
            color="bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400"
            delay={0.3}
          >
            <p className={DETAIL}>{OFFICE_HOURS.days}</p>
            <p className={DETAIL}>
              <StudioClock variant="line" />
            </p>
          </InfoCard>
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Connect online</h3>
        <div className="flex gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 ${social.color}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="text-sm font-medium">{social.label}</span>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20 rounded-xl p-5 border border-primary/20">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
          Need immediate assistance?
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
          For urgent inquiries, call directly or send a WhatsApp message.
        </p>
        <a
          href={`https://wa.me/${SITE_PHONE.replace("+", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors duration-300 text-sm font-medium"
        >
          <WhatsAppIcon />
          WhatsApp Chat
        </a>
      </div>
    </div>
  );
};

export default ContactInfo;
