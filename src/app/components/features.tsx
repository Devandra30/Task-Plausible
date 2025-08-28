"use client";

import { CheckIcon } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "It's time to ditch Google Analytics",
      description:
        "Google Analytics is frustrating to use, difficult to understand, slow to load and privacy-invasive. That's why we built Plausible Analytics, a simple but powerful alternative.Here's what makes Plausible a great Google Analytics alternative and why over 15,000 paying subscribers trust us with their website and business insights:",
    },
    {
      title: "Simple analytics at a glance",
      description:
        "Plausible is simple analytics. It is easy to understand and it cuts through the noise. Check your site traffic and get all the essential insights on one page in one minute. There are no layers of menus, there is no need for you to build custom reports, custom dashboards or PowerPoint documents. You can even import your Google Analytics stats.",
    },
    {
      title: "Lightweight script that keeps your site speed fast",
      description:
        "Plausible is lightweight analytics. Our script is 75 times smaller than Google Analytics. Your page weight will be cut down, your site will load faster and you'll reduce your carbon footprint for a greener and more sustainable web. A site with 100,000 monthly visitors can save 8.2 kg of CO2 emissions per year by switching.",
    },
    {
      title: "No need for cookie banners or GDPR consent",
      description:
        "Plausible is privacy-friendly analytics. All the site measurement is carried out absolutely anonymously. Cookies are not used and no personal data is collected. There are no persistent identifiers. No cross-site or cross-device tracking either. Your site data is not used for any other purposes. All visitor data is exclusively processed with servers owned and operated by European companies and it never leaves the EU.",
    },
    {
      title: "Track goal conversions, revenue and campaigns",
      description:
        "Plausible is powerful. Segment your audience by any metric you click on. Analyze paid campaigns. Track ecommerce revenue, outbound link clicks, file downloads and 404 error pages. Track engagement metrics like scroll depth, bounce rate, and time spent on page. Create custom events with custom dimensions to track conversions and attribution. Increase conversions using funnel analysis.",
    },
    {
      title: "Invite team members and share your dashboard",
      description:
        "Plausible is shareable. Your stats are private by default but you can choose to be transparent and make them public so anyone with your custom link can view them. You can embed the dashboard into your website too. Stats can also be shared privately by generating a secure link. You can invite team members and assign user roles too.",
    },
    {
      title: "Smooth transition from Google Analytics",
      description:
        "There's a realtime dashboard, an entry pages report and integration with Search Console. You can track your paid campaign conversions, invite team members and count visitors who ignore the consent banner. We exclude data center bot traffic by default. You can even import your historical stats. Learn how to get the most out of your Plausible experience and join thousands who have already migrated from Google Analytics.",
    },
    
  ];

  const shortFeatures = [
    {
      title: "Automatic scroll depth tracking",
      description:
        "Plausible automatically tracks scroll depth (1-100%) for all pages—no complex setup or tag managers needed like with Google Analytics and other tools.",
    },
    {
      title: "Track AI traffic accurately",
      description:
        "Track which AI tools, like ChatGPT, Perplexity, DeepSeek, etc., send you traffic. See which pages are driving AI traffic, which conversions are being met, and more.",
    },
    {
      title: "Track SEO performance",
      description:
        "Connect Google Search Console to see search terms driving Google traffic within your Plausible dashboard. Analyze SEO content performance and track organic conversions—all in one place.",
    },
    {
      title: "Track ad performance, and any other campaigns",
      description:
        "Track your UTM tags, along with an automatic breakdown of channels like Affiliates, Display, Email, Paid Search, Paid Social, Referral, etc.",
    },
    {
      title: "Real Time dashboard",
      description:
        "Monitor live site activity. The real-time view matches the default dashboard with the same reports and metrics. Updates every 30 seconds—no refresh needed.",
    },
    {
      title: "Codeless goals and revenue tracking",
      description:
        "Mark any pageviews as goals—no coding needed. Monitor file downloads, outbound clicks, etc., with a ready-made code snippet.",
    },
    {
      title: "Track user journeys with Funnels",
      description:
        "Analyze user flow across pages, domains, subdomains, including custom events. See the percentage of visitors who complete conversions and where drop-offs occur.",
    },
    {
      title: "Works with whatever you work with",
      description:
        "Use our WordPress plugin for easy setup, track WooCommerce funnels in one click, or build custom Looker Studio dashboards.",
    },
  ];

  return (
    <section className="w-full px-4 py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        {/* Bagian utama fitur */}
        <div className="space-y-16 mb-20 max-w-2xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bagian tambahan */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            What can you do with Plausible Analytics?
          </h2>
          <p className="text-lg text-center text-gray-600 leading-relaxed max-w-2xl mx-auto mb-12">
            Our features are built based on years of user feedback, making sure
            you work with exactly what you need. Each one is designed with
            simplicity in mind, so you finally dont need any training to use
            analytics.
          </p>

        </div>

        {/* Grid dengan icon centang */}
        <dl className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {shortFeatures.map((feature, index) => (
            <div key={index} className="flex space-x-3">
              <CheckIcon className="h-6 w-6 flex-shrink-0 text-green-500" />
              <div className="space-y-2">
                <dt className="text-lg font-medium leading-6 text-gray-900">
                  {feature.title}
                </dt>
                <dd className="text-base leading-6 text-gray-500">
                  {feature.description}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
