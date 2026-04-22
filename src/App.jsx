import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Send } from 'lucide-react';
import ScrollCanvas from './components/ScrollCanvas';
import MobileOverlay from './components/MobileOverlay';
import AudioPlayer from './components/AudioPlayer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Логика переходов:
  const introOpacity = useTransform(smoothProgress, [0, 0.10], [1, 0]);
  
  // Логика Секции 2 (Манифест)
  const storyTitleOpacity = useTransform(smoothProgress, [0.10, 0.15, 0.70, 0.75], [0, 1, 1, 0]);
  const storyText1Opacity = useTransform(smoothProgress, [0.20, 0.25, 0.70, 0.75], [0, 1, 1, 0]);
  const storyText2Opacity = useTransform(smoothProgress, [0.30, 0.35, 0.70, 0.75], [0, 1, 1, 0]);
  const storyText3Opacity = useTransform(smoothProgress, [0.40, 0.45, 0.70, 0.75], [0, 1, 1, 0]);

  // Логика Секции 3 (Светящиеся слова)
  const w1 = useTransform(smoothProgress, [0.75, 0.78, 0.81, 0.95, 1.0], [0, 1, 0.3, 0.3, 1]);
  const w2 = useTransform(smoothProgress, [0.78, 0.81, 0.84, 0.95, 1.0], [0, 1, 0.3, 0.3, 1]);
  const w3 = useTransform(smoothProgress, [0.81, 0.84, 0.87, 0.95, 1.0], [0, 1, 0.3, 0.3, 1]);
  const w4 = useTransform(smoothProgress, [0.84, 0.87, 0.90, 0.95, 1.0], [0, 1, 0.3, 0.3, 1]);
  const w5 = useTransform(smoothProgress, [0.87, 0.90, 0.93, 0.95, 1.0], [0, 1, 0.3, 0.3, 1]);
  const w6 = useTransform(smoothProgress, [0.90, 0.93, 0.95, 0.95, 1.0], [0, 1, 0.3, 0.3, 1]);

  const ctaOpacity = useTransform(smoothProgress, [0.96, 1.0], [0, 1]);

  return (
    <div className="relative text-white font-sans selection:bg-gold/30 selection:text-white min-h-[700vh]">
      <MobileOverlay />
      <AudioPlayer />
      
      {/* Слой Видео (Фреймы) */}
      <ScrollCanvas scrollProgress={smoothProgress} frameCount={240} />

      {/* Золотая нить прогресса (снизу) */}
      <motion.div 
        style={{ scaleX: smoothProgress }}
        className="fixed bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-gold-dark via-gold to-gold-light origin-left z-50 shadow-[0_0_10px_rgba(212,175,55,0.8)]"
      />

      {/* Telegram Button (Floating) */}
      <motion.a 
        href="https://t.me/antonkld"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(212,175,55,0.4)" }}
        className="fixed bottom-10 right-10 z-[60] w-14 h-14 border border-gold/30 rounded-full flex items-center justify-center backdrop-blur-md bg-black/20 text-gold hover:text-white transition-colors"
      >
        <Send size={20} strokeWidth={1.5} />
      </motion.a>

      {/* Навигация */}
      <nav className="fixed top-0 w-full p-10 flex justify-between items-center z-50 mix-blend-difference">
        <div className="text-xl tracking-[0.6em] font-extralight uppercase">Aether</div>
      </nav>

      {/* СЕКЦИЯ 1: Заголовок (Герой) */}
      <section className="h-[200vh] flex items-start justify-center pt-[5vh]">
        <motion.div style={{ opacity: introOpacity }} className="sticky top-[5vh] text-center px-6 h-[90vh] flex flex-col justify-between items-center w-full">
          <div className="text-5xl md:text-8xl tracking-[0.4em] font-thin uppercase">
            Эстетика
          </div>
          <motion.div 
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6, ease: "linear", repeat: Infinity }}
            className="text-5xl md:text-8xl tracking-[0.4em] font-normal uppercase bg-gradient-to-r from-white via-gold to-white bg-[length:200%_auto] bg-clip-text text-transparent drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)]"
          >
            Высшего
          </motion.div>
          <div className="text-5xl md:text-8xl tracking-[0.4em] font-thin uppercase">
            Порядка
          </div>
        </motion.div>
      </section>

      {/* СЕКЦИЯ 2: Зона Манифеста (Storytelling) */}
      <section className="h-[250vh] pointer-events-none flex items-start justify-start pt-[20vh] pl-10 pr-6">
        <div className="sticky top-[20vh] flex flex-col gap-6 max-w-[380px]">
          <motion.h2 
            style={{ opacity: storyTitleOpacity }}
            className="text-xl md:text-2xl tracking-[0.2em] uppercase font-light leading-snug drop-shadow-lg"
          >
            Будущее <br />Web-Архитектуры <br />Расцветает
          </motion.h2>
          
          <motion.p 
            style={{ opacity: storyText1Opacity }}
            className="text-white/60 text-xs md:text-sm font-light leading-relaxed drop-shadow-md"
          >
            Aether — это манифест нового поколения иммерсивных пространств.
          </motion.p>
          
          <motion.p 
            style={{ opacity: storyText2Opacity }}
            className="text-white/60 text-xs md:text-sm font-light leading-relaxed drop-shadow-md"
          >
            Пока остальные «верстают страницы», мы выращиваем интерактивные экосистемы, где передовой код обретает эстетическое совершенство. Мы стерли грань между статичным сайтом и живой материей.
          </motion.p>

          <motion.p 
            style={{ opacity: storyText3Opacity }}
            className="text-white/60 text-xs md:text-sm font-light leading-relaxed drop-shadow-md"
          >
            Мы создаем веб-пространства, которые не просто смотрят, а чувствуют. Забудьте о стандартах — мы проектируем иммерсивные интерфейсы, которые дышат вместе с вашим брендом. Это сайты нового поколения. Каждое движение — это открытие.
          </motion.p>
        </div>
      </section>

      {/* СЕКЦИЯ 3: Финальный CTA */}
      <section className="h-[250vh] flex items-start justify-end relative pr-10 md:pr-[10%] pt-[15vh]">
        <div className="sticky top-[15vh] text-left max-w-[450px]">
          <h2 className="text-3xl md:text-5xl mb-16 uppercase tracking-[0.2em] font-light leading-[1.5] flex flex-wrap gap-x-4 gap-y-2 drop-shadow-[0_5px_15px_rgba(0,0,0,1)] [text-shadow:0_0_15px_rgba(0,0,0,0.8)]">
            <motion.span style={{ opacity: w1 }}>ВАШЕ</motion.span>
            <motion.span style={{ opacity: w2 }}>ЦИФРОВОЕ</motion.span>
            <motion.span style={{ opacity: w3 }} className="w-full mb-4">ПРИСУТСТВИЕ.</motion.span>
            <motion.span style={{ opacity: w4 }}>ТЕПЕРЬ</motion.span>
            <motion.span style={{ opacity: w5 }}>ОНО</motion.span>
            <motion.span style={{ opacity: w6 }} className="text-gold">ОЖИВАЕТ.</motion.span>
          </h2>
          
          <motion.div style={{ opacity: ctaOpacity }}>
            <motion.a
              href="https://t.me/antonkld"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02, letterSpacing: "0.6em" }}
              className="group relative px-12 py-5 border border-gold/80 shadow-[0_0_25px_rgba(212,175,55,0.7)] overflow-hidden transition-all duration-700 block text-center w-max"
            >
              <span className="relative z-10 uppercase tracking-[0.4em] text-[10px] text-gold group-hover:text-[#FDF5E6] transition-colors duration-500">
                Создать Свой Мир
              </span>
              <div className="absolute inset-0 bg-gold translate-y-[101%] group-hover:translate-y-0 transition-transform duration-700 ease-out" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
