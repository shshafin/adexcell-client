import { notFound } from "next/navigation"
import { PageWrapper } from "@/components/layout/page-wrapper"
import { ArrowLeft, Calendar, Clock, User, Tag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { RevealAnimation } from "@/components/animations/reveal-animation"
import { CallToActionButtons } from "@/components/ui/call-to-action-buttons"
import blogsData from "@/data/blogs.json"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  publishDate: string
  readTime: string
  image: string
  slug: string
  featured: boolean
  tags: string[]
}

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = (blogsData as BlogPost[]).find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  // Get related posts (same category, excluding current post)
  const relatedPosts = (blogsData as BlogPost[])
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3)

  return (
    <PageWrapper>
      {/* Article Header */}
      <section className="pt-32 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>
          </RevealAnimation>

          <RevealAnimation delay={0.1}>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                {post.category}
              </span>
              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight mb-6">
                {post.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{post.publishDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{post.readTime}</span>
              </div>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <div className="relative aspect-video rounded-lg overflow-hidden mb-12">
              <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealAnimation delay={0.4}>
            <div className="prose prose-lg max-w-none">
              {post.content.split("\n\n").map((paragraph, index) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h2 key={index} className="font-heading font-bold text-2xl text-foreground mt-12 mb-6">
                      {paragraph.replace("## ", "")}
                    </h2>
                  )
                }
                if (paragraph.startsWith("# ")) {
                  return (
                    <h1 key={index} className="font-heading font-bold text-3xl text-foreground mt-12 mb-6">
                      {paragraph.replace("# ", "")}
                    </h1>
                  )
                }
                return (
                  <p key={index} className="text-foreground leading-relaxed mb-6">
                    {paragraph}
                  </p>
                )
              })}
            </div>
          </RevealAnimation>

          {/* Tags */}
          <RevealAnimation delay={0.5}>
            <div className="flex items-center gap-2 mt-12 pt-8 border-t border-border">
              <Tag size={16} className="text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealAnimation className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Related Articles</h2>
              <p className="text-lg text-muted-foreground">Continue reading with these related articles</p>
            </RevealAnimation>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <RevealAnimation key={relatedPost.id} delay={index * 0.1}>
                  <Link
                    href={`/blog/${relatedPost.slug}`}
                    className="group block bg-background rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={relatedPost.image || "/placeholder.svg"}
                        alt={relatedPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium mb-3">
                        {relatedPost.category}
                      </span>
                      <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{relatedPost.excerpt}</p>
                    </div>
                  </Link>
                </RevealAnimation>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealAnimation>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how Adexcell can help bring your vision to life with our premium digital solutions.
            </p>
            <CallToActionButtons />
          </RevealAnimation>
        </div>
      </section>
    </PageWrapper>
  )
}

export async function generateStaticParams() {
  return (blogsData as BlogPost[]).map((post) => ({
    slug: post.slug,
  }))
}
