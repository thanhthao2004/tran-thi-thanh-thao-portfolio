import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { lakehouseCaseStudy } from "@/lib/portfolio-data"
import { HOME_CREDIT_SLUG, homeCreditMeta } from "@/lib/home-credit-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { HomeCreditCaseStudy } from "@/components/home-credit-case-study"

export function generateStaticParams() {
  return [{ slug: HOME_CREDIT_SLUG }, { slug: lakehouseCaseStudy.slug }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (slug === HOME_CREDIT_SLUG) {
    return {
      title: `${homeCreditMeta.title} | Tran Thi Thanh Thao`,
      description: homeCreditMeta.centralQuestion,
    }
  }
  if (slug === lakehouseCaseStudy.slug) {
    return {
      title: `${lakehouseCaseStudy.shortTitle} | Tran Thi Thanh Thao`,
      description: lakehouseCaseStudy.summary,
    }
  }
  return { title: "Case Study Not Found | Tran Thi Thanh Thao" }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (slug !== HOME_CREDIT_SLUG && slug !== lakehouseCaseStudy.slug) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        {slug === HOME_CREDIT_SLUG ? <HomeCreditCaseStudy /> : <CaseStudyDetail />}
      </main>
      <Footer />
    </>
  )
}
