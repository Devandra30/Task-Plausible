import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full px-4 py-16 bg-white">
      {/* Bagian Teks */}
      <div className="max-w-4xl mx-auto text-center mb-16"> 
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Easy to use and privacy-friendly{" "}
          <span className="text-blue-600">Google Analytics alternative</span>
        </h1>

        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Plausible is powerful, intuitive and lightweight analytics. No cookies
          and insights. Made and hosted in the EU, powered by European-owned
          infrastructure.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
            Get started
          </Button>
          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-purple-50 px-8 py-3 text-lg bg-transparent"
          >
            Live demo
          </Button>
        </div>
      </div>

      {/* Bagian Gambar */}
      <div className="flex items-center justify-center bg-gray-50">
        <Image
          src="https://plausible.io/assets/images/privacy-focused-web-analytics.png"
          alt="popon ganteng"
          width={1000}
          height={1000}
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
}
