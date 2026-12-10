import CareerDetails from "@/components/CareerDetails/CareerDetails";

export default function CareerDetailsPage({ params }) {
  const { slug } = params;

  return <CareerDetail slug={slug} />;
}
