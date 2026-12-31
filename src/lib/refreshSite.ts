import { revalidatePath } from "next/cache";

// Runs after anything is saved in the admin, so the public pages show the change straight away.
export function refreshSite({ req }: { req: { context: Record<string, unknown> } }) {
  if (req.context.skipRefresh) return;
  revalidatePath("/", "layout");
}
