import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { lakehouseCaseStudy } from "@/lib/portfolio-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CaseStudyDetail } from "@/components/case-study-detail"

export function generateStaticParams() {
  return [{ slug: lakehouseCaseStudy.slug }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (slug !== lakehouseCaseStudy.slug) {
    return { title: "Case Study Not Found | Tran Thi Thanh Thao" }
  }
  return {
    title: `${lakehouseCaseStudy.shortTitle} | Tran Thi Thanh Thao`,
    description: lakehouseCaseStudy.summary,
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (slug !== lakehouseCaseStudy.slug) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        <CaseStudyDetail />
      </main>
      <Footer />
    </>
  )
}
