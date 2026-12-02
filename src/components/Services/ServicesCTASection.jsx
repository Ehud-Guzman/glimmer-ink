import { motion } from "@/utils/motion";
import { Mail, Calendar, MessageSquare, Phone, ArrowRight } from "lucide-react";
import { Link } from "@/components/ui/SlashLink";

const ServicesCTASection = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Get a response within 24 hours",
      action: "Send Message",
      href: "mailto:nyamuehud@gmail.com",
    },
    {
      icon: Calendar,
      title: "Book a Call",
      description: "Free 30-minute consultation",
      action: "Get in Touch",
      href: "/contact",
      primary: true,
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      description: "Quick replies via WhatsApp",
      action: "Chat Now",
      href: "https://wa.me/254746527253",
    },
    {
      icon: Phone,
      title: "Call",
      description: "Mon–Fri, 8AM–5PM EAT",
      action: "+254 746 527 253",
      href: "tel:+254746527253",
    },
  ];

  return (
    <section className="py-12 md:py-20 container-page">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Let's Build Something
            <span className="block text-primary dark:text-primary-light mt-2">
              Amazing Together
            </span>
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed">
            Whether you have a clear brief or just a rough idea, I'll help you shape it into
            something real. Share your project details and get a straight, honest plan.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-primary dark:text-primary-light">24h</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Response Time</div>
            </div>
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-primary dark:text-primary-light">100%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Confidential</div>
            </div>
            <div className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-primary dark:text-primary-light">Free</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Consultation</div>
            </div>
          </div>

          {/* Features */}
          <ul className="space-y-3">
            {[
              "No-pressure consultation",
              "Detailed project estimate",
              "Transparent pricing",
              "Flexible engagement models",
            ].map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary dark:bg-primary-light" />
                <span className="text-gray-700 dark:text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4"
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            const isInternal = method.href.startsWith("/");
            const cardClassName = `group block h-full p-6 rounded-2xl border transition-all duration-300 ${
              method.primary
                ? "bg-primary text-white border-primary"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-primary/50"
            }`;

            const content = (
              <>
                <div
                  className={`p-3 rounded-xl w-fit mb-4 ${
                    method.primary ? "bg-white/20" : "bg-primary/10 dark:bg-primary/20"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      method.primary ? "text-white" : "text-primary dark:text-primary-light"
                    }`}
                  />
                </div>

                <h3
                  className={`text-xl font-bold mb-2 ${
                    method.primary ? "text-white" : "text-gray-900 dark:text-white"
                  }`}
                >
                  {method.title}
                </h3>

                <p
                  className={`mb-4 text-sm ${
                    method.primary ? "text-white/95" : "text-gray-600 dark:text-gray-300"
                  }`}
                >
                  {method.description}
                </p>

                <div
                  className={`flex items-center gap-2 text-sm font-medium ${
                    method.primary ? "text-white" : "text-primary dark:text-primary-light"
                  }`}
                >
                  {method.action}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </>
            );

            return (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {isInternal ? (
                  <Link to={method.href} className={cardClassName}>
                    {content}
                  </Link>
                ) : (
                  <motion.a
                    href={method.href}
                    className={cardClassName}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {content}
                  </motion.a>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Divider */}
      <div className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-800 text-center">
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Prefer to share details about your project first?
        </p>
        <Link
          to="/contact"
          className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200
                         font-semibold rounded-lg border border-gray-300 dark:border-gray-700
                         hover:border-primary dark:hover:border-primary-light
                         hover:text-primary dark:hover:text-primary-light
                         transition-all duration-300 inline-flex items-center gap-2"
        >
          <Mail className="w-4 h-4" />
          Send Project Brief
        </Link>
      </div>
    </section>
  );
};

export default ServicesCTASection;
