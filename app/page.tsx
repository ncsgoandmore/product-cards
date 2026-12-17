import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return <main className="min-h-screen px-5 py-10 sm:px-8 sm:py-14"><div className="mx-auto w-full max-w-7xl">
    <header className="mb-10 max-w-2xl"><p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-slate-500">новая коллекция</p><h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">Посуда для тёплых домашних вечеров</h1><p className="mt-4 text-base leading-7 text-gray-600">Простые формы, спокойные цвета и предметы, которыми приятно пользоваться каждый день.</p></header>
    <section aria-label="Товары" className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</section>
    <div className="mt-10 flex justify-center sm:mt-12"><button type="button" className="w-full rounded-full bg-slate-900 px-10 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-blue-900 sm:w-auto">смотреть всю коллекцию</button></div>
  </div></main>;
}
