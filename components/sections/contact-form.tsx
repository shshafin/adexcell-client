"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import emailjs from "@emailjs/browser";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await emailjs.send(
        "service_hagmkwd", // EmailJS service ID
        "template_d8y0g7i", // EmailJS template ID
        formData,
        "CdjhPsKEBRo9qpYHO" // EmailJS public key
      );
      alert("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to send message.");
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="font-heading font-semibold text-2xl text-card-foreground">
          Start Your Project
        </CardTitle>
        <p className="text-muted-foreground">
          Tell us about your project and we'll get back to you within 24 hours.
        </p>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-6">
          {/* Full Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-card-foreground mb-2">
                Full Name *
              </label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-card-foreground mb-2">
                Email Address *
              </label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="bg-input border-border"
              />
            </div>
          </div>

          {/* Company */}
          <div>
            <label
              htmlFor="company"
              className="block text-sm font-medium text-card-foreground mb-2">
              Company Name
            </label>
            <Input
              id="company"
              type="text"
              value={formData.company}
              onChange={(e) => handleChange("company", e.target.value)}
              className="bg-input border-border"
            />
          </div>

          {/* Service & Budget */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="service"
                className="block text-sm font-medium text-card-foreground mb-2">
                Service Needed *
              </label>
              <Select
                value={formData.service}
                onValueChange={(value) => handleChange("service", value)}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web-development">
                    Web Development
                  </SelectItem>
                  <SelectItem value="software-development">
                    Software Development
                  </SelectItem>
                  <SelectItem value="app-development">
                    App Development
                  </SelectItem>
                  <SelectItem value="digital-marketing">
                    Digital Marketing
                  </SelectItem>
                  <SelectItem value="wordpress-development">
                    WordPress Development
                  </SelectItem>
                  <SelectItem value="consultation">Consultation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label
                htmlFor="budget"
                className="block text-sm font-medium text-card-foreground mb-2">
                Project Budget
              </label>
              <Select
                value={formData.budget}
                onValueChange={(value) => handleChange("budget", value)}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-5k">Under $5,000</SelectItem>
                  <SelectItem value="5k-15k">$5,000 - $15,000</SelectItem>
                  <SelectItem value="15k-50k">$15,000 - $50,000</SelectItem>
                  <SelectItem value="50k-plus">$50,000+</SelectItem>
                  <SelectItem value="not-sure">Not Sure</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-card-foreground mb-2">
              Project Details *
            </label>
            <Textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
              className="bg-input border-border"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
