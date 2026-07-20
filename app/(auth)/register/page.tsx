import type { Metadata } from "next";
import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <Card className="text-center">
      <h1 className="mb-3 text-2xl font-bold text-heading">Create Account</h1>
      <p className="mb-4 text-paragraph">
        Registration route is ready. Form UI arrives in the authentication phase.
      </p>
      <Link href={ROUTES.login} className="text-sm font-semibold text-primary hover:underline">
        Already registered? Login
      </Link>
    </Card>
  );
}
