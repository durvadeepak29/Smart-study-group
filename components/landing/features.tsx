import { 
  Users, 
  Calendar, 
  Shield, 
  Zap, 
  MessageSquare, 
  Globe 
} from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Smart Group Matching",
    description: "Our algorithm analyzes your subjects, skill level, and availability to suggest the most compatible study groups.",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Set your availability and find groups that match your schedule. Never miss a study session again.",
  },
  {
    icon: MessageSquare,
    title: "Real-time Communication",
    description: "Built-in chat system keeps your group connected. Share resources, ask questions, and collaborate efficiently.",
  },
  {
    icon: Globe,
    title: "Online & In-person",
    description: "Whether you prefer meeting in person or studying remotely, find groups that match your preference.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your data is protected with enterprise-grade security. Control who can see your profile and join your groups.",
  },
  {
    icon: Zap,
    title: "Instant Setup",
    description: "Create or join a study group in seconds. No complicated setup required - just sign up and start learning.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need to{" "}
            <span className="text-primary">Study Smarter</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            StudySync provides all the tools you need to find the perfect study partners 
            and collaborate effectively.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="relative rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
