import { Link } from "@tanstack/react-router";
import { Eye, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Eye className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight text-foreground">Cataract Upgrade</p>
                <p className="text-[11px] leading-tight text-muted-foreground">
                  Treating Cataract with Premium Benefits
                </p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">
              Advanced Robotic Laser Cataract Surgery with FREE Premium Lens upgrades for eligible patients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/lens-options" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Lens Options
                </Link>
              </li>
              <li>
                <Link to="/cataract-technologies" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/cashless-mediclaim" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Cashless Mediclaim
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                NCR, India
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                +91 99999 99999
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                info@cataractupgrade.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Cataract Upgrade. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
