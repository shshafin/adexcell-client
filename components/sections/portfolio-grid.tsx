"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Eye } from "lucide-react"

interface ProjectProps {
  id: string
  title: string
  category: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string
  caseStudyUrl?: string
}

function ProjectCard({ title, category, description, image, technologies, liveUrl, caseStudyUrl }: ProjectProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border overflow-hidden">
      <div className="aspect-video bg-muted relative overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          {liveUrl && (
            <Button size="sm" className="bg-white text-black hover:bg-white/90" asChild>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Site
              </a>
            </Button>
          )}
          {caseStudyUrl && (
            <Button
              size="sm"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-black"
              asChild
            >
              <a href={caseStudyUrl}>
                <Eye className="h-4 w-4 mr-2" />
                Case Study
              </a>
            </Button>
          )}
        </div>
      </div>
      <CardContent className="p-6">
        <div className="text-sm text-accent font-medium mb-2">{category}</div>
        <h3 className="font-heading font-semibold text-xl text-card-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span key={index} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md font-medium">
              {tech}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface PortfolioGridProps {
  projects: ProjectProps[]
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [activeFilter, setActiveFilter] = useState("All")

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))]
  const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              onClick={() => setActiveFilter(category)}
              className={activeFilter === category ? "bg-primary text-primary-foreground" : "bg-transparent"}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
