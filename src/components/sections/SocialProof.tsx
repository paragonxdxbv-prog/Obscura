import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function SocialProof() {
  const posts = [
    'https://www.offwrld-techwear.com/cdn/shop/files/techwear-leather-jacket-2.jpg?v=1682970895&width=1200',
    'https://techwearstorm.com/cdn/shop/files/techwear-t-shirt-kita-storm-583.webp?v=1726995481&width=2048',
    'https://i.etsystatic.com/48732486/r/il/46065e/7116165857/il_794xN.7116165857_k0rd.jpg',
    'https://img.kwcdn.com/product/fancy/6f43b103-2238-458f-95b6-b07cd17476b4.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp',
    'https://snkrdunk.s3.ap-northeast-1.amazonaws.com/en/magazine/wp-content/uploads/2023/10/24114759/4-3.jpg',
    'https://www.aesdes.org/wp-content/uploads/2024/01/techwear-1.jpg'
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-black text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto">
      <div className="mb-16">
        <span className="text-[#FF0000] text-[10px] tracking-[0.3em] font-bold mb-4 uppercase block">COMMUNITY</span>
        <h2 className="font-display text-5xl md:text-7xl tracking-tighter mb-2">WORN IN THE WILD</h2>
        <p className="font-sans text-[12px] italic opacity-70 tracking-widest">@obscura — tag us to be featured</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 lg:gap-8">
        {posts.map((post, i) => (
          <motion.div 
            key={post} 
            className="relative aspect-square bg-[#050505] group overflow-hidden border border-white/5 cursor-pointer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            data-cursor-interact="true"
          >
            {/* Real Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:opacity-100 transition-opacity"
              style={{ backgroundImage: `url(${post.startsWith('http') ? post : `https://images.unsplash.com/photo-${post}?auto=format&fit=crop&q=80&w=600`})` }}
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col gap-3">
              <Heart fill="white" className="w-6 h-6 md:w-8 md:h-8" />
              <span className="font-sans text-xs tracking-widest">
                {Math.floor(Math.random() * 500) + 10}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
