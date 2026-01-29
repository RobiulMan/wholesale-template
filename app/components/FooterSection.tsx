import React from 'react';
import { Mail, Phone, MapPin, Github, Twitter, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import JsonLd from '@/app/components/JsonLd/JsonLd';
import Logo from './Logo';
const FooterSection = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          inLanguage: 'en-US',
          isPartOf: {
            '@type': 'WebSite',
            name: 'Excellusense Wholesale Trading Supplies Ltd.',
            url: 'https://excellusense.com',
          },
          about: {
            '@type': 'Organization',
            name: 'Excellusense Wholesale Trading Supplies Ltd.',
            url: 'https://excellusense.com',
            logo: 'https://excellusense.com/images/excellusense-og-image.jpg',
            description:
              'Leading provider of big brand toiletry and household products to wholesalers and retailers',
          },
          mainEntity: {
            '@type': 'ContactPoint',
            telephone: '+1 (316) 208-6583',
            email: 'support@excellusense.com',
            contactType: 'customer service',
            areaServed: ['US', 'CA', 'UK', 'Europe'],
            availableLanguage: ['English'],
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '331 Quail Dr N Phoenixville',
            addressLocality: 'Phoenixville',
            addressRegion: 'PA',
            addressCountry: 'US',
            postalCode: '19460',
          },
        }}
      />
      <footer className="bg-background border-t dark:bg-gray-900">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <Logo />

              <p className="mb-4 text-muted-foreground">
                Excellusense Wholesale Trading Supplies . is a leading provider of mobile and
                electronic accessories products to wholesalers and retailers in the US, CA, UK and
                Europe.{' '}
              </p>
              <div className="flex space-x-4 mt-4">
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Facebook size={20} />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Twitter size={20} />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Instagram size={20} />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin size={20} />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github size={20} />
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Navigation</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categories"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    <Link
                      href="https://www.google.com/maps/place/331+Quail+Dr+N,+Phoenixville,+PA+19460,+USA/@40.1491907,-75.5000029,17z/data=!4m15!1m8!3m7!1s0x89c691b9477b1ebb:0x1abead6296216a43!2s331+Quail+Dr+N,+Phoenixville,+PA+19460,+USA!3b1!8m2!3d40.1491907!4d-75.5000029!16s%2Fg%2F11fx0pr604!3m5!1s0x89c691b9477b1ebb:0x1abead6296216a43!8m2!3d40.1491907!4d-75.5000029!16s%2Fg%2F11fx0pr604?entry=ttu&g_ep=EgoyMDI1MDQwNi4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      className="hover:underline"
                    >
                      331 Quail Dr N Phoenixville, PA 19460
                    </Link>
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone className="mr-2 h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    <Link
                      href="tel:+13162086583"
                      className="text-gray-600 hover:underline"
                    >
                      +1 (316) 208-6583
                    </Link>
                  </span>
                </li>
                <li className="flex items-center">
                  <Mail className="mr-2 h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    <Link
                      className="text-gray-600 hover:underline"
                      href="mailto:support@excellusense.com"
                    >
                      support@excellusense.com
                    </Link>
                  </span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-xl font-bold mb-4">Newsletter</h3>
              <p className="mb-4 text-muted-foreground">
                Subscribe to our newsletter for the latest updates.
              </p>
              <div className="flex flex-col space-y-2">
                <Input
                  type="email"
                  placeholder="Your email address"
                />
                <Button>Subscribe</Button>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm">
            <p>© {currentYear} excellusense. All rights reserved.</p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-6">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="hover:text-foreground transition-colors"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterSection;
