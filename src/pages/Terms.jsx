import SEOHead from "@/components/SEO/SEOHead";
import pageSeo from "@/data/pageSeo";
import { LOCATION_LABEL } from "@/data/location";

const UPDATED = "2 December 2026";

// Plain-language terms for the website and for commissioned work.
//
// Deliberate rule: every number that would actually bind a client (deposit,
// payment milestones, how many revision rounds, the support window, hourly
// rate) is deferred to the written quote, so this page can never contradict a
// real agreement. The only commitments repeated here are ones already
// published on /services: milestone-based payments, one round of revisions and
// 30 days post-launch support.
//
// TODO (owner): read this page through and approve it before it is linked
// publicly, in particular "What it costs and when you pay" and "Cancelling a
// project", which are business policy rather than restatements of the site.
// Bump UPDATED whenever this file or the quote template changes.
const sections = [
  {
    title: "Who we are",
    blocks: [
      {
        p: `GlimmerInk Creations is a web design and development business run by Ehud Mwai in ${LOCATION_LABEL}. These terms cover this website (glimmerink.co.ke) and any design, development or support work we do for you.`,
      },
      {
        p: "By using this site or commissioning work from us, you accept these terms. If you do not accept them, please do not use the site and do not start a project with us.",
      },
      {
        p: "If the written quote we send you says something different from these terms, the quote wins for that project. The quote is the specific agreement; this page is the general one.",
      },
    ],
  },
  {
    title: "About this website",
    blocks: [
      {
        p: "This site describes our services, shows work we have done and lets you try working demos. Prices shown on it are starting prices in Kenyan shillings (KES), and the cost estimator gives you an estimate only. Neither is a quote or a binding offer.",
      },
      {
        p: "Only a written quote that we send you and you accept is an offer to do the work.",
      },
      {
        p: "The demos are examples that run on sample data, to show how a system behaves. Nothing you type into a demo should be treated as private, permanent or as a real record.",
      },
    ],
  },
  {
    title: "Quotes and how a project starts",
    blocks: [
      {
        p: "Tell us what you need through the contact form, by email, on a call or on WhatsApp. We reply with a written quote that sets out:",
      },
      {
        list: [
          "what is included, page by page or feature by feature",
          "the price in KES and the payment milestones",
          "the delivery timeline and what it depends on",
          "how many rounds of revisions are included",
          "the support included after launch",
          "anything that is explicitly not included",
        ],
      },
      {
        p: "The project starts when you accept the quote in writing and the first payment in the quote reaches us. Anything not listed in the quote is not included, and changes are priced before they are built.",
      },
    ],
  },
  {
    title: "What it costs and when you pay",
    blocks: [
      {
        p: "We work in three ways, described on the services page: a fixed project price, a monthly retainer, or an hourly rate. The quote tells you which one applies and what the figures are.",
      },
      {
        h: "Fixed-price projects",
        p: "Payment is made in milestones, as set out in the quote. The first payment reserves your slot and gets the work started, and the balance is due before we hand over the finished work or put it live.",
      },
      {
        h: "Retainers and hourly work",
        p: "Retainers are invoiced monthly in advance for the hours agreed. Hourly work is invoiced with a short summary of what the time was spent on. Unused retainer hours do not roll over unless the quote says they do.",
      },
      {
        h: "Invoices and overdue payments",
        p: "Invoices are due on the terms shown on the invoice. If an invoice is overdue we may pause the work and hold back hand-over, files and access until it is settled. We will always tell you before we do that.",
      },
      {
        h: "Costs we do not cover",
        p: "Domain names, hosting, SSL, paid APIs, SMS or airtime bundles, M-Pesa or bank charges, stock photography, paid fonts and app store fees are not included unless the quote says so. They are usually paid directly by you and stay in your name.",
      },
    ],
  },
  {
    title: "What we need from you",
    blocks: [
      {
        list: [
          "Your content and materials in a usable format: text, images, logo files, product data and any logins we need",
          "One person on your side who can give consolidated feedback and final approval",
          "Feedback within a reasonable time at each stage",
          "Prompt answers to questions that block the next step",
        ],
      },
      {
        p: "If content or feedback arrives late, the timeline moves by at least as much, and we may need to reschedule your slot behind work that is ready to go.",
      },
      {
        p: "By sending us content, you confirm you have the right to use it and that it does not infringe anyone else's rights, break any agreement or break the law.",
      },
    ],
  },
  {
    title: "Revisions and changes",
    blocks: [
      {
        p: "The number of revision rounds included is stated in the quote, and our project-based package includes one round of revisions. A round means one set of consolidated feedback that we work through.",
      },
      {
        p: "Extra rounds, new pages, new features, a redesign after approval, or a change of direction are additional work. We price them and agree them with you before building them, so there are no surprise invoices.",
      },
      {
        p: "Once you approve a milestone or a design, reopening it counts as new work.",
      },
    ],
  },
  {
    title: "Timelines",
    blocks: [
      {
        p: "Timelines in a quote are estimates made in good faith. How fast we finish depends on how quickly you supply content and feedback, and on third parties such as registrars, hosts and payment providers.",
      },
      {
        p: "If something is going to slip, we tell you as soon as we know and give you a new estimate rather than going quiet.",
      },
      {
        p: "We are not responsible for delay caused by things outside our reasonable control, such as power or internet outages, serious illness, third-party outages or civil disruption.",
      },
    ],
  },
  {
    title: "Who owns the work",
    blocks: [
      {
        p: "When the final invoice for a project is paid, you own the design and code we wrote for you, for the purpose described in your quote. Until it is paid, we own it.",
      },
      {
        p: "We keep the right to show the finished work in our portfolio, on this site and on social media, unless you ask us in writing to keep it private. Tell us before the project ends if you need it kept private.",
      },
      {
        p: "Fonts, icons, images, plugins and open-source libraries made by someone else stay under their own licences. Where a licence needs a credit or a paid tier, the quote says so.",
      },
      {
        p: "We keep the right to reuse the general knowledge, techniques and internal tools we used. That does not include your content, your data or your branding.",
      },
    ],
  },
  {
    title: "After launch",
    blocks: [
      {
        p: "Support after launch runs for the period stated in the quote, and our project-based package includes 30 days of post-launch support. It covers fixing bugs in what we delivered, at no extra cost.",
      },
      {
        p: "It does not cover new features, content edits, extra training beyond the quote, problems caused by third-party services, hosting or domain issues, or changes made by you or anyone else after hand-over.",
      },
      {
        p: "After that period, work continues on an hourly rate or a monthly retainer, whichever suits you.",
      },
    ],
  },
  {
    title: "Domains, hosting and other services",
    blocks: [
      {
        p: "Wherever possible, domains, hosting accounts and payment or messaging accounts are set up in your name, so you keep control of them. You are responsible for renewing them and for the bills and the terms of those providers.",
      },
      {
        p: "We cannot control what a third-party provider does, so we are not responsible for their downtime, price changes, policy changes or account suspensions. We will help you sort out problems where we can, and we will not leave you without the access details you need.",
      },
    ],
  },
  {
    title: "Cancelling a project",
    blocks: [
      {
        p: "Either of us can stop a project by telling the other in writing.",
      },
      {
        p: "If you cancel, you pay for the work done up to that point, and for anything already committed on your behalf, such as a domain, a licence or a subscription.",
      },
      {
        p: "The first payment covers the time set aside for your project and the work already done, so it is not refundable once work has started. If you change your mind before we have started, tell us and we refund it, less anything we have already paid out on your behalf.",
      },
      {
        p: "If we stop a project for our own reasons, we refund anything you have paid for work we have not done, and hand over whatever is finished.",
      },
    ],
  },
  {
    title: "Keeping things private",
    blocks: [
      {
        p: "We keep your business information, logins, plans and anything else you share with us private, and use it only to do the work.",
      },
      {
        p: "In return, please keep unpublished work, quotes and access details private too.",
      },
      {
        p: "If your organisation needs a written non-disclosure agreement, say so before the project starts and we will sign a reasonable one.",
      },
    ],
  },
  {
    title: "Limits on our responsibility",
    blocks: [
      {
        p: "We do the work with reasonable skill and care, and we fix anything we got wrong within the support period.",
      },
      {
        p: "We are not responsible for indirect or knock-on losses, such as lost profit, lost sales, lost data or damage to reputation, and our total responsibility for a project is limited to the fees you paid us for that project.",
      },
      {
        p: "You are responsible for keeping your own backups of content, data and files. A website or system we build is not a backup service.",
      },
      {
        p: "Nothing in these terms removes any right you have under Kenyan law that cannot be excluded or limited.",
      },
    ],
  },
  {
    title: "Using this website",
    blocks: [
      {
        p: "Please do not try to break into the site, overload it, scrape it in bulk, or copy its content, design or code and pass it off as your own.",
      },
      {
        p: "Screenshots, photographs and case-study images belong to us or to the client shown. Ask before reusing them.",
      },
      {
        p: "Links to other websites are there for convenience. We do not control those sites and are not responsible for them.",
      },
    ],
  },
  {
    title: "Changes to these terms",
    blocks: [
      {
        p: "We may update these terms from time to time. The date at the top shows when they last changed.",
      },
      {
        p: "The version in force when you accepted your quote applies to that project.",
      },
    ],
  },
  {
    title: "Law and disagreements",
    blocks: [
      {
        p: "These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction over any dispute.",
      },
      {
        p: "If something goes wrong, talk to us first in writing and give us a chance to put it right. Almost everything gets sorted that way, and quickly.",
      },
    ],
  },
  {
    title: "Contact us",
    blocks: [
      {
        p: "For any question about these terms or a project, email nyamuehud@gmail.com or call +254 746 527 253.",
      },
    ],
  },
];

const Terms = () => (
  <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen">
    <SEOHead {...pageSeo.terms} />

    <article className="container-page max-w-3xl pt-10 pb-16 md:pt-16 md:pb-24">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-primary dark:text-primary-light">
        <span className="h-px w-8 bg-primary/60 dark:bg-primary-light/60" aria-hidden="true" />
        Legal
      </p>
      <h1 className="font-display text-[2rem] sm:text-5xl font-bold leading-[1.1] tracking-tight mb-3">
        Terms of Service
      </h1>
      <p className="text-sm text-text-light/65 dark:text-text-dark/60 mb-10">
        Last updated: {UPDATED}
      </p>

      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-xl sm:text-2xl font-bold mb-3">{section.title}</h2>
            <div className="space-y-3">
              {section.blocks.map((block, index) => (
                <div key={index}>
                  {block.h && <h3 className="font-semibold mb-1">{block.h}</h3>}
                  {block.p && (
                    <p className="text-text-light/80 dark:text-text-dark/80 leading-relaxed">
                      {block.p}
                    </p>
                  )}
                  {block.list && (
                    <ul className="space-y-2 pl-1">
                      {block.list.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-text-light/80 dark:text-text-dark/80"
                        >
                          <span
                            className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-800 text-sm text-text-light/70 dark:text-text-dark/65">
        This page is general information about how we work. It is not a substitute for reading your
        quote, and it is not legal advice.
      </p>
    </article>
  </div>
);

export default Terms;
