import { CategoryPage, categoryMetadata } from "../components/category-page";

export const metadata = categoryMetadata("t-shirts");

export default function TShirtsPage() {
  return <CategoryPage slug="t-shirts" />;
}
