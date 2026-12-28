import Image from "next/image";
import Button from "@/components/UI/Button";
import Link from "next/link";


export default function LicensePage() {
  return (
    <main className="font-sans">
      {/* Hero Section */}
      <section
        className="relative flex flex-col items-center justify-center w-full h-[470px] bg-cover bg-center bg-no-repeat px-4 text-center"
        style={{ backgroundImage: "url('/license_hero.png')" }}
        >
            
        {/* Content */}
        <div className="relative z-10 max-w-3xl">
            <h1 className="font-bold leading-tight text-5xl md:text-6xl">
            <span className="text-white text-blue-500">License Holding</span>
            </h1>

            <p className="mt-6 text-white text-[18px] leading-[32px] font-normal">
                Comprehensive regulatory and distribution solutions for global medical brands. We handle the complexities of licensing and compliance, so you can focus on growth and innovation.
            </p>
        </div>
       </section>


      <div className="bg-white w-full py-20 px-4">
        {/* Section Title */}
        <div className="text-center mb-6">
            <h2 className="text-black text-3xl md:text-4xl font-semibold leading-tight">
                Brands We Represent.
            </h2>
        </div>

        {/* Subtitle */}
        <p className="text-black/80 text-center max-w-2xl mx-auto text-sm md:text-base">
            We take pride in being the official regulatory partner and license holder for international medical innovators seeking to make an impact in Indonesia.
        </p>

        {/* Card Grid */}
        <Link href="/products">
          {/* Card Grid */}
          <div
            className="mt-12 flex justify-center items-center"
            style={{
              width: "100%",
            }}
          >
            {[
              { title: "Sinomed China", img: "/sinomed.png" },
              // { title: "Biocom Singapore", img: "/biocom.png" },
            ].map((item) => (
              <Link
                key={item.title}
                href="/products"
                className="block"
                style={{
                  width: "100%",
                  maxWidth: "420px",
                  margin: "0 auto",
                }}
              >
                <div
                  className="
                    relative overflow-hidden
                    rounded-2xl shadow-lg
                    h-[260px] md:h-[280px]
                    bg-cover bg-center
                    flex items-end justify-center
                    pb-4
                  "
                  style={{
                    backgroundImage: `url('${item.img}')`,
                    width: "100%",
                  }}
                >
                  {/* Background Overlay */}
                  <div className="absolute inset-0 bg-black/40" />

                  {/* Card Content */}
                  <div
                    className="
                      relative z-10
                      flex flex-col items-center
                      gap-3 px-4 text-center
                    "
                  >
                    <h3 className="text-white font-semibold text-2xl leading-snug">
                      {item.title}
                    </h3>

                    <span
                      className="
                        px-3 py-1.5
                        text-[10px] md:text-xs
                        text-white font-medium
                        rounded-full border border-white
                        hover:bg-white hover:text-black
                        transition-colors duration-200
                      "
                    >
                      View Catalog
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
         
        </Link>
       </div>

      {/* CTA Section */}
      
      <section className="bg-[#2867AD] py-20 px-4 flex flex-col items-center text-center">
        <h2 className="text-white font-semibold text-3xl md:text-4xl leading-tight">
          Looking for a reliable regulatory 
        </h2>

        <h2 className="text-white font-semibold text-3xl md:text-4xl leading-tight">
           partner in Indonesia?
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/contacts">
            <Button
              variant="yellow"
              className="px-6 py-3 rounded-full font-medium"
            >
              Partner with Tarafis 
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
