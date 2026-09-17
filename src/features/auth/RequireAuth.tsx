// 📄 src/features/auth/RequireAuth.tsx   → NEW FILE
"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/features/auth/AuthProvider";
import type { Role } from "@/features/auth/types";

// Wrap any protected area in <RequireAuth> (optionally with allowed roles).
// While the session is resolving it shows a light placeholder; anonymous users
// are sent to /login, and users without an allowed role are sent home.
export default function RequireAuth({
  children,
  roles,
}: {
  children: React.ReactNode;
  roles?: Role[];
}) {
  const { status, user } = useAuth();
  const router = useRouter();

  const roleAllowed = !roles || (user != null && roles.includes(user.role));

  useEffect(() => {
    if (status === "anonymous") {
      router.replace("/login");
    } else if (status === "authenticated" && !roleAllowed) {
      router.replace("/");
    }
  }, [status, roleAllowed, router]);

  if (status !== "authenticated" || !roleAllowed) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <span className="material-symbols-outlined animate-spin text-[28px] text-primary">
          progress_activity
        </span>
      </div>
    );
  }

  return <>{children}</>;
}