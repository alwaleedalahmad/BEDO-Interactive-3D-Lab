import { Suspense } from "react";
import Link from "next/link";
import { products } from "../../../data/products";
import ProductClientView from "@/src/components/ProductClientView";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// 1. هيكل تحميل فوري يظهر في 0ms عند الضغط على المنتج
function ProductLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white flex flex-col items-center justify-center font-mono gap-3">
      <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
      <span className="text-xs tracking-[0.25em] text-orange-500 uppercase">
        LOADING SIMULATOR...
      </span>
    </div>
  );
}

// 2. المكون الفرعي الذي يقوم بعمل await params داخل Suspense
async function ProductContent({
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

// 3. مكون الصفحة الرئيسي (متزامن وبدون await) لتفعيل Instant Navigation
export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductLoadingSkeleton />}>
      <ProductContent params={params} />
{/* <ProductClientView product={product} />; */}
    </Suspense>
  );
}

