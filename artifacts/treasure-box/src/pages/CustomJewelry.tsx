import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { useCreateCustomRequest } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const customSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  budget: z.string().min(1, "Estimated budget is required"),
  metalType: z.string().min(1, "Metal preference required"),
  stoneType: z.string().min(1, "Stone preference required"),
  description: z.string().min(20, "Please provide more details about your vision"),
});

export function CustomJewelry() {
  const { toast } = useToast();
  const createRequest = useCreateCustomRequest();

  const form = useForm<z.infer<typeof customSchema>>({
    resolver: zodResolver(customSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      budget: "",
      metalType: "",
      stoneType: "",
      description: "",
    },
  });

  const onSubmit = (data: z.infer<typeof customSchema>) => {
    createRequest.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Request Submitted",
          description: "Our master jeweler will contact you within 24 hours.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Submission Failed",
          description: "Please try again later or contact us directly.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="w-full bg-background flex flex-col">
      {/* Hero */}
      <section className="relative w-full h-[60vh] bg-black overflow-hidden flex items-center justify-center border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
        <div className="absolute inset-0 opacity-40 mix-blend-luminosity gold-gradient" />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-wider">
              Bespoke Creations
            </h1>
            <p className="font-mono text-lg text-primary tracking-[0.2em] uppercase max-w-2xl mx-auto">
              If you can dream it, we can freeze it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process & Form */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-24">
        
        {/* The Process */}
        <div>
          <h2 className="font-serif text-3xl text-white uppercase tracking-widest mb-12 border-b border-border pb-4">The Custom Process</h2>
          
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:ml-[2.25rem] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-border before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-serif text-primary text-xl">
                1
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-border p-6 ml-4 md:ml-0 md:mr-10">
                <h3 className="font-serif text-xl text-white mb-2 uppercase tracking-widest">Consultation</h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">Share your vision, references, and budget. Our master jewelers will advise on structural integrity and stone selection.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-serif text-white text-xl">
                2
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-border p-6 ml-4 md:ml-0 md:ml-10">
                <h3 className="font-serif text-xl text-white mb-2 uppercase tracking-widest">3D CAD Design</h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">We render a high-fidelity 3D model of your piece for your approval. Every detail is perfected before casting begins.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-serif text-white text-xl">
                3
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-border p-6 ml-4 md:ml-0 md:mr-10">
                <h3 className="font-serif text-xl text-white mb-2 uppercase tracking-widest">Crafting</h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">Gold is poured, diamonds are hand-set by expert setters under microscopes. The final piece is polished to perfection.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Form */}
        <div className="bg-card border border-border p-8 lg:p-12">
          <h2 className="font-serif text-3xl text-white uppercase tracking-widest mb-2">Start Your Project</h2>
          <p className="font-mono text-sm text-muted-foreground mb-8">Submit the details below to begin the consultation process.</p>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
                      <FormControl>
                        <Input className="bg-background border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Phone</FormLabel>
                      <FormControl>
                        <Input className="bg-background border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                    <FormControl>
                      <Input type="email" className="bg-background border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Budget</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background border-border rounded-none h-12 font-mono text-white">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-border rounded-none font-mono">
                          <SelectItem value="$5k-$10k">$5k - $10k</SelectItem>
                          <SelectItem value="$10k-$25k">$10k - $25k</SelectItem>
                          <SelectItem value="$25k-$50k">$25k - $50k</SelectItem>
                          <SelectItem value="$50k+">$50k+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="metalType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Metal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background border-border rounded-none h-12 font-mono text-white">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-border rounded-none font-mono">
                          <SelectItem value="14k Yellow Gold">14k Yellow Gold</SelectItem>
                          <SelectItem value="18k Yellow Gold">18k Yellow Gold</SelectItem>
                          <SelectItem value="14k White Gold">14k White Gold</SelectItem>
                          <SelectItem value="18k White Gold">18k White Gold</SelectItem>
                          <SelectItem value="14k Rose Gold">14k Rose Gold</SelectItem>
                          <SelectItem value="Platinum">Platinum</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stoneType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Stones</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background border-border rounded-none h-12 font-mono text-white">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-border rounded-none font-mono">
                          <SelectItem value="VVS Diamonds">VVS Diamonds</SelectItem>
                          <SelectItem value="VS Diamonds">VS Diamonds</SelectItem>
                          <SelectItem value="Moissanite">Moissanite</SelectItem>
                          <SelectItem value="Solid Gold (No Stones)">Solid Gold Only</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Vision Details</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe the piece you want to build. Dimensions, style references, specific imagery..." 
                        className="bg-background border-border rounded-none min-h-[150px] focus-visible:ring-primary font-mono text-white resize-none" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                disabled={createRequest.isPending}
                className="w-full h-14 mt-4 bg-primary text-black rounded-none font-mono text-lg tracking-widest uppercase hover:bg-white transition-all hover-gold-glow"
              >
                {createRequest.isPending ? "Submitting..." : "Submit Inquiry"}
              </Button>
            </form>
          </Form>
        </div>
      </section>
    </div>
  );
}