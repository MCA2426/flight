import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Link } from "wouter";
import { formatIndianCurrency } from "@/lib/currency";

const serviceClasses = [
  {
    id: "economy",
    name: "Economy Class",
    price: 4999,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    features: [
      "Standard seating",
      "Complimentary meal",
      "20kg baggage",
      "In-flight entertainment"
    ],
    path: "/booking/economy"
  },
  {
    id: "business",
    name: "Business Class", 
    price: 24999,
    image: "https://images.unsplash.com/photo-1473625247510-8ceb1760943f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    features: [
      "Lie-flat seats",
      "Premium dining",
      "30kg baggage",
      "Priority boarding",
      "Lounge access"
    ],
    popular: true,
    path: "/booking/business"
  },
  {
    id: "first",
    name: "First Class",
    price: 45999,
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    features: [
      "Private suites",
      "Gourmet cuisine", 
      "40kg baggage",
      "Concierge service",
      "Exclusive lounges"
    ],
    path: "/booking/first"
  }
];

export default function ServiceClasses() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-service-title">
            Choose Your Experience
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-service-subtitle">
            Select from our range of service classes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceClasses.map((serviceClass) => (
            <Card 
              key={serviceClass.id} 
              className={`shadow-lg hover:shadow-xl transition-shadow overflow-hidden ${
                serviceClass.popular ? "ring-2 ring-primary" : ""
              }`}
            >
              <div className="relative">
                <img 
                  src={serviceClass.image} 
                  alt={`${serviceClass.name} cabin`}
                  className="w-full h-48 object-cover"
                  data-testid={`img-${serviceClass.id}-cabin`}
                />
                {serviceClass.popular && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground" data-testid="badge-popular">
                    POPULAR
                  </Badge>
                )}
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-foreground" data-testid={`text-${serviceClass.id}-name`}>
                    {serviceClass.name}
                  </h3>
                </div>
                <div className="text-2xl font-bold text-primary mb-4" data-testid={`text-${serviceClass.id}-price`}>
                  Starting at {formatIndianCurrency(serviceClass.price)}
                </div>
                <ul className="space-y-2 mb-6">
                  {serviceClass.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-muted-foreground" data-testid={`text-${serviceClass.id}-feature-${index}`}>
                      <Check className="text-green-500 mr-2 h-4 w-4" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={serviceClass.path}>
                  <Button className="w-full" data-testid={`button-book-${serviceClass.id}`}>
                    Book {serviceClass.name.split(' ')[0]}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
