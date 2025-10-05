import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">MY HEALTH Blog</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Stay informed with the latest news, insights, and tips on healthcare technology and wellness.
        </p>
      </div>

      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <div className="mb-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-8 w-8 text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No Blog Posts Yet</h2>
            <p className="text-gray-600">
              We're working on creating valuable content for you. Check back soon for the latest healthcare insights and
              updates.
            </p>
          </div>
          <Button asChild>
            <Link href="/contact">Get Notified When We Publish</Link>
          </Button>
        </div>
      </div>

      <div className="mt-16 bg-blue-50 p-8 rounded-lg">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h2>
          <p className="text-muted-foreground">
            Get the latest health tech news and updates delivered straight to your inbox.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Button className="bg-blue-600 hover:bg-blue-700">Subscribe</Button>
        </div>
      </div>
    </div>
  )
}
