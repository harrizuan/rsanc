import { CategoryPage, categoryMetadata } from "../components/category-page";

export const metadata = categoryMetadata("headwear");

export default function HeadwearPage() {
  return <CategoryPage slug="headwear" />;
}
