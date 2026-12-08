import Header from '../components/Header';
import Footer from '../components/Footer';
import HomeShop from '../components/HomeShop';

export default function HomePage({
  searchParams,
}: {
  searchParams?: { cat?: string; q?: string; designer?: string };
}) {
  return (
    <>
      <Header />
      <main id="main">
        <HomeShop
          initialCat={searchParams?.cat ?? 'All'}
          initialQuery={searchParams?.q ?? ''}
          initialDesigner={searchParams?.designer ?? null}
        />
      </main>
      <Footer />
    </>
  );
}
