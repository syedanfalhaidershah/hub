import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-extrabold text-yellow-600">Welcome to Burger Hub</h2>
        <p className="text-lg text-gray-700">
          Juicy, cheesy, and full of flavor — the burger you deserve!
        </p>
      </div>

      {/* Hero Image */}
      <div className="flex justify-center">
        <Image
          src="/burger.jpg"
          alt="Juicy Burger"
          width={750}
          height={400}
          className="rounded-2xl shadow-xl border-4 border-black"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="bg-yellow-100 p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold text-black">Loaded with Flavor</h3>
          <p className="text-gray-700 mt-2">
            Every burger is packed with fresh ingredients and special sauces.
          </p>
        </div>
        <div className="bg-yellow-100 p-6 rounded-xl shadow">
          <h3 className="text-2xl font-semibold text-black">Street Style Vibes</h3>
          <p className="text-gray-700 mt-2">
            Grab your burger with fries and enjoy the ultimate fast food combo.
          </p>
        </div>
      </div>
    </section>
  );
}
