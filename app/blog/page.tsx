import Link from "next/link"
import { blogPosts } from "@/lib/blog-posts"
export default function BlogPage() {
  return (
    <div className="container section max-w-3xl mx-auto">
      <div className="mb-10"><span className="tag mb-3">Tips & guides</span><h1 className="font-display font-black text-white text-5xl mt-3">BLOG</h1></div>
      <div className="space-y-5">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card p-6 block group">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {post.tags.map((t) => <span key={t} className="tag text-[10px]">{t}</span>)}
              <span className="text-[var(--text-dim)] text-xs ml-auto">{post.readTime} · {new Date(post.date).toLocaleDateString("en-LK",{month:"long",day:"numeric",year:"numeric"})}</span>
            </div>
            <h2 className="font-display font-bold text-white text-xl group-hover:text-[var(--red)] transition-colors">{post.title}</h2>
            <p className="text-[var(--text-muted)] text-sm mt-2 leading-relaxed">{post.excerpt}</p>
            <span className="text-[var(--red)] text-sm mt-3 block">Read more →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
