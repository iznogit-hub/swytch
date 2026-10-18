import type { Metadata } from "next";
import { Shelf } from "@/components/storefront/shelf";

export const metadata: Metadata = {
  title: "Catalog",
  description: "A shelf of books across many genres. Nazarick is free. The other titles are for sale at seed prices.",
};

export default function CatalogPage() {
  return (
    <Shelf
      kicker="Catalog"
      title="The shelf."
      lede="Fantasy, romance, thriller, and the rooms beside them. Open a title for its page. Nazarick remains free."
    />
  );
}
