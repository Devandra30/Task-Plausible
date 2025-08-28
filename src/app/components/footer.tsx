"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 mt-16">

      <div className="container py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Logo & Info */}
          <div className="my-8 xl:my-0">
            <h4 className="leading-5 font-semibold tracking-wider text-gray-300">
              <Image
              width={200}
              height={200}
                src="https://plausible.io/assets/images/icon/plausible_logo_dark.svg"
                alt="Plausible Analytics"
                className="inline-block w-44 mr-1"
              />
            </h4>
            <p className="mt-4 text-gray-400 text-base leading-6">
              Made and hosted in the EU <span className="text-lg">🇪🇺</span>
              <br />
              Solely funded by our subscribers.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 xl:col-span-2">
            {/* Why Plausible */}
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h4 className="text-sm leading-5 font-semibold tracking-wider text-gray-400 uppercase">
                  Why Plausible?
                </h4>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link href="/simple-web-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      Simple metrics
                    </Link>
                  </li>
                  <li>
                    <Link href="/lightweight-web-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      Lightweight script
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-focused-web-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      Privacy focused
                    </Link>
                  </li>
                  <li>
                    <Link href="/open-source-website-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      Open source
                    </Link>
                  </li>
                  <li>
                    <Link href="/most-accurate-web-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      GA4 Accuracy comparison
                    </Link>
                  </li>
                  <li>
                    <Link href="/audience-segmentation" className="text-base leading-6 text-gray-300 hover:text-white">
                      Visitor segmentation
                    </Link>
                  </li>
                  <li>
                    <Link href="/for-ecommerce-saas" className="text-base leading-6 text-gray-300 hover:text-white">
                      Ecommerce tracking
                    </Link>
                  </li>
                  <li>
                    <Link href="/white-label-web-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      White label
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mt-12 md:mt-0">
                <h4 className="text-sm leading-5 font-semibold tracking-wider text-gray-400 uppercase">
                  Comparisons
                </h4>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link href="/vs-google-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      vs Google Analytics
                    </Link>
                  </li>
                  <li>
                    <Link href="/vs-matomo" className="text-base leading-6 text-gray-300 hover:text-white">
                      vs Matomo
                    </Link>
                  </li>
                  <li>
                    <Link href="/vs-cloudflare-web-analytics" className="text-base leading-6 text-gray-300 hover:text-white">
                      vs Cloudflare
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Community & Company */}
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h4 className="text-sm leading-5 font-semibold tracking-wider text-gray-400 uppercase">
                  Community
                </h4>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link href="/changelog" className="text-base leading-6 text-gray-300 hover:text-white">
                      What&apos;s new
                    </Link>
                  </li>
                  <li>
                    <a href="/status" target="_blank" className="text-base leading-6 text-gray-300 hover:text-white">
                      Status
                    </a>
                  </li>
                  <li>
                    <Link href="/blog" className="text-base leading-6 text-gray-300 hover:text-white">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/docs" className="text-base leading-6 text-gray-300 hover:text-white">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://github.com/plausible/analytics"
                      target="_blank"
                      className="text-base leading-6 text-gray-300 hover:text-white"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/plausiblehq"
                      target="_blank"
                      className="text-base leading-6 text-gray-300 hover:text-white"
                    >
                      Twitter
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://fosstodon.org/@plausible"
                      target="_blank"
                      rel="me"
                      className="text-base leading-6 text-gray-300 hover:text-white"
                    >
                      Mastodon
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/company/plausible-analytics/"
                      target="_blank"
                      className="text-base leading-6 text-gray-300 hover:text-white"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-12 md:mt-0">
                <h4 className="text-sm leading-5 font-semibold tracking-wider text-gray-400 uppercase">
                  Company
                </h4>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link href="/about" className="text-base leading-6 text-gray-300 hover:text-white">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-base leading-6 text-gray-300 hover:text-white">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="text-base leading-6 text-gray-300 hover:text-white">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link href="/data-policy" className="text-base leading-6 text-gray-300 hover:text-white">
                      Data policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="text-base leading-6 text-gray-300 hover:text-white">
                      Terms
                    </Link>
                  </li>
                  <li>
                    <Link href="/dpa" className="text-base leading-6 text-gray-300 hover:text-white">
                      DPA
                    </Link>
                  </li>
                  <li>
                    <Link href="/security" className="text-base leading-6 text-gray-300 hover:text-white">
                      Security
                    </Link>
                  </li>
                  <li>
                    <Link href="/imprint" className="text-base leading-6 text-gray-300 hover:text-white">
                      Imprint
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
