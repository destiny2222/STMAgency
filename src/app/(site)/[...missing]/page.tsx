import { notFound } from "next/navigation";

// Sends any unknown address to the site's own "page not found" screen.
export default function MissingPage() {
  notFound();
}
