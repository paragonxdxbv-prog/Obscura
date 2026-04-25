import { motion } from 'motion/react';

const products = [
  { id: 1, name: 'VOID JACKET', price: '€890', desc: 'Architectural silhouette. Japanese wool.', img: 'https://www.offwrld-techwear.com/cdn/shop/files/techwear-leather-jacket-2.jpg?v=1682970895&width=1200' },
  { id: 2, name: 'DARK MATTER TEE', price: '€180', desc: '400gsm cotton. Oversized. Unstructured.', img: 'https://techwearstorm.com/cdn/shop/files/techwear-t-shirt-kita-storm-583.webp?v=1726995481&width=2048' },
  { id: 3, name: 'OBSCURA CARGO', price: '€560', desc: 'Technical fabric. 8 pockets. Zero branding.', img: 'https://i.etsystatic.com/48732486/r/il/46065e/7116165857/il_794xN.7116165857_k0rd.jpg' },
  { id: 4, name: 'SHADOW COAT', price: '€1,200', desc: 'Floor length. Structured shoulders. Statement.', img: 'https://img.kwcdn.com/product/fancy/6f43b103-2238-458f-95b6-b07cd17476b4.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp' },
  { id: 5, name: 'VOID SNEAKER', price: '€480', desc: 'Hand stitched. Italian leather. All black.', img: 'https://snkrdunk.s3.ap-northeast-1.amazonaws.com/en/magazine/wp-content/uploads/2023/10/24114759/4-3.jpg' },
  { id: 6, name: 'OBSCURA CAP', price: '€120', desc: '6 panel. Unstructured. Minimal logo.', img: 'https://realmofobscura.com/wp-content/uploads/2018/05/CamoHat_Mockup.jpg' },
];

export default function CollectionGrid() {
  return (
    <section id="collection" className="py-24 bg-black text-white px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16">
          <span className="text-[#FF0000] text-[10px] tracking-[0.3em] font-bold mb-4 uppercase block">THE ARCHIVE</span>
          <h2 className="font-display text-5xl md:text-7xl tracking-tighter">SS 2026</h2>
          <p className="font-sans text-[12px] italic opacity-70 tracking-widest mt-2">The full collection.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-16">
        {products.map((product, i) => (
          <motion.div 
            key={product.id}
            className="group relative flex flex-col"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.1, ease: 'easeOut' }}
            data-cursor-interact="true"
          >
            <div className="relative aspect-[3/4] bg-[#0a0a0a] overflow-hidden mb-6 border border-white/5">
              <motion.div 
                className="absolute inset-0 bg-cover bg-center grayscale opacity-80 group-hover:opacity-100 transition-opacity"
                style={{ backgroundImage: `url(${product.img.startsWith('http') ? product.img : `https://images.unsplash.com/photo-${product.img}?auto=format&fit=crop&q=80&w=800`})` }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              
              {/* Quick Add Button / Brutal transition */}
              <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <button className="w-full bg-white text-black py-4 font-sans text-[10px] tracking-[0.3em] font-black uppercase hover:bg-neutral-200 transition-colors">
                  QUICK ADD
                </button>
              </div>
            </div>

            <div>
              <p className="font-sans text-[#FF0000] text-[14px] font-bold mb-2">{product.price}</p>
              <h4 className="font-display text-2xl font-bold tracking-tight mb-1 uppercase">{product.name}</h4>
              <p className="font-sans text-[10px] text-neutral-400 leading-relaxed max-w-[250px]">{product.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}
