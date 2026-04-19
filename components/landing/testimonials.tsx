import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Computer Science Student",
    content: "StudySync helped me find an amazing group for my algorithms class. We went from struggling individually to acing our exams together!",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Pre-Med Student",
    content: "The smart matching feature connected me with students at my exact level. No more feeling lost or holding others back.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Mathematics Major",
    content: "I created a calculus study group and within a week we had 8 dedicated members. The platform made organizing sessions so easy.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by{" "}
            <span className="text-primary">Students Everywhere</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what our community has to say about their experience with StudySync.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-medium text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
