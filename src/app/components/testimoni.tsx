import Image from "next/image";

export default function Testimoni() {
  const stats = [
    { value: "15k", label: "Paying subscribers" },
    { value: "173B", label: "Tracked pageviews" },
    { value: "99.99%", label: "Uptime (Last 90 days)" },
  ];

  const tweets = [
    {
      name: "Cyrus Shepard",
      username: "@cyrusshepard",
      avatar: "https://plausible.io/assets/images/twitter/cyrusshepard.jpg",
      profile: "Cyrus Shepard",
      tweetUrl: "https://twitter.com/cyrusshepard/status/1714380470862131344",
      text: `Using GA4 + simultaneously testing several "simpler" alternatives. 100% favorite so far is Plausible.\n\nNot free/not a ton of bells and whistles, but SOOOO easy to use (for clients too) and the data is near real-time. Good solution for ~70% of websites that have trouble with GA4.`,
    },
    {
      name: "Prezly",
      username: "@Prezly",
      avatar: "https://plausible.io/assets/images/twitter/Prezly.jpg",
      profile: "Prezly",
      tweetUrl: "https://twitter.com/Prezly/status/1566772185712267266",
      text: `We are super excited to announce that Prezly now has analytics! Thanks to Plausible, our users can access simple, privacy-minded, and lightweight data right from the dashboard. 
      https://www.prezly.com/help/analytics-dashboard`,
    },
    {
      name: "Rob Hope",
      username: "@robhope",
      avatar: "https://plausible.io/assets/images/twitter/robhope.jpg",
      profile: "Rob Hope",
      tweetUrl: "https://twitter.com/robhope/status/1351465826109558784",
      text: `Just replaced my full network's Google Analytics with Plausible - I can't remember when last I was this impressed by a SaaS UX + design 💯\n\nBecame a paying customer within 1hr of the 30-day trial.`,
    },
    {
      name: "DHH",
      username: "@dhh",
      avatar: "https://plausible.io/assets/images/twitter/dhh.jpg",
      profile: "https://plausible.io/assets/images/twitter/dhh.jpg",
      tweetUrl: "https://twitter.com/dhh/status/1438785402576506884",
      text: `Been a very happy customer of Plausible at Basecamp. Wonderful to see domains like web stats that were once a wasteland due to monopoly weight spring new, better options ❤️`,
    },
    {
      name: "Laura Roeder",
      username: "@lkr",
      avatar: "https://plausible.io/assets/images/twitter/lkr.jpg",
      profile: "https://plausible.io/assets/images/twitter/lkr.jpg",
      tweetUrl: "https://x.com/lkr/status/1792637010567385355",
      text: `I've been super happy with Plausible. All the conversion tracking we need, it has every report we use.`,
    },
    {
      name: "John O'Nolan",
      username: "@JohnONolan",
      avatar: "https://plausible.io/assets/images/twitter/JohnONolan.jpg",
      profile: "https://plausible.io/assets/images/twitter/JohnONolan.jpg",
      tweetUrl: "https://twitter.com/JohnONolan/status/1488921946062569480",
      text: `Check out Plausible if you haven't yet — fantastic product, $190/mo for 5M views, or less when paid annually. We switched over everything from GA.`,
    },
  ];

  return (
    <div className="py-6 overflow-hidden bg-white md:py-8 lg:py-12">
      <div className="container mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center text-gray-900 sm:text-4xl">
          People ❤️ Plausible
        </h2>
        <p className="max-w-3xl mx-auto mt-3 text-xl text-center text-gray-500 sm:mt-4">
          Plausible is built for scale and can serve sites with hundreds of
          millions of monthly visitors. Thousands of sites, startups and some of
          the worlds leading brands have already made the switch from Google
          Analytics and other services.
        </p>

        {/* Stats */}
        <div className="pb-12 mt-10 bg-white sm:pb-16">
          <div className="relative w-full">
            <div className="mx-auto">
              <dl className="bg-white rounded-lg sm:grid sm:grid-cols-3">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col p-6 text-center border-gray-100 
                      ${idx === 0 ? "border-b sm:border-r sm:border-0" : ""}
                      ${idx === 1 ? "border-t border-b sm:border-l sm:border-r sm:border-0" : ""}
                      ${idx === 2 ? "border-t sm:border-l sm:border-0" : ""}`}
                  >
                    <dt className="order-2 mt-2 text-lg font-medium text-gray-500 leading-6">
                      {stat.label}
                    </dt>
                    <dd className="order-1 text-5xl font-extrabold text-indigo-600">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Tweets */}
        <div className="md:grid gap-4 grid-cols-3">
          {tweets.map((t, idx) => (
            <div key={idx} className="my-4 md:m-0">
              <div className="p-4 border border-gray-100 rounded-lg">
                <div className="flex items-center">
                  <a
                    className="flex items-center group"
                    href={t.profile}
                    target="_blank"
                  >
                    <Image
                    width={200}
                    height={200}
                      className="w-10 rounded-full"
                      src={t.avatar}
                      alt={t.name}
                    />
                    <div className="ml-2 leading-tight">
                      <div className="font-bold group-hover:text-blue-500">
                        {t.name}
                      </div>
                      <div className="text-xs text-gray-500">{t.username}</div>
                    </div>
                  </a>
                  <a
                    className="ml-auto twitter-icon"
                    href={t.tweetUrl}
                    target="_blank"
                  />
                </div>
                <div className="mt-2 text-sm whitespace-pre-wrap cursor-text tweet-text">
                  {t.text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
