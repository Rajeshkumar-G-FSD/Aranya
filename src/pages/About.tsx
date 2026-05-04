import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart, Sprout, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src="https://i.postimg.cc/DZ8FDGFw/Aranya-About.avif" 
            alt="Aaranya Alli"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-primary/30 backdrop-blur-[2px]" />
        </motion.div>
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-serif text-5xl md:text-7xl mb-4"
          >
            Our Story
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="h-[1px] w-24 bg-brand-gold mx-auto"
          />
        </div>
      </section>

      {/* Intro Section - The Founder */}
      <section className="py-24 px-6 md:px-16 max-w-4xl mx-auto">
        <motion.div {...fadeIn} className="space-y-8">
          <h2 className="font-serif text-3xl md:text-5xl text-brand-primary text-center">Rooted in Heritage</h2>
          <div className="font-sans text-lg text-brand-primary/70 leading-relaxed space-y-6">
            <p>
              I am Alli known as Aaranya Alli, from an agricultural family. Born and brought up near the foothills of Kolli Hills, Thoppapatti Jederpalayam in Namakkal District. Moved to Salem after marriage. Found a passion for fabrics and tailoring.
            </p>
            <p>
              It’s needless to say about the obstacles a women had to overcome to achieve her dream different from the people around her. Against all odds, ran a successful tailoring unit for more than 2 decades and I am more than happy to say that I was able to create job opportunities for many girls and women to become financially independent and helped them to attain the next level by starting their own business too.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Passion for Nature Section */}
      <section className="py-24 bg-brand-ivory px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="rounded-2xl overflow-hidden shadow-ambient"
          >
            <img 
              src="https://i.postimg.cc/NM5YVXYF/Aranya-Bodycare.avif" 
              alt="Nature passion"
              className="w-full h-full object-cover aspect-[4/5]"
            />
          </motion.div>
          <motion.div {...fadeIn} className="space-y-6">
            <div className="inline-flex items-center gap-2 text-brand-secondary font-sans text-xs font-bold uppercase tracking-widest">
              <Heart size={16} /> Heart to Heart
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-brand-primary">The Taste of Freshness</h2>
            <div className="font-sans text-lg text-brand-primary/70 leading-relaxed space-y-4">
              <p>
                Though I worked towards my professional goals and achievements, there was always one more thing dear to my heart. After moving to Salem town, I missed the taste of fresh vegetables which we used to grow and have back in our farm at my village.
              </p>
              <p>
                So, I looked for ways to grow my own veggies and greens in the available limited space at my home and succeeded after several experiments. Then started supporting others and provided guidance for setting up kitchen/terrace gardening for people who shared similar interest.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 md:px-16 max-w-5xl mx-auto text-center border-b border-brand-primary/5">
        <motion.div {...fadeIn} className="space-y-8">
          <div className="inline-block p-4 rounded-full bg-brand-gold/10 text-brand-secondary mb-4">
            <Sprout size={32} />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-primary leading-tight">Legacy of Safe Food for Safe Health!</h2>
          <div className="font-sans text-lg text-brand-primary/70 leading-relaxed space-y-6 max-w-3xl mx-auto">
            <p>
              Through our own experience of various types of farming from traditional to adapting to chemical fertilizers and pesticides, I have learnt the effects and side effects. All these gave a vast exposure and an urge to do more to not only get back to having safe food but also to contribute to the society.
            </p>
            <p>
              Thus <strong>Aaranya Pasumai Kudil</strong> was started with a simple dream. A dream to not only provide pesticide-free greens, veggies and food for my family/friends but also to support those who desires to have safe food.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Achievements / Projects */}
      <section className="py-24 bg-brand-primary text-white px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.div {...stagger} className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div {...fadeIn} className="space-y-4">
              <div className="text-brand-gold text-4xl font-serif">Permaculture</div>
              <p className="text-white/60 font-sans leading-relaxed">
                Gained adequate field experience in both Permaculture Method of Organic Farming and Ayya Nammalvar's Method of Traditional Farming.
              </p>
            </motion.div>
            <motion.div {...fadeIn} className="space-y-4">
              <div className="text-brand-gold text-4xl font-serif">Mini Forest</div>
              <p className="text-white/60 font-sans leading-relaxed">
                Planted around 750 samplings in Mettupatty, transforming a rocky hill into a naturally growing mini forest.
              </p>
            </motion.div>
            <motion.div {...fadeIn} className="space-y-4">
              <div className="text-brand-gold text-4xl font-serif">Handloom</div>
              <p className="text-white/60 font-sans leading-relaxed">
                Joined hands with Salem weavers. Handloom Sarees are the pride of our Nation, and we ensure their art survives for generations.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 px-6 md:px-16 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <motion.div {...fadeIn} className="md:w-1/3 sticky top-32">
            <div className="flex items-center gap-3 text-brand-secondary font-sans text-xs font-bold mb-4">
              <Award size={20} /> RECOGNITION
            </div>
            <h2 className="font-serif text-4xl text-brand-primary">Honours & Awards</h2>
            <p className="mt-4 text-brand-primary/60 italic font-serif">
              "It not only motivates people like me, but also encourages others to carry forward the work in such fields."
            </p>
          </motion.div>
          
          <motion.div {...stagger} className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
            {[
              "Thanjavur Siragugal Arakattalai",
              "Namalvar Virudhu",
              "Suryan FM’s Mudhal Padi",
              "The Hindu, Ini Oru Vidhi Seivom",
              "JCI Women Achievers Award",
              "Salem Sangamam",
              "Kalainar TV’s Nam Oor Nam Perumai",
              "Thai Thiruvilzha"
            ].map((award, i) => (
              <motion.div 
                key={award}
                {...fadeIn}
                className="p-6 border-l border-brand-primary/10 hover:border-brand-gold transition-colors duration-500"
              >
                <div className="text-brand-primary/40 font-mono text-[10px] mb-2">/ AWARD 0{i + 1}</div>
                <h3 className="font-serif text-xl text-brand-primary">{award}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-brand-background text-center px-6">
        <motion.div {...fadeIn} className="space-y-8">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-primary">Support Traditional Artistry</h2>
          <p className="font-sans text-lg text-brand-primary/60 max-w-2xl mx-auto">
            By choosing handloom and organic, you are not just buying a product; you are supporting a legacy and a healthier planet.
          </p>
          <Link 
            to="/collections" 
            className="inline-flex items-center gap-3 bg-brand-primary text-white px-10 py-5 rounded-sm hover:bg-brand-secondary transition-all hover:scale-105 duration-300 font-sans text-xs font-bold uppercase tracking-widest shadow-xl"
          >
            <ShoppingBag size={18} /> Explore Collections
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
