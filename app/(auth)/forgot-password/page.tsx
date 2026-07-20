import type { Metadata } from "next";
import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Forgot Password",
};

export default function ForgotPasswordPage() {
  return (
    <Card className="text-center">
      <h1 className="mb-3 text-2xl font-bold text-heading">Forgot Password</h1>
      <p className="mb-4 text-paragraph">
        Password reset route is ready. Full flow arrives in the authentication phase.
      </p>
      <Link href={ROUTES.login} className="text-sm font-semibold text-primary hover:underline">
        Back to Login
      </Link>
    </Card>
  );
}
