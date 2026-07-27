"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Calendar, Lightbulb, Quote, ChevronLeft, ChevronRight, BookOpen, Sparkles } from "lucide-react"
import { activities } from "@/lib/portfolio-data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Image carousel for activities with multiple images
function ImageCarousel({ images }: { images: { src: string; caption: string }[] }) {
  const [current, setCurrent] = useState(0)

  if (images.length === 0) return null

  if (images.length === 1) {
    return (
      <div className="rounded-xl overflow-hidden border border-border/50 bg-black/5">
        <div className="relative aspect-video w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[0].src}
            alt={images[0].caption}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <p className="text-xs text-muted-foreground text-center py-2 px-3 border-t border-border/30 italic">
          {images[0].caption}
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl overflow-hidden border border-border/50 bg-black/5">
      {/* Images */}
      <div className="relative aspect-video w-full overflow-hidden">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={cn(
              "absolute inset-0 transition-opacity duration-500",
              idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.caption}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ))}

        {/* Navigation arrows */}
        <button
          onClick={() => setCurrent((c) => (c - 1 + images.length) % images.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-background/80 backdrop-blur-sm border border-border rounded-full hover:bg-background transition-colors z-10"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-4 w-4 text-foreground" />
        </button>
        <button
          onClick={() => setCurrent((c) => (c + 1) % images.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-background/80 backdrop-blur-sm border border-border rounded-full hover:bg-background transition-colors z-10"
          aria-label="Next image"
        >
          <ChevronRight className="h-4 w-4 text-foreground" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                idx === current ? "bg-white scale-125" : "bg-white/50"
              )}
              aria-label={`Go to image ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Caption */}
      <p className="text-xs text-muted-foreground text-center py-2 px-3 border-t border-border/30 italic">
        {images[current].caption}
      </p>
    </div>
  )
}

export function ActivitiesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="activities"
      ref={sectionRef}
      className="section-shell bg-secondary/30"
    >
      <div className="section-container">
        {/* Section Header */}
        <div
          className={cn(
            "section-header transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <p className="text-primary font-medium mb-2">Community & Events</p>
          <h2 className="section-title">Activities</h2>
          <p className="section-description">
            Contributing to the community through mentorship, exhibitions and knowledge sharing.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {activities.map((activity, index) => {
            const hasImages = activity.images && activity.images.length > 0
            const hasReflection = "reflection" in activity && activity.reflection
            const hasKeyLessons = "keyLessons" in activity && Array.isArray(activity.keyLessons)

            return (
              <div
                key={activity.organization + activity.role}
                className={cn(
                  "bg-card border border-border rounded-2xl overflow-hidden transition-all duration-700 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: isVisible ? `${(index + 1) * 150}ms` : "0ms" }}
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0">
                      <Lightbulb className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-foreground leading-snug">
                        {activity.role}
                      </h3>
                      <p className="text-primary/80 text-sm font-medium mt-0.5">
                        {activity.organization}
                      </p>
                      <span className="text-xs text-muted-foreground flex items-center gap-1 mt-1.5">
                        <Calendar className="h-3 w-3" />
                        {activity.duration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body — two column on lg if images present */}
                <div className={cn(
                  "px-6 pb-6",
                  hasImages ? "lg:grid lg:grid-cols-2 lg:gap-6" : ""
                )}>
                  {/* Left: Text content */}
                  <div className="flex flex-col gap-4">
                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {activity.description}
                    </p>

                    {/* Personal Reflection quote block */}
                    {hasReflection && (
                      <div className="relative pl-4 border-l-2 border-primary/40 bg-primary/5 rounded-r-xl py-3 pr-3">
                        <Quote className="h-4 w-4 text-primary/50 mb-1" />
                        <p className="text-sm text-foreground/80 italic leading-relaxed">
                          {(activity as any).reflection}
                        </p>
                      </div>
                    )}

                    {/* Key Lessons */}
                    {hasKeyLessons && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <BookOpen className="h-4 w-4 text-primary" />
                          <span className="text-sm font-semibold text-foreground">What I Learned</span>
                        </div>
                        <ul className="space-y-1.5">
                          {((activity as any).keyLessons as string[]).map((lesson, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Sparkles className="h-3.5 w-3.5 text-primary/60 mt-0.5 flex-shrink-0" />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Highlight Badges */}
                    {activity.highlights && activity.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {activity.highlights.map((h, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs hover:bg-primary/10 hover:text-primary hover:border-primary/40 transition-colors">
                            {h}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Image gallery */}
                  {hasImages && (
                    <div className="mt-5 lg:mt-0">
                      <ImageCarousel images={(activity as any).images} />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
