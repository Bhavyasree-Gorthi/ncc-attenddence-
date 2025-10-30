import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">6 Andhra Girls Battalion</h3>
            <p className="text-sm opacity-90 mb-4">
              Excellence in Discipline and Leadership
            </p>
            <p className="text-xs opacity-75 italic">
              "एकता और अनुशासन" (Unity and Discipline)
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>137-4, Service Rd, Srinagar Colony, Anantapur, Andhra Pradesh 515004</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91-XXXX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>ncc.anantapur@gov.in</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/IndianNCC"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent/20 hover:bg-accent hover:text-accent-foreground p-3 rounded-full transition-all"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/indian_ncc"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent/20 hover:bg-accent hover:text-accent-foreground p-3 rounded-full transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com/nccindialq"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent/20 hover:bg-accent hover:text-accent-foreground p-3 rounded-full transition-all"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm opacity-75">
          <p>© 2025 6 Andhra Girls Battalion NCC, Anantapur. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;