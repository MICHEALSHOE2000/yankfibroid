import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const OrderFormSection = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", altPhone: "", country: "", address: "", city: "", zip: "", package: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Dr. Micheal, I want to order Utero Clear.\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCountry: ${formData.country}\nAddress: ${formData.address}, ${formData.city}, ${formData.zip}\nPackage: ${formData.package}`;
    window.open(`https://api.whatsapp.com/send?phone=16065078887&text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="order-form" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-xl">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">Order Utero Clear</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            🛡️ 60-Day Money Back Guarantee — If you're not satisfied, we'll refund you. No questions asked.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-lg"
        >
          <div>
            <Label htmlFor="name" className="font-body">Full Name</Label>
            <Input id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Your full name" />
          </div>
          <div>
            <Label htmlFor="email" className="font-body">Email Address</Label>
            <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="your@email.com" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone" className="font-body">Mobile Number</Label>
              <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+1..." />
            </div>
            <div>
              <Label htmlFor="altPhone" className="font-body">Alt Phone (optional)</Label>
              <Input id="altPhone" name="altPhone" value={formData.altPhone} onChange={handleChange} />
            </div>
          </div>
          <div>
            <Label htmlFor="country" className="font-body">Country</Label>
            <select
              id="country"
              name="country"
              required
              value={formData.country}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Select country</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Canada">Canada</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <Label htmlFor="address" className="font-body">Shipping Address</Label>
            <Input id="address" name="address" required value={formData.address} onChange={handleChange} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city" className="font-body">City</Label>
              <Input id="city" name="city" required value={formData.city} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="zip" className="font-body">ZIP / Postcode</Label>
              <Input id="zip" name="zip" required value={formData.zip} onChange={handleChange} />
            </div>
          </div>
          <div>
            <Label htmlFor="package" className="font-body">Select Package</Label>
            <select
              id="package"
              name="package"
              required
              value={formData.package}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Choose package</option>
              <option value="1 Bottle – $60">1 Bottle – $60</option>
              <option value="2 Bottles – $110">2 Bottles – $110</option>
              <option value="3 Bottles – $150 (Best Value)">3 Bottles – $150 (Best Value)</option>
            </select>
          </div>
          <Button type="submit" className="w-full animate-pulse-glow rounded-xl py-6 text-base font-bold">
            🔒 Proceed to Secure Payment
          </Button>
          <p className="text-center text-xs text-muted-foreground">Payments are processed securely.</p>
        </motion.form>
      </div>
    </section>
  );
};

export default OrderFormSection;
