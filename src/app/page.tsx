import Header from "./components/Header";
import Products from "./components/Products";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Full-screen smoke video background */}
      <div className="fixed inset-0 -z-10">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-smoke.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#16161a]/65" />
      </div>

      <Header />
      <main className="pt-6 pb-8">
        <Products />
      </main>
      <Footer />
    </>
  );
}
