"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { registerAction } from "../_actions/authActions";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const RegisterForm = () => {
  const router = useRouter();
  const [state, action, pending] = useActionState(registerAction, null);

  useEffect(() => {
  if (!state) return;

  if (state.success) {
    toast.success("Registration successful, Please Login");
    router.push("/login");
  } else {
    toast.error(state.message || "Registration failed");
  }
}, [state, router]);

  return (
    <form action={action} className="space-y-4">
      <Card className="p-5">
        <Input name="name" type="text" placeholder="Enter Your Name" required />
        <Input name="email" type="email" placeholder="Enter Your Email" required />
        <Input
          name="password"
          type="password"
          placeholder="Enter Your Password"
          required
          minLength={6}
        />
        <Input
          name="profilePhoto"
          type="text"
          placeholder="Profile Photo URL"
        />
        <Button type="submit" disabled={pending}>
          {pending ? "Creating account..." : "Register"}
        </Button>
      </Card>
    </form>
  );
};

export default RegisterForm;