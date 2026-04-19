const stats = [
  {
    value: "10,000+",
    label: "Active Students",
  },
  {
    value: "2,500+",
    label: "Study Groups",
  },
  {
    value: "50+",
    label: "Subjects Covered",
  },
  {
    value: "4.9/5",
    label: "Average Rating",
  },
]

export function Stats() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-primary-foreground lg:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-primary-foreground/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
