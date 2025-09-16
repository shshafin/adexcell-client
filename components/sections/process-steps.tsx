"use client"

import { Card, CardContent } from "@/components/ui/card"

interface ProcessStepProps {
  step: number
  title: string
  description: string
}

function ProcessStep({ step, title, description }: ProcessStepProps) {
  return (
    <Card className="bg-card border-border relative">
      <CardContent className="p-6">
        <div className="flex items-start">
          <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-heading font-bold text-lg mr-4">
            {step}
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface ProcessStepsProps {
  title: string
  subtitle: string
  steps: Array<{
    title: string
    description: string
  }>
}

export function ProcessSteps({ title, subtitle, steps }: ProcessStepsProps) {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <ProcessStep key={index} step={index + 1} title={step.title} description={step.description} />
          ))}
        </div>
      </div>
    </section>
  )
}
