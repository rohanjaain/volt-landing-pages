import {
  ShoppingBag,
  Search,
  User,
  Heart,
  ArrowRight,
  Play,
  ChevronRight,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top Banner */}
      <div className="bg-gray-100 text-center py-2 text-xs font-medium">
        Free shipping on orders over $150 | <span className="underline cursor-pointer">Shop Now</span>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 bg-white z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="text-3xl font-black tracking-tighter">
              VOLT
            </Link>
            <div className="hidden lg:flex items-center gap-8">
              <Link href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">New Releases</Link>
              <Link href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Men</Link>
              <Link href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Women</Link>
              <Link href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Kids</Link>
              <Link href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Collections</Link>
              <Link href="#" className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">Sale</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Search className="w-5 h-5 cursor-pointer hover:text-gray-600 transition-colors" />
            <Heart className="w-5 h-5 cursor-pointer hover:text-gray-600 transition-colors" />
            <User className="w-5 h-5 cursor-pointer hover:text-gray-600 transition-colors" />
            <div className="relative">
              <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-gray-600 transition-colors" />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-[10px] rounded-full flex items-center justify-center">2</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 py-32 lg:py-48">
          <div className="max-w-2xl">
            <p className="text-orange-500 font-bold text-sm tracking-widest mb-4">NEW RELEASE</p>
            <h1 className="text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-6">
              ULTRA
              <br />
              BOOST
              <br />
              <span className="text-orange-500">X9</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-md leading-relaxed">
              Experience the future of performance. Engineered for speed, designed for champions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-all hover:scale-105">
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 px-8 py-4 border-2 border-white/30 font-bold rounded-full hover:bg-white/10 transition-colors">
                <Play className="w-5 h-5 fill-white" />
                Watch Film
              </button>
            </div>
          </div>
        </div>

        {/* Floating Product Image Placeholder */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden lg:block">
          <div className="absolute right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-3xl" />
          <div className="absolute right-32 top-1/2 -translate-y-1/2 transform rotate-[-15deg]">
            <div className="w-[450px] h-[300px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl flex items-center justify-center border border-gray-700">
              <span className="text-4xl font-black text-gray-700">ULTRA BOOST X9</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Running", subtitle: "Engineered for speed", bg: "from-blue-600 to-blue-800" },
              { title: "Training", subtitle: "Built for power", bg: "from-gray-800 to-gray-900" },
              { title: "Lifestyle", subtitle: "Designed for every day", bg: "from-orange-500 to-red-600" },
            ].map((cat) => (
              <div key={cat.title} className={`relative group bg-gradient-to-br ${cat.bg} rounded-2xl overflow-hidden cursor-pointer`}>
                <div className="aspect-[4/3] p-8 flex flex-col justify-end">
                  <p className="text-white/70 text-sm font-medium mb-1">{cat.subtitle}</p>
                  <h3 className="text-white text-3xl font-bold mb-4">{cat.title}</h3>
                  <span className="flex items-center gap-2 text-white font-medium group-hover:gap-4 transition-all">
                    Shop <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold">Trending Now</h2>
            <Link href="#" className="flex items-center gap-2 text-sm font-medium hover:gap-4 transition-all">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Volt Runner Pro", category: "Running", price: 180, color: "Black/Orange" },
              { name: "Air Force Elite", category: "Lifestyle", price: 150, color: "White/Gray" },
              { name: "Turbo Max 3.0", category: "Training", price: 200, color: "Blue/Black" },
              { name: "Street Glide X", category: "Lifestyle", price: 130, color: "Red/White" },
            ].map((product) => (
              <div key={product.name} className="group cursor-pointer">
                <div className="relative bg-gray-100 rounded-xl aspect-square mb-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-400 group-hover:text-gray-500 transition-colors">{product.name.split(' ')[0]}</span>
                  </div>
                  <button className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <Heart className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-full py-3 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-colors">
                      Quick Add
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-orange-600 font-medium mb-1">{product.category}</p>
                  <h3 className="font-bold mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{product.color}</p>
                  <p className="font-bold">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Athlete Spotlight */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-orange-500 font-bold text-sm tracking-widest mb-4">ATHLETE SPOTLIGHT</p>
              <h2 className="text-5xl lg:text-6xl font-black leading-tight mb-6">
                &quot;Victory is earned,
                <br />
                never given.&quot;
              </h2>
              <p className="text-xl text-gray-400 mb-4">— Marcus Thompson</p>
              <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
                Three-time world champion. Olympic gold medalist. Powered by VOLT since day one.
              </p>
              <button className="flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors">
                Shop Marcus&apos;s Collection
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-red-600 rounded-full mx-auto mb-4" />
                    <span className="text-2xl font-bold text-gray-600">Athlete Image</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-6 rounded-2xl">
                <p className="text-4xl font-black">23</p>
                <p className="text-sm font-medium">World Records</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <div className="flex gap-2">
              {["All", "Shoes", "Apparel", "Accessories"].map((tab, i) => (
                <button
                  key={tab}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Velocity Hoodie", category: "Apparel", price: 95, tag: "New" },
              { name: "Performance Shorts", category: "Apparel", price: 65, tag: null },
              { name: "Training Backpack", category: "Accessories", price: 120, tag: "Bestseller" },
              { name: "Compression Socks", category: "Accessories", price: 35, tag: null },
            ].map((product) => (
              <div key={product.name} className="group cursor-pointer">
                <div className="relative bg-gray-100 rounded-xl aspect-square mb-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-gray-400">{product.name.split(' ')[0]}</span>
                  </div>
                  {product.tag && (
                    <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full ${product.tag === 'New' ? 'bg-orange-500 text-white' : 'bg-black text-white'}`}>
                      {product.tag}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium mb-1">{product.category}</p>
                  <h3 className="font-bold mb-2">{product.name}</h3>
                  <p className="font-bold">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Banner */}
      <section className="grid lg:grid-cols-2">
        <div className="relative bg-gradient-to-br from-orange-500 to-red-600 text-white p-16 lg:p-24">
          <h2 className="text-4xl lg:text-5xl font-black mb-4">
            Men&apos;s Collection
          </h2>
          <p className="text-white/80 mb-8 max-w-sm">
            Discover the latest in men&apos;s performance and lifestyle gear.
          </p>
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors">
            Shop Men <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="relative bg-gradient-to-br from-gray-900 to-black text-white p-16 lg:p-24">
          <h2 className="text-4xl lg:text-5xl font-black mb-4">
            Women&apos;s Collection
          </h2>
          <p className="text-white/80 mb-8 max-w-sm">
            Explore the latest in women&apos;s performance and lifestyle gear.
          </p>
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors">
            Shop Women <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-full">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Free Shipping</h3>
                <p className="text-sm text-gray-500">On orders over $150</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-full">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold mb-1">60-Day Returns</h3>
                <p className="text-sm text-gray-500">No questions asked</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-full">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold mb-1">2-Year Warranty</h3>
                <p className="text-sm text-gray-500">On all products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 bg-gray-950 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-4">Join the Movement</h2>
          <p className="text-gray-400 mb-8">
            Sign up for exclusive drops, athlete stories, and 10% off your first order.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-gray-500 focus:outline-none focus:border-orange-500"
            />
            <button className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="text-3xl font-black tracking-tighter">
                VOLT
              </Link>
              <p className="text-gray-500 text-sm mt-4">
                Engineered for athletes.
                <br />
                Designed for everyone.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">New Releases</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Men</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Women</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Kids</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Sale</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Help</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Order Status</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Shipping</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Returns</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Size Guide</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Athletes</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Sustainability</Link></li>
                <li><Link href="/admin" className="hover:text-white transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Instagram</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Twitter</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">YouTube</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">TikTok</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">&copy; 2026 VOLT Inc. All rights reserved.</p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
