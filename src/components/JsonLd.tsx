
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // '<' এস্কেপ করা হয়, যাতে ডেটার ভেতরের লেখা স্ক্রিপ্ট ট্যাগ ভাঙতে না পারে
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}