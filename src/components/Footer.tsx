import { Link } from "@tanstack/react-router";
import { Eye, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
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
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Advanced Robotic Laser Cataract Surgery with FREE Premium Lens upgrades for eligible patients.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="mb-3.5 text-sm font-semibold uppercase tracking-wide text-foreground">Menu</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-cataract" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About Cataract
                </Link>
              </li>
              <li>
                <Link to="/lens-options" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Lens Options
                </Link>
              </li>
              <li>
                <Link to="/cataract-technologies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Technologies
                </Link>
              </li>
              <li>
                <Link to="/cashless-mediclaim" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Cashless Mediclaim
                </Link>
              </li>
            </ul>
          </div>

          {/* About Cataract */}
          <div>
            <h3 className="mb-3.5 text-sm font-semibold uppercase tracking-wide text-foreground">About Cataract</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/about-cataract" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Cataract Overview
                </Link>
              </li>
              <li>
                <Link to="/about-cataract/symptoms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Signs & Symptoms
                </Link>
              </li>
              <li>
                <Link to="/about-cataract/causes-risk-factors" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Causes & Risk Factors
                </Link>
              </li>
              <li>
                <Link to="/about-cataract/diagnosis" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Diagnosis & Tests
                </Link>
              </li>
              <li>
                <Link to="/about-cataract/treatment" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Treatment & Surgery
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3.5 text-sm font-semibold uppercase tracking-wide text-foreground">Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3.5 text-sm font-semibold uppercase tracking-wide text-foreground">Contact</h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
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

        <div className="mt-12 border-t border-border/60 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Cataract Upgrade. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
