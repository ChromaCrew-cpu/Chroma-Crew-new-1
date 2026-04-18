import Link from "next/link"
import { getPostBySlug, blogPosts } from "@/lib/blog-posts"
import { notFound } from "next/navigation"
export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}
export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()
  return (
    <div className="container section max-w-2xl mx-auto">
      <Link href="/blog" className="text-[var(--text-muted)] hover:text-white text-sm transition-colors mb-6 block">← Back to Blog</Link>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {post.tags.map((t) => <span key={t} className="tag text-[10px]">{t}</span>)}
        <span className="text-[var(--text-dim)] text-xs">{post.readTime} · {new Date(post.date).toLocaleDateString("en-LK",{month:"long",day:"numeric",year:"numeric"})}</span>
      </div>
      <h1 className="font-display font-black text-white text-4xl md:text-5xl mb-6">{post.title}</h1>
      <p className="text-[var(--text-muted)] text-lg leading-relaxed mb-8 border-l-2 border-[var(--red)] pl-4">{post.excerpt}</p>
      <div className="prose prose-invert prose-sm max-w-none text-[var(--text-muted)] leading-relaxed whitespace-pre-line">{post.content}</div>
      <div className="mt-10 p-5 rounded-lg border border-[var(--border-red)] bg-[var(--red-glow)] flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-display font-bold text-white">Ready to order?</p><p className="text-[var(--text-muted)] text-sm">Made to order · COD available · Islandwide delivery</p></div>
        <Link href="/shop" className="btn-primary shrink-0">Shop Now</Link>
      </div>
    </div>
  )
}
