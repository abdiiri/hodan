import { Layout } from "@/components/layout/Layout";
import { Heart, Award, Leaf } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">About <span className="text-gradient-rose">Hodan Cosmetics</span></h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded with a passion for beauty and elegance, Hodan Cosmetics brings you premium quality products that celebrate your natural beauty. We believe every person deserves to feel confident and radiant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Heart, title: "Our Mission", desc: "To empower individuals through high-quality cosmetics that enhance natural beauty while maintaining the highest ethical standards." },
              { icon: Award, title: "Our Quality", desc: "Every product is carefully crafted using premium ingredients, ensuring you receive nothing but the best for your skin." },
              { icon: Leaf, title: "Our Values", desc: "We're committed to cruelty-free practices and sustainable sourcing, making beauty that's good for you and the planet." },
            ].map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-card shadow-soft">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4"><item.icon className="h-8 w-8 text-primary" /></div>
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
