import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import nccLogo from "@/assets/ncc-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={nccLogo} alt="NCC Logo" className="h-12 w-12 object-contain" />
            <div className="flex flex-col">
              <span className="text-lg font-bold text-primary">6 Andhra Girls Battalion</span>
              <span className="text-xs text-muted-foreground">Anantapur, Andhra Pradesh</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/camps" className="text-foreground hover:text-primary transition-colors font-medium">
              Camps
            </Link>
            <Link to="/activities" className="text-foreground hover:text-primary transition-colors font-medium">
              Activities
            </Link>
            <Button 
              onClick={() => navigate("/login")}
              className="bg-secondary hover:bg-secondary/90"
            >
              Login
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link 
              to="/" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/camps" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Camps
            </Link>
            <Link 
              to="/activities" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Activities
            </Link>
            <Button 
              onClick={() => {
                navigate("/login");
                setIsMenuOpen(false);
              }}
              className="bg-secondary hover:bg-secondary/90 w-full"
            >
              Login
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;