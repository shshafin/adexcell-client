import Link from "next/link";
import {
  Facebook,
  Linkedin,
  Instagram,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import Image from "next/image";

const XIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Footer() {
  const services = [
    "Web Development",
    "Software Development",
    "App Development",
    "Digital Marketing",
    "WordPress Development",
  ];

  const company = [
    "About Us",
    "Portfolio",
    "Blog",
    "Contact",
    "Terms & Conditions",
    "Privacy Policy",
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading font-bold text-2xl mb-4">
              <Image
                src="/footlogo.png"
                alt="Adexcell Logo"
                width={150}
                height={50}
              />
            </h3>

            <p className="text-primary-foreground/80 mb-6 max-w-md">
              We create exceptional digital experiences through innovative web
              development, software solutions, and strategic digital marketing.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3">
                <MapPin
                  size={16}
                  className="mt-1 text-accent"
                />
                <div className="text-primary-foreground/80 text-sm">
                  <p>Priyo Prangan (Level 2),</p>
                  <p>House 47, Road 15, Sector 3,</p>
                  <p>Azampur, Uttara, Dhaka</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone
                  size={16}
                  className="text-accent"
                />
                <a
                  href="https://wa.me/8801827460000"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  +880 1827 460000
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail
                  size={16}
                  className="text-accent"
                />
                <a
                  href="mailto:info.adexcell@gmail.com"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  info.adexcell@gmail.com
                </a>
              </div>
            </div>

            <div className="flex space-x-4">
              <Link
                href="#"
                className="text-accent hover:text-primary-foreground transition-colors">
                <Facebook size={20} />
              </Link>
              <Link
                href="#"
                className="text-accent hover:text-primary-foreground transition-colors">
                <XIcon />
              </Link>
              <Link
                href="#"
                className="text-accent hover:text-primary-foreground transition-colors">
                <Linkedin size={20} />
              </Link>
              <Link
                href="#"
                className="text-accent hover:text-primary-foreground transition-colors">
                <Instagram size={20} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item
                      .toLowerCase()
                      .replace(/\s*&\s*/g, "-")
                      .replace(/\s+/g, "-")}`}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2019 Adexcell. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
