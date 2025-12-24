import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const { data: products, isLoading } = useProducts(selectedCategory);
  const { data: categories } = useCategories();

  return (
    <Layout>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore our curated collection of premium cosmetics</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <Button variant={!selectedCategory ? "default" : "secondary"} size="sm" onClick={() => setSelectedCategory(undefined)}>All</Button>
            {categories?.map((cat) => (
              <Button key={cat.id} variant={selectedCategory === cat.id ? "default" : "secondary"} size="sm" onClick={() => setSelectedCategory(cat.id)}>{cat.name}</Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="rounded-2xl bg-secondary animate-pulse aspect-[3/4]" />
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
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
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
                    <p className="text-lg font-bold text-primary">${Number(product.price).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              <p>No products found. Check back later!</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
