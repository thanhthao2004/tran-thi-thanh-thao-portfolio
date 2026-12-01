import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { caseStudies } from "@/lib/portfolio-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CaseStudyDetail } from "@/components/case-study-detail"

export function generateStaticParams() {
  return caseStudies.map((cs) => ({
    slug: cs.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((c) => c.slug === slug)
  if (!study) {
    return { title: "Case Study Not Found | Tran Thi Thanh Thao" }
  }
  return {
    title: `${study.title} (${study.code}) | Tran Thi Thanh Thao`,
    description: study.headlineSummary,
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = caseStudies.find((c) => c.slug === slug)
  if (!study) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <CaseStudyDetail study={study} />
      </main>
      <Footer />
    </>
  )
}
