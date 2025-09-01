import { Button } from "@/components/ui/button";
import { Plane, TicketCheck } from "lucide-react";

interface HeroSectionProps {
  onBookFlight: () => void;
}

export default function HeroSection({ onBookFlight }: HeroSectionProps) {
  return (
    <section 
      className="relative hero-gradient min-h-[600px] flex items-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "overlay"
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
          Fly with Confidence
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Experience premium air travel across India with our world-class service and competitive pricing
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
            onClick={onBookFlight}
            data-testid="button-book-flight"
          >
            <Plane className="mr-2 h-5 w-5" />
            Book Your Flight
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30 px-8 py-3 text-lg"
            data-testid="button-flight-status"
          >
            <TicketCheck className="mr-2 h-5 w-5" />
            View Flight Status
          </Button>
        </div>
      </div>
    </section>
  );
}
