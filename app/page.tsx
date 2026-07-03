import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

/**
 * Página raíz - Redirige al dashboard o login
 */
export default async function Home() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/");
  } else {
    redirect("/login");
  }
}
