import FooterSection from '@/app/components/FooterSection';
import Navbar from '@/app/components/Navbar';
import HeroSection from './components/HeroSection';
import { fetchDataFromStrapi } from '@/lib/api';
import { Product } from '@/types/typeProduct';
import ServiceLabel from './components/ServiceLabel';
import { baseMetadata } from '@/lib/metadata';
import CardProductDemo from './components/CardProductDemo';

export const metadata = baseMetadata;

export default async function Home() {
  const { data } = await fetchDataFromStrapi('/api/products?populate=*', undefined, false);

  const products: Product[] = Array.isArray(data) ? (data as Product[]) : [];

  return (
    <>
      <Navbar />

      <main>
        <HeroSection />

        <ServiceLabel />

        <section className="bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
          <div className="container mx-auto px-4 py-18">
            <h2 className="mt-20 mb-8 text-center text-3xl font-bold text-gray-800 dark:text-gray-100">
              Our Products
            </h2>

            <div className="flex justify-center">
              <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.length > 0 ? (
                  products.map((product) => (
                    <CardProductDemo
                      product={product}
                      key={String(product.id)}
                    />
                  ))
                ) : (
                  <p className="w-full text-center text-muted-foreground">No products found.</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </>
  );
}
