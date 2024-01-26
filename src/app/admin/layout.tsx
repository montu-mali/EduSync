"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adminIds = process.env.NEXT_PUBLIC_ADMIN_IDS?.split(",") || [];

  const { push } = useRouter();

  const { userId } = useAuth();

  // useEffect(() => {
  //   if (!userId || (adminIds && !adminIds.includes(userId))) {
  //     push("/");
  //   }
  // }, []);

  return <>{children}</>;
}
