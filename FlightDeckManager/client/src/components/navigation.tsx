import { Link, useLocation } from "wouter";
import { Phone, Plane, User } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Book Flights", icon: null },
    { href: "/manage", label: "Manage Booking", icon: null },
    { href: "/status", label: "Flight Status", icon: null },
    { href: "/admin", label: "Admin Panel", icon: null },
  ];

  return (
    <nav className="bg-card shadow-lg border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Plane className="text-primary text-2xl mr-3 h-8 w-8" />
              <Link href="/">
                <h1 className="text-xl font-bold text-foreground cursor-pointer" data-testid="logo-title">
                  SkyLine Airways
                </h1>
              </Link>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a
                    className={`px-1 pt-1 pb-4 text-sm font-medium transition-colors ${
                      location === item.href
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-muted-foreground hover:text-foreground" data-testid="button-user-profile">
              <User className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span data-testid="text-phone-number">+91 1800-123-4567</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
