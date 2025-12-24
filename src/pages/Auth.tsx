import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { error } = isLogin ? await signIn(email, password) : await signUp(email, password, name);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: isLogin ? "Welcome back!" : "Account created!", description: isLogin ? "You're now signed in." : "You can now sign in." });
      if (!isLogin) setIsLogin(true);
    }
    setIsLoading(false);
  };

  return (
    <Layout hideFooter>
      <section className="min-h-[80vh] flex items-center justify-center py-12">
        <div className="w-full max-w-md p-8 rounded-2xl bg-card shadow-elegant mx-4">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
            <p className="text-muted-foreground">{isLogin ? "Sign in to your account" : "Join Hodan Cosmetics"}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && <Input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />}
            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            <Button type="submit" variant="hero" className="w-full" disabled={isLoading}>
              {isLoading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <p className="text-center mt-6 text-sm text-muted-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-medium hover:underline">
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </section>
    </Layout>
  );
}
