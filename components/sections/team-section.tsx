"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Twitter } from "lucide-react";

interface TeamMemberProps {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
  twitter?: string;
}

function TeamMemberCard({
  name,
  role,
  bio,
  image,
  linkedin,
  twitter,
}: TeamMemberProps) {
  return (
    <Card className="bg-card border-border group hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6 text-center">
        <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="font-heading font-semibold text-lg text-card-foreground mb-1">
          {name}
        </h3>
        <p className="text-accent font-medium mb-3">{role}</p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {bio}
        </p>
        <div className="flex justify-center space-x-3">
          {linkedin && (
            <a
              href={linkedin}
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer">
              <Linkedin size={18} />
            </a>
          )}
          {twitter && (
            <a
              href={twitter}
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer">
              <Twitter size={18} />
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function TeamSection() {
  const teamMembers = [
    {
      name: "Faysal Gazi",
      role: "CEO & Founder",
      bio: "Visionary leader with 10+ years in digital innovation and business strategy.",
      image: "/1.png",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Sadnan Hossen Shafin",
      role: "CEO & Co-Founder",
      bio: "Full-stack expert specializing in modern web technologies and scalable architectures.",
      image: "/2.png",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Farhan Uddin",
      role: "Creative Director",
      bio: "Award-winning designer with a passion for creating beautiful and functional user experiences.",
      image: "/3.png",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Shakhawat Kamal",
      role: "Marketing Strategist",
      bio: "Data-driven marketer focused on growth strategies and digital transformation.",
      image: "/4.png",
      linkedin: "#",
      twitter: "#",
    },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our talented team of professionals is dedicated to delivering
            exceptional results for every project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={index}
              {...member}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
