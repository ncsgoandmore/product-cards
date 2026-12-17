import Image from "next/image";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const price = new Intl.NumberFormat("ru-RU").format(product.price);
  return <article className="flex w-full flex-col rounded-3xl bg-white p-5 shadow-sm transition-shadow hover:shadow-xl">
    <div className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-slate-100">
      <Image src={product.image} alt={product.title} width={600} height={600} priority={product.id === 1} className="h-full w-full object-cover" />
    </div>
    <h2 className="mt-5 text-[22px] font-bold leading-tight tracking-tight text-slate-900">{product.title}</h2>
    <p className="mt-2 min-h-[48px] text-[15px] leading-6 text-gray-600">{product.description}</p>
    <div className="mt-auto flex flex-col items-start pt-2">
      <p className="text-[15px] text-gray-600">{price} ₽</p>
      <button type="button" className="mt-4 rounded-full bg-slate-900 px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-blue-900 focus-visible:ring-2 focus-visible:ring-blue-500">в корзину</button>
    </div>
  </article>;
}
