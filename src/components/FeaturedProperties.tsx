import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Home, Building, Car, MessageCircle } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const properties = [
  {
    id: 1,
    title: "Premium Residential Plot",
    location: "Green Valley, Sector 12",
    price: "RS 45,000,000",
    area: "250 sq. yards",
    type: "Residential",
    image: property1,
    features: ["Corner Plot", "Park Facing", "Wide Road", "Gated Community"],
    status: "Available"
  },
  {
    id: 2,
    title: "Commercial Complex Plot",
    location: "Business District, Main Road",
    price: "RS 1,20,000,000",
    area: "500 sq. yards",
    type: "Commercial",
    image: property2,
    features: ["Main Road", "High Traffic", "Metro Nearby", "Commercial Zone"],
    status: "Limited"
  },
  {
    id: 3,
    title: "Luxury Villa Plot",
    location: "Royal Gardens, Premium Zone",
    price: "Rs 8,50,000,000",
    area: "400 sq. yards",
    type: "Residential",
    image: property3,
    features: ["Premium Location", "Club House", "Swimming Pool", "24/7 Security"],
    status: "New Launch"
  }
];

const FeaturedProperties = () => {
  const handleWhatsAppInquiry = (propertyTitle: string) => {
    const message = `Hi! I'm interested in ${propertyTitle}. Please share more details.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="properties" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Featured Properties
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our handpicked selection of premium plots in the most sought-after locations
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <Card key={property.id} className="group hover:shadow-luxury transition-all duration-300 border-0 shadow-card overflow-hidden">
              {/* Property Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge 
                    variant={property.status === 'Available' ? 'default' : property.status === 'Limited' ? 'destructive' : 'secondary'}
                    className="font-semibold"
                  >
                    {property.status}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="bg-white/90 text-foreground font-semibold">
                    {property.type === 'Residential' ? <Home className="w-4 h-4 mr-1" /> : <Building className="w-4 h-4 mr-1" />}
                    {property.type}
                  </Badge>
                </div>
              </div>

              <CardHeader className="pb-2">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {property.title}
                </h3>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Price and Area */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-2xl font-bold text-primary">{property.price}</p>
                    <p className="text-sm text-muted-foreground">Starting Price</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-foreground">{property.area}</p>
                    <p className="text-sm text-muted-foreground">Plot Size</p>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">Key Features:</p>
                  <div className="flex flex-wrap gap-2">
                    {property.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-2 space-y-2">
                <div className="flex gap-2 w-full">
                  <Button 
                    variant="premium" 
                    className="flex-1"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Car className="w-4 h-4" />
                    Book Site Visit
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleWhatsAppInquiry(property.title)}
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* View All Properties */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="hover:bg-primary hover:text-primary-foreground">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;