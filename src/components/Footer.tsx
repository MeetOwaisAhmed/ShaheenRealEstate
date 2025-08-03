import { Button } from "@/components/ui/button";
import { Home, Phone, Mail, MapPin, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: string) => {
    // Replace with actual social media URLs
    const urls = {
      facebook: "https://facebook.com/shaheenrealestate",
      instagram: "https://instagram.com/shaheenrealestate", 
      youtube: "https://youtube.com/shaheenrealestate"
    };
    window.open(urls[platform as keyof typeof urls], '_blank');
  };

  const handleWhatsAppContact = () => {
    const message = "Hi! I found your contact details on your website. I'm interested in your real estate services.";
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Shaheen</h3>
                <p className="text-sm text-primary-foreground/80">Real Estate</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your trusted partner in finding the perfect property. With over 15 years of experience, 
              we've helped hundreds of families find their dream homes and investment opportunities.
            </p>
            <div className="flex space-x-3">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleSocialClick('facebook')}
                className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10"
              >
                <Facebook className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleSocialClick('instagram')}
                className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10"
              >
                <Instagram className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleSocialClick('youtube')}
                className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10"
              >
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <button 
                onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-primary-foreground/80 hover:text-accent transition-colors text-sm"
              >
                Home
              </button>
              <button 
                onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-primary-foreground/80 hover:text-accent transition-colors text-sm"
              >
                Featured Properties
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-primary-foreground/80 hover:text-accent transition-colors text-sm"
              >
                Contact Us
              </button>
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                About Us
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <div className="space-y-2">
              <p className="text-primary-foreground/80 text-sm">Residential Plots</p>
              <p className="text-primary-foreground/80 text-sm">Commercial Properties</p>
              <p className="text-primary-foreground/80 text-sm">Luxury Villa Plots</p>
              <p className="text-primary-foreground/80 text-sm">Investment Consultation</p>
              <p className="text-primary-foreground/80 text-sm">Property Management</p>
              <p className="text-primary-foreground/80 text-sm">Legal Assistance</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium">+92 98765 43210</p>
                  <p className="text-xs text-primary-foreground/70">Mon - Sat: 9 AM - 7 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm">shaheenrealestate@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm">Fazaia Housing Scheme Tarnol,</p>
                  <p className="text-sm">Main Road, Islamabad</p>
                  <p className="text-sm">PIN 123456</p>
                </div>
              </div>
            </div>
            
            <Button 
              variant="luxury" 
              size="sm"
              onClick={handleWhatsAppContact}
              className="w-full mt-4"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp Us
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/70 text-sm">
            © {currentYear} Shaheen Real Estate. All rights reserved. | Designed with ❤️ for your property dreams
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;