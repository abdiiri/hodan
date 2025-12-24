import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { useProducts, useCategories } from "@/hooks/useProducts";
import heroImage from "@/assets/hero-cosmetics.jpg";

export default function Index() {
  const { data: products } = useProducts();
  const { data: categories } = useCategories();
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Hodan Cosmetics" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" /> New Collection Available
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              Discover Your <span className="text-gradient-rose">Inner Beauty</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Premium cosmetics crafted with love and elegance. Experience the luxury of Hodan Cosmetics and let your natural beauty shine.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/products">Shop Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "Premium Quality", desc: "Only the finest ingredients" },
              { icon: Heart, title: "Cruelty Free", desc: "Never tested on animals" },
              { icon: Star, title: "Award Winning", desc: "Recognized excellence" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-soft animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="p-3 rounded-xl bg-primary/10"><item.icon className="h-6 w-6 text-primary" /></div>
                <div><h3 className="font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground">{item.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground">Discover our most loved items</p>
          </div>
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div key={product.id} className="group rounded-2xl overflow-hidden bg-card shadow-soft hover-lift">
                  <div className="aspect-square overflow-hidden bg-secondary">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-primary font-medium mb-1">{product.category?.name || "Uncategorized"}</p>
                    <h3 className="font-semibold mb-2">{product.name}</h3>
                    <p className="text-lg font-bold text-primary">${Number(product.price).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No products yet. Add products from the admin dashboard.</p>
            </div>
          )}
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/products">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
