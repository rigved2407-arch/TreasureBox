import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <div className="w-full bg-background min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-6xl text-white uppercase tracking-wider mb-4">Contact Us</h1>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="font-serif text-2xl text-white uppercase tracking-widest mb-6 border-b border-border pb-2">The Vault</h2>
              <p className="font-mono text-muted-foreground mb-8">
                Visits to our showroom are strictly by appointment only. Please contact us to schedule a private viewing.
              </p>
              
              <div className="space-y-6 font-mono text-sm tracking-widest uppercase">
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-muted-foreground text-xs mb-1">Location</span>
                    Private Showroom, New York City
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-muted-foreground text-xs mb-1">Email</span>
                    inquiries@treasurebox.com
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-card border border-border flex items-center justify-center text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-muted-foreground text-xs mb-1">Phone / WhatsApp</span>
                    +1 (212) 555-0199
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border p-8">
              <h3 className="font-serif text-xl text-white uppercase tracking-widest mb-4">Hours of Operation</h3>
              <ul className="space-y-2 font-mono text-sm text-muted-foreground">
                <li className="flex justify-between"><span>Monday - Friday</span> <span>10AM - 7PM EST</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span>11AM - 5PM EST</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span className="text-primary">Closed</span></li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border p-8 lg:p-12">
            <h2 className="font-serif text-2xl text-white uppercase tracking-widest mb-8 border-b border-border pb-2">Send a Message</h2>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                <Input className="bg-background border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" />
              </div>
              
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                <Input type="email" className="bg-background border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Order Number (Optional)</label>
                <Input className="bg-background border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" />
              </div>
              
              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                <Textarea className="bg-background border-border rounded-none min-h-[150px] focus-visible:ring-primary font-mono text-white resize-none" />
              </div>
              
              <Button type="button" className="w-full h-14 mt-4 bg-primary text-black rounded-none font-mono text-lg tracking-widest uppercase hover:bg-white transition-all hover-gold-glow">
                Send Message
              </Button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}