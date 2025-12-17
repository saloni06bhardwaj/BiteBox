import React from 'react';
import { Star, Leaf, Heart, Flame, ChefHat, ArrowRight, ShoppingBag, Menu, User } from 'lucide-react';

const BiteBoxLanding = () => {
  return (
    <div className="font-sans text-[#2D2D2D] bg-[#FFF8E7]">
      {/* --- NAVBAR --- */}
      <nav className="bg-[#FFD028] px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-8">
          <h1 className="text-2xl font-black tracking-tighter uppercase">BiteBox</h1>
          <div className="hidden md:flex space-x-6 text-sm font-bold uppercase tracking-wide">
            <a href="#" className="hover:opacity-75">Ingredients</a>
            <a href="#" className="hover:opacity-75">Nutrition</a>
            <a href="#" className="hover:opacity-75">Our Dishes</a>
          </div>
        </div>
        
        <div className="hidden md:flex space-x-6 text-sm font-bold uppercase tracking-wide items-center">
          <a href="#" className="hover:opacity-75">Recipes</a>
          <a href="#" className="hover:opacity-75">Why Us?</a>
          <a href="#" className="hover:opacity-75">Contact</a>
          <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
            Order Now
          </button>
        </div>
        <Menu className="md:hidden" />
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="grid md:grid-cols-2">
        {/* Left: Food Collage */}
        <div className="relative h-[400px] md:h-[600px] overflow-hidden bg-gray-100">
          <img 
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
            alt="Healthy Food Platter" 
            className="object-cover w-full h-full"
          />
          <div className="absolute top-6 left-6 bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1 text-sm font-bold">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> 4.8
          </div>
        </div>

        {/* Right: Blue CTA Area */}
        <div className="bg-[#5DADEC] p-10 md:p-16 flex flex-col justify-center text-white relative overflow-hidden">
          {/* Decorative avatars */}
          <div className="flex -space-x-3 mb-6">
             {[1,2,3].map(i => (
               <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-300 overflow-hidden">
                 <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
               </div>
             ))}
             <div className="w-10 h-10 rounded-full border-2 border-white bg-white text-blue-500 flex items-center justify-center text-xs font-bold">10K+</div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-8">
            Fuel up your<br />day with our<br />platter!
          </h1>
          
          <button className="bg-[#FF6B4A] text-white font-bold uppercase tracking-wider px-8 py-4 w-max rounded-sm hover:bg-[#e55a3b] transition flex items-center gap-2">
            Order Bitebox <ArrowRight size={20}/>
          </button>
          
          {/* Decorative doodles background opacity */}
          <div className="absolute bottom-0 right-0 opacity-20 pointer-events-none">
             <ChefHat size={200} />
          </div>
        </div>
      </header>

      {/* --- FEATURES SECTION ("Nurture The Body") --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <span className="bg-[#D4E157] px-3 py-1 rounded-sm text-xs font-bold uppercase mb-4 inline-block">Green Living</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-[#3e2723]">
            Nurture the body with<br />farm-fresh vegetables
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left Column Features */}
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-2 text-[#FF6B4A]">
                <Flame />
                <h3 className="font-bold text-lg">High in Richness</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                BiteBox is a nutrition powerhouse, packed with antioxidants, micro, and macronutrients.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2 text-[#2E7D32]">
                <Leaf />
                <h3 className="font-bold text-lg">Healthy Flavors</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                BiteBox offers the delightful side of healthy living. Our meals prove that nutritional food can be really tasty.
              </p>
            </div>
          </div>

          {/* Center Image */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl mx-auto w-full max-w-sm">
            <img 
              src="https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Woman holding vegetables" 
              className="object-cover w-full h-full"
            />
          </div>

          {/* Right Column Features */}
          <div className="space-y-12 text-right md:text-left">
             <div className="md:text-right"> {/* Align text right specifically for layout balance if needed, or keep left */}
              <div className="flex items-center md:justify-end gap-2 mb-2 text-[#8E24AA]">
                <h3 className="font-bold text-lg">Love in every bite</h3>
                <Heart />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our intricate recipes also make BiteBox special. We believe in the details & excellent things take time.
              </p>
            </div>
            <div className="md:text-right">
              <div className="flex items-center md:justify-end gap-2 mb-2 text-[#FBC02D]">
                <h3 className="font-bold text-lg">Un-refined Goodness</h3>
                <Star />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Each bite of BiteBox releases the Kraft of nature. We use raw materials free of additives, so trust their purity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- INGREDIENTS CAROUSEL --- */}
      <section className="bg-[#FFF8E7] py-10 overflow-x-auto">
        <div className="flex justify-center gap-4 min-w-max px-6">
          {ingredients.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-[#FAF3E0] rounded-2xl border-2 border-[#EAD7C5] flex items-center justify-center mb-3 group-hover:border-yellow-400 transition shadow-sm">
                <span className="text-4xl">{item.emoji}</span>
              </div>
              <span className="font-bold text-[#3e2723]">{item.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- GREEN PROMO BANNER --- */}
      <section className="bg-[#1B4D2E] py-16 px-6 text-center text-white relative overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
          Prebiotic protein <span className="inline-block align-middle"><img src="https://i.pinimg.com/736x/72/1b/ad/721badf5db4c252bb1313c28332e4baf.jpg" className="rounded-full w-12 h-12" alt=""/></span> platter<br/>
          support <span className="inline-block align-middle"><img src="https://i.pinimg.com/736x/24/10/85/24108578f24bd1e76c9d4787df1bbd8e.jpg" className="rounded-full w-12 h-12" alt=""/></span> digestion, and energy<br/>
          with fiber-rich foods
        </h2>
        
        <div className="flex justify-center gap-4 mt-8">
          <button className="bg-[#FFD028] text-black font-bold uppercase px-6 py-3 rounded-sm hover:bg-yellow-300 transition">
            Explore Recipe →
          </button>
          <button className="bg-[#FF6B4A] text-white font-bold uppercase px-6 py-3 rounded-sm hover:bg-red-500 transition">
            Order Bitebox →
          </button>
        </div>
      </section>

      {/* --- TICKER TAPE --- */}
      <div className="bg-[#C5E1A5] py-3 overflow-hidden flex whitespace-nowrap border-y border-green-800">
         <div className="animate-marquee flex gap-8 font-bold text-green-900 uppercase tracking-widest text-sm w-full justify-around">
            <span className="flex items-center gap-2"><Leaf size={16}/> Taste Good</span>
            <span className="flex items-center gap-2"><Leaf size={16}/> Nature Fresh</span>
            <span className="flex items-center gap-2"><Leaf size={16}/> Non GMO</span>
            <span className="flex items-center gap-2"><Leaf size={16}/> Healthy Snacks</span>
            <span className="flex items-center gap-2"><Leaf size={16}/> Rich Anti-Oxidants</span>
         </div>
      </div>

      {/* --- TESTIMONIALS --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto bg-[#FFF8E7]">
        <div className="text-center mb-12">
            <span className="bg-[#FFD028] px-2 py-1 text-xs font-bold uppercase">Customer Reviews</span>
            <h2 className="text-4xl font-black uppercase text-[#3e2723] mt-4">Our Customer <span className="text-[#FF6B4A]">Love Us</span></h2>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="bg-[#90CAF9] p-6 rounded-lg min-h-[250px] flex flex-col justify-between">
                <p className="font-bold text-sm leading-tight uppercase mb-4">"Working out in between working hours is a hustle, but BiteBox made it easier, has meals for every situation!"</p>
                <div className="text-xs font-bold uppercase">- Patt Smith</div>
            </div>
             {/* Card 2 */}
             <div className="bg-[#F48FB1] p-6 rounded-lg min-h-[250px] flex flex-col justify-between transform md:-translate-y-4">
                <p className="font-bold text-sm leading-tight uppercase mb-4">"I never knew I could eat healthy meals until I found BiteBox. It's been an enlightening journey with BiteBox."</p>
                <div className="text-xs font-bold uppercase">- Polina Morrow</div>
            </div>
             {/* Card 3 */}
             <div className="bg-[#AED581] p-6 rounded-lg min-h-[250px] flex flex-col justify-between">
                <div className="absolute -top-3 right-4 bg-pink-500 p-1 rounded-sm"><Heart className="w-4 h-4 text-white fill-white"/></div>
                <p className="font-bold text-sm leading-tight uppercase mb-4">"Finding new exciting food has never been easier, thanks to BiteBox. My culinary world has expanded amazingly!"</p>
                <div className="text-xs font-bold uppercase">- Sofia Vergara</div>
            </div>
             {/* Card 4 */}
             <div className="bg-[#64B5F6] p-6 rounded-lg min-h-[250px] flex flex-col justify-between transform md:-translate-y-4">
                <p className="font-bold text-sm leading-tight uppercase mb-4">"Quick and amazing! BiteBox revolutionized prep for the whole week."</p>
                <div className="text-xs font-bold uppercase">- Dori D</div>
            </div>
        </div>
      </section>

      {/* --- FOOTER CTA --- */}
      <section className="bg-[#FFD028] pt-16 pb-8 px-6 text-center relative overflow-hidden">
        <span className="bg-[#C5E1A5] px-3 py-1 rounded-sm text-xs font-bold uppercase mb-4 inline-block">Fresh Choices</span>
        <h2 className="text-3xl md:text-4xl font-black text-[#3e2723] mb-2">Meet the high nutrition plates.</h2>
        <p className="text-sm text-gray-700 mb-8">Experience our crunchy greens, ripe veggies.<br/>A burst of flavour in every bite!</p>
        
        <div className="flex justify-center gap-4 mb-12">
            <button className="bg-[#FF6B4A] text-white font-bold uppercase px-6 py-3 rounded-sm hover:bg-[#e55a3b] text-sm">Order Bitebox →</button>
            <button className="bg-white text-black font-bold uppercase px-6 py-3 rounded-sm hover:bg-gray-100 text-sm">Find Our Shops →</button>
        </div>

        {/* Decorative Plates at bottom */}
        <div className="flex justify-between items-end opacity-90 max-w-6xl mx-auto translate-y-10">
            <img src="https://i.pinimg.com/736x/72/1b/ad/721badf5db4c252bb1313c28332e4baf.jpg" className="rounded-full w-24 h-24 md:w-40 md:h-40 object-cover border-4 border-white" alt="Salad"/>
            <img src="https://i.pinimg.com/736x/e2/d9/f8/e2d9f8a636c26e54069eb62dd9e12776.jpg" className="rounded-full w-32 h-32 md:w-56 md:h-56 object-cover border-4 border-white mb-8" alt="Bowl"/>
            <img src="https://i.pinimg.com/1200x/8b/3c/0f/8b3c0fb2d1f406387e4bf0d8edd9df24.jpg" className="rounded-full w-24 h-24 md:w-40 md:h-40 object-cover border-4 border-white" alt="Plate"/>
        </div>
      </section>

       {/* --- BOTTOM DARK FOOTER --- */}
       <footer className="bg-[#3E2723] py-8 text-center text-[#D7CCC8]">
          <div className="font-black text-2xl uppercase mb-4 text-[#FFD028]">BiteBox</div>
          <p className="text-xs opacity-50">© 2023 BiteBox Inc. All rights reserved.</p>
       </footer>

    </div>
  );
};

// Data for ingredients
const ingredients = [
  { name: 'Onion', emoji: '🧅' },
  { name: 'Avocado', emoji: '🥑' },
  { name: 'Carrot', emoji: '🥕' },
  { name: 'Mushroom', emoji: '🍄' },
  { name: 'Maize', emoji: '🌽' },
  { name: 'Tomato', emoji: '🍅' },
];

export default BiteBoxLanding;