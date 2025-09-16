import caseStudiesData from "@/data/portfolio-case-studies.json"
import CaseStudyPageClient from "./CaseStudyPageClient"

interface CaseStudy {
  id: string
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  return <CaseStudyPageClient params={params} />
}

export async function generateStaticParams() {
  return (caseStudiesData as CaseStudy[]).map((caseStudy) => ({
    slug: caseStudy.id,
  }))
}
