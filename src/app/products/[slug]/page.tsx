import Link from "next/link";
import { products} from '../../../data/products'
import ProductClientView from "@/src/components/ProductClientView";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Link
          href="/"
          className="text-orange-600 font-bold"
        >
          Product not found - Back to Catalog
        </Link>
      </div>
    );
  }

  return <ProductClientView product={product} />;
}
