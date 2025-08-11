
import { useLocation } from "wouter";
import GeometricBackground from "@/components/GeometricBackground";
import Navigation from "@/components/Navigation";
import TerminalWindow from "@/components/TerminalWindow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionHeader from "@/components/SectionHeader";

const Checkout = () => {
  const [location, setLocation] = useLocation();
  const params = new URLSearchParams(location.search);
  const service = params.get('service') || 'Unknown Service';
  const price = params.get('price') || 'N/A';

  return (
    <div className="min-h-screen bg-gruvbox-dark text-gruvbox-cream overflow-x-hidden">
      <GeometricBackground />
      <Navigation />

      <section id="checkout" className="py-24 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="CHECKOUT"
            subtitle={`Acquiring service: ${service}`}
            command={`./secure_checkout.sh --service="${service}"`}
            variant="terminal"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <TerminalWindow title="Order Summary">
              <div className="space-y-4">
                <div>
                  <div className="text-gruvbox-green font-mono text-sm">// Service</div>
                  <div className="text-gruvbox-cream text-lg font-bold">{service}</div>
                </div>
                <div>
                  <div className="text-gruvbox-green font-mono text-sm">// Price</div>
                  <div className="text-gruvbox-orange text-2xl font-bold">{price}</div>
                </div>
                <div className="border-t border-gruvbox-gray my-4"></div>
                <div className="text-gruvbox-beige text-xs">
                  You are about to acquire a digital soul. Handle with care.
                  This is a one-time, non-refundable transaction.
                  All sales are final. No backsies.
                </div>
              </div>
            </TerminalWindow>

            <TerminalWindow title="Payment Details">
              <form className="space-y-4">
                <div>
                  <label className="text-gruvbox-green font-mono text-sm" htmlFor="email">
                    Email Address
                  </label>
                  <Input id="email" type="email" placeholder="user@domain.com" />
                </div>
                <div>
                  <label className="text-gruvbox-green font-mono text-sm" htmlFor="card-details">
                    Card Details
                  </label>
                  <Input id="card-details" type="text" placeholder="Card Number" />
                  <div className="flex gap-4 mt-2">
                    <Input type="text" placeholder="MM/YY" />
                    <Input type="text" placeholder="CVC" />
                  </div>
                </div>
                <div>
                  <label className="text-gruvbox-green font-mono text-sm" htmlFor="billing-address">
                    Billing Address
                  </label>
                  <Textarea id="billing-address" placeholder="123 Glitch Street, Cyberspace" />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gruvbox-orange hover:bg-gruvbox-orange-dark text-gruvbox-dark font-semibold"
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation("/");
                  }}
                >
                  Purchase
                </Button>
              </form>
            </TerminalWindow>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Checkout;
