import { ReviewForm } from "@/components/nazarick/review-form";

export default async function ArcReviewPage({ searchParams }: { searchParams: Promise<{ application?: string }> }) {
  const { application } = await searchParams;
  if (!application) return <p className="px-5 py-16">Missing application id.</p>;
  return (
    <div className="mx-auto max-w-xl px-5 py-16">
      <h1 className="font-serif text-4xl">Log a review link</h1>
      <p className="mt-3 text-sm text-[#d9cbb8]">We store the platform and the URL. We do not store a star rating.</p>
      <ReviewForm applicationId={application} />
    </div>
  );
}
