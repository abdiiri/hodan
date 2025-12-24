import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { useProducts, useCategories, useCreateProduct, useUpdateProduct, useDeleteProduct, useCreateCategory, useDeleteCategory, useUploadProductImage, Product } from "@/hooks/useProducts";
import { Plus, Trash2, Edit, Package, Tag, Upload } from "lucide-react";

export default function Admin() {
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { data: products } = useProducts();
  const { data: categories } = useCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const createCategory = useCreateCategory();
  const deleteCategory = useDeleteCategory();
  const uploadImage = useUploadProductImage();

  const [activeTab, setActiveTab] = useState<"products" | "categories">("products");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({ name: "", price: "", description: "", category_id: "", image_url: "" });
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) navigate("/auth");
  }, [user, isAdmin, authLoading, navigate]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await uploadImage.mutateAsync(file);
      setProductForm((prev) => ({ ...prev, image_url: url }));
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { name: productForm.name, price: parseFloat(productForm.price), description: productForm.description || null, category_id: productForm.category_id || null, image_url: productForm.image_url || null };
    if (editingProduct) {
      await updateProduct.mutateAsync({ id: editingProduct.id, ...data });
    } else {
      await createProduct.mutateAsync(data);
    }
    setProductForm({ name: "", price: "", description: "", category_id: "", image_url: "" });
    setEditingProduct(null);
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategory.trim()) {
      await createCategory.mutateAsync(newCategory.trim());
      setNewCategory("");
    }
  };

  if (authLoading) return <Layout><div className="flex items-center justify-center min-h-[60vh]">Loading...</div></Layout>;

  return (
    <Layout hideFooter>
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold mb-8">Admin Dashboard</h1>

          <div className="flex gap-4 mb-8">
            <Button variant={activeTab === "products" ? "default" : "secondary"} onClick={() => setActiveTab("products")}><Package className="mr-2 h-4 w-4" /> Products</Button>
            <Button variant={activeTab === "categories" ? "default" : "secondary"} onClick={() => setActiveTab("categories")}><Tag className="mr-2 h-4 w-4" /> Categories</Button>
          </div>

          {activeTab === "products" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <form onSubmit={handleProductSubmit} className="lg:col-span-1 p-6 rounded-2xl bg-card shadow-soft space-y-4">
                <h2 className="font-semibold text-lg">{editingProduct ? "Edit Product" : "Add Product"}</h2>
                <Input placeholder="Product Name" value={productForm.name} onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))} required />
                <Input type="number" step="0.01" placeholder="Price" value={productForm.price} onChange={(e) => setProductForm((p) => ({ ...p, price: e.target.value }))} required />
                <Textarea placeholder="Description" value={productForm.description} onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))} />
                <Select value={productForm.category_id} onValueChange={(v) => setProductForm((p) => ({ ...p, category_id: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>{categories?.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
                <div>
                  <label className="flex items-center gap-2 p-3 border border-dashed rounded-lg cursor-pointer hover:bg-secondary/50">
                    <Upload className="h-5 w-5" /><span className="text-sm">{productForm.image_url ? "Change Image" : "Upload Image"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                  {productForm.image_url && <img src={productForm.image_url} alt="Preview" className="mt-2 h-20 w-20 object-cover rounded-lg" />}
                </div>
                <Button type="submit" className="w-full"><Plus className="mr-2 h-4 w-4" /> {editingProduct ? "Update" : "Add"} Product</Button>
                {editingProduct && <Button type="button" variant="ghost" className="w-full" onClick={() => { setEditingProduct(null); setProductForm({ name: "", price: "", description: "", category_id: "", image_url: "" }); }}>Cancel</Button>}
              </form>

              <div className="lg:col-span-2 space-y-4">
                {products?.map((product) => (
                  <div key={product.id} className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-soft">
                    {product.image_url ? <img src={product.image_url} alt={product.name} className="h-16 w-16 object-cover rounded-lg" /> : <div className="h-16 w-16 bg-secondary rounded-lg" />}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.category?.name} • ${Number(product.price).toFixed(2)}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" onClick={() => { setEditingProduct(product); setProductForm({ name: product.name, price: String(product.price), description: product.description || "", category_id: product.category_id || "", image_url: product.image_url || "" }); }}><Edit className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" onClick={() => deleteProduct.mutate(product.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </div>
                ))}
                {!products?.length && <p className="text-center py-8 text-muted-foreground">No products yet.</p>}
              </div>
            </div>
          )}

          {activeTab === "categories" && (
            <div className="max-w-md space-y-6">
              <form onSubmit={handleCategorySubmit} className="flex gap-2">
                <Input placeholder="New Category Name" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
                <Button type="submit"><Plus className="mr-2 h-4 w-4" /> Add</Button>
              </form>
              <div className="space-y-2">
                {categories?.map((cat) => (
                  <div key={cat.id} className="flex items-center justify-between p-4 rounded-xl bg-card shadow-soft">
                    <span className="font-medium">{cat.name}</span>
                    <Button size="icon" variant="ghost" onClick={() => deleteCategory.mutate(cat.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
