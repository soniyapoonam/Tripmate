import type { Metadata } from "next";
import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <Card className="text-center">
      <h1 className="mb-3 text-2xl font-bold text-heading">Login</h1>
      <p className="mb-4 text-paragraph">
        Auth route is ready. The login form will be built in the authentication phase.
      </p>
      <Link href={ROUTES.register} className="text-sm font-semibold text-primary hover:underline">
        Need an account? Register
      </Link>
    </Card>
  );
}
