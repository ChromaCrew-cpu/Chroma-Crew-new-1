export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  tags: string[]
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-dtf-printing",
    title: "What is DTF Printing?",
    excerpt: "Everything you need to know about Direct to Film printing — what it is, why it's the best choice for custom t-shirts, and how ChromaCrew does it.",
    date: "2025-03-10",
    readTime: "4 min",
    tags: ["DTF", "guide", "printing"],
    content: `DTF (Direct to Film) printing transfers your design onto fabric using a special film and adhesive powder, then heat-pressed for a durable, vibrant result. It works on any colour garment with no minimums.`,
  },
  {
    slug: "how-to-care-for-dtf-prints",
    title: "How to Care for Your DTF T-Shirt",
    excerpt: "Make your ChromaCrew tee last longer with these simple washing and care tips.",
    date: "2025-03-20",
    readTime: "3 min",
    tags: ["care", "washing", "tips"],
    content: `Turn inside out, wash cold, avoid bleach and fabric softener on the print. Tumble dry low or hang dry. Your print will stay vibrant for 50+ washes.`,
  },
  {
    slug: "how-to-prepare-your-artwork",
    title: "How to Prepare Your Artwork for Printing",
    excerpt: "Getting your file right means faster turnaround and sharper results. Here's exactly what we need.",
    date: "2025-04-01",
    readTime: "5 min",
    tags: ["files", "artwork", "guide"],
    content: `Use PNG at 300 DPI with transparent background. RGB colour mode. No white fill unless it's part of your design. Send us the file and we'll check it free before printing.`,
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}
