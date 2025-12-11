export default function Header() {
  return (
    <header className="w-full border-b bg-white">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">MyLogo</h1>

        {/* Navigation */}
        <nav className="flex items-center gap-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#" className="hover:text-blue-600 transition">Features</a>
          <a href="#" className="hover:text-blue-600 transition">Pricing</a>
          <a href="#" className="hover:text-blue-600 transition">About</a>
        </nav>

        {/* CTA Button */}
        <button className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

      </div>
    </header>
  );
}
