export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-screen">
      <img
        src="/hero.jpg" // apni image public folder me "me.jpg" dal do
        alt="My Photo"
        className="w-40 h-40 rounded-full shadow-lg mb-6 object-cover"
      />
      <h1 className="text-3xl font-bold">Assalam o Alaikum, I am Jamshaid Ameer</h1>
      <p className="text-gray-600 mt-2">
        Welcome to my simple Next.js + Tailwind website
      </p>
    </div>
  );
}
