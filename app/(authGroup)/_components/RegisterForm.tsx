
"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";

import { registerAction } from "../_actions/authActions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const initialState = {
  success: false,
  message: "",
  statusCode: undefined,
};

const RegisterForm = () => {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState
  );

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  return (
    <Card className="w-full max-w-md border border-border bg-card font-sans text-card-foreground shadow-xl">
      <CardHeader className="space-y-1 text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserPlus className="h-6 w-6" />
        </div>

        <CardTitle className="text-2xl font-bold tracking-tight">
          Create an account
        </CardTitle>

        <CardDescription>
          Join RentNest and find your perfect property
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <form
          id="register-form"
          action={formAction}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
              minLength={2}
              maxLength={255}
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              minLength={6}
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Register as</Label>

            <Select
              name="role"
              defaultValue="TENANT"
              disabled={isPending}
            >
              <SelectTrigger id="role" className="w-full">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="TENANT">Tenant</SelectItem>
                <SelectItem value="LANDLORD">Landlord</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="profilePhoto"
              className="flex items-center justify-between"
            >
              <span>Profile Photo</span>
              <span className="text-xs font-normal text-muted-foreground">
                (Optional)
              </span>
            </Label>

            <Input
              id="profilePhoto"
              name="profilePhoto"
              type="url"
              placeholder="https://example.com/photo.jpg"
              disabled={isPending}
            />
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col space-y-4">
        <Button
          form="register-form"
          type="submit"
          disabled={isPending}
          className="w-full font-medium"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}

          <Link
            href="/login"
            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
          >
            Login
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default RegisterForm;