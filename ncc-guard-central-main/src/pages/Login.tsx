// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Shield } from "lucide-react";
import nccLogo from "@/assets/ncc-logo.png";
import mockData from "@/data/mockData";

const Login = () => {
  const [email, setEmail] = useState("co@ncc.com");
  const [password, setPassword] = useState("1234");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check against mock dataset
      const user = await mockData.checkPassword(email.trim(), password);
      if (!user) throw new Error("Invalid email or password");

      // Store session in localStorage
      const session = {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name || user.email,
        loggedAt: new Date().toISOString(),
      };
      localStorage.setItem("ncc_session", JSON.stringify(session));

      toast({
        title: "Login Successful",
        description: `Welcome, ${user.role.toUpperCase()}!`,
      });

      navigate(`/dashboard/${user.role}`);
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error?.message || "Invalid credentials",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <img src={nccLogo} alt="NCC Logo" className="h-20 w-20 object-contain" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-primary flex items-center justify-center gap-2">
              <Shield className="w-6 h-6" />
              NCC Portal Login
            </CardTitle>
            <CardDescription>6 Andhra Girls Battalion, Anantapur</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            <p>Authorized personnel only</p>
           
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
