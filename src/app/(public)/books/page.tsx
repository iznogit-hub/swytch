import type { Metadata } from "next";
import { Shelf } from "@/components/storefront/shelf";
import { BRAND_NAME } from "@/config/storefront";

export const metadata: Metadata = {
  title: "Books",
  description: `Browse the loyalties.space shelf by genre. ${BRAND_NAME} is free. Other titles carry a seed price.`,
};

export default function BooksPage() {
  return (
    <Shelf
      kicker="Books"
      title="The shelf, by genre."
      lede={`Fantasy, romance, thriller, and the rooms beside them. ${BRAND_NAME} is free. Every other title is for sale at the seed price until its author files a final one.`}
    />
  );
}
