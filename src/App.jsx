import React, { useState, useEffect, useRef } from 'react';
import { Heart, Music, Lock, Share2, Sparkles, Stars, Gift, Calendar, Clock, MapPin, Volume2, VolumeX, Pause, Play, SkipBack, SkipForward, AlertCircle, Upload, Edit3, X, Cloud, Frown, Quote, Image as ImageIcon, ArrowLeft, School, HeartHandshake, Smile, Lightbulb, Shield, Flower2, Home, Eye, Candy, Palette, Globe, Umbrella, Crown, Gem } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

// Import images
import img1 from './assets/img1.jpg';
import img2 from './assets/img2.jpg';
import img3 from './assets/img3.jpg';
import songFile from './assets/song.mp3'; // استيراد الأغنية الجديدة

// --- إعدادات التخصيص ---
const CONFIG = {
  appName: "Our Love Story",
  passcode: "201135", // يمكن تغييره
  startDate: "2021-10-01T00:00:00", // تاريخ البداية
  coupleImage: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=3786&auto=format&fit=crop", // صورة افتراضية
  songUrl: songFile, // رابط الأغنية
  songTitle: "أحلى واحدة - محمد عدوية", // اسم الأغنية
  artistName: "Mohamed Adwya", // اسم الفنان
};

// --- صور الذكريات ---
const MEMORIES = [img1, img2, img3]; // مصفوفة الصور (تم إزالة التكرار)

const REASONS = [
  { icon: <HeartHandshake size={32} className="text-pink-500" />, text: "عشان أنتي أحن واحدة في الدنيا" },
  { icon: <Smile size={32} className="text-yellow-500" />, text: "عشان ضحكتك بتنسيني أي تعب" },
  { icon: <Lightbulb size={32} className="text-yellow-400" />, text: "عشان بتفهميني من غير ما أتكلم" },
  { icon: <Shield size={32} className="text-blue-500" />, text: "عشان دايماً واقفة جنبي وبتشجعيني" },
  { icon: <Flower2 size={32} className="text-red-500" />, text: "عشان أنتي جميلة شكلاً وروحاً" },
  { icon: <Home size={32} className="text-green-500" />, text: "عشان أنتي الأمان والسكن" },
  { icon: <Eye size={32} className="text-blue-400" />, text: "عشان عيونك فيها سحر" },
  { icon: <Candy size={32} className="text-pink-400" />, text: "عشان دمك خفيف وزي العسل" },
  { icon: <Palette size={32} className="text-purple-500" />, text: "عشان بتلوني حياتي" },
  { icon: <Gift size={32} className="text-red-400" />, text: "عشان أنتي هدية من ربنا" },
  { icon: <Music size={32} className="text-indigo-500" />, text: "عشان صوتك بيطمني" },
  { icon: <Globe size={32} className="text-blue-600" />, text: "عشان أنتي دنيتي كلها" },
  { icon: <Umbrella size={32} className="text-purple-400" />, text: "عشان بتستحمليني وقت عصبيتي" },
  { icon: <Crown size={32} className="text-yellow-500" />, text: "عشان أنتي ملكة قلبي" },
  { icon: <Gem size={32} className="text-cyan-500" />, text: "عشان أنتي جوهرة غالية" },
];

// --- مكون أسباب حبي ليكي (Reasons Carousel) ---
const ReasonsCarousel = () => {
  return (
    <div className="mb-14 px-4 overflow-hidden">
      <h3 className="text-center text-white/90 font-bold mb-6 flex items-center justify-center gap-2 text-xl" style={{ fontFamily: 'Tajawal, sans-serif' }}>
        <Stars className="text-yellow-400" size={20} />
        ليه بحبك؟
      </h3>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 40
          }}
        >
          {[...REASONS, ...REASONS].map((reason, index) => (
            <div
              key={index}
              className="min-w-[200px] bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center gap-3 shadow-lg"
            >
              <div className="bg-white/20 p-3 rounded-full mb-2">
                {reason.icon}
              </div>
              <p className="text-white font-medium" style={{ fontFamily: 'Tajawal, sans-serif' }}>{reason.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const CUSTOM_MESSAGE = `
كان اول يوم بينا ف اكتوبر2021 السنه الي عرفتك فيها ي اجمل جني ف الدنيا كلها حبينا بعض وعشنا سوا اجمل سنين حياتنا اه اتخانقنا كتير ومشاكل كتير حصلت بينا بس برغم كدا كنا متمسكين ببعض وبنرجع احسن من الاول ديما حبيتيني وحبيتك وكنتي اول حب حقيقي بنسبالي اجمل 4سنين كنا فيهم مع بعض
بسبب مشكله بسيطه وانا كبرتها خسرنا بعضينا ومن ساعتها مش بتروحي من بالي مازلت بحبك اكيد وديما بتيجي ف بالي كتيرر وحشتيني جدا وحشتني ايامنا سواا ونفسي نرجع عمري ما افكر اني ازعلك زي ما كنت بعمل ولا هعمل اي حاجه تخسرنا بعضينا من تاني هعرفك فعلا اني بجد بحبك بس ف الاول والاخر اتمنا تعجبك وبحبك جدا ي جني وربنا يسعدك ويوفقك ف حياتك واتمني ان ييجي اليوم الي هنرجع فيه لبعض وكفايه فراق متخيلتش يوم ان ممكن نتفرق الوقت دا كلو.. وحشتيني.
`;

const SURPRISE_MESSAGE = "بحبك يا جنى!";

// --- مكون الخلفية (قلوب عائمة) ---
const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(current => {
        const newHeart = {
          id: Date.now(),
          left: Math.random() * 100,
          animationDuration: Math.random() * 5 + 5,
          scale: Math.random() * 0.5 + 0.5,
        };
        return [...current.slice(-15), newHeart];
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 0] }}
          transition={{ duration: heart.animationDuration, ease: "linear" }}
          style={{ left: `${heart.left}%`, position: 'absolute' }}
          className="text-pink-500/20"
        >
          <Heart fill="currentColor" size={Math.random() * 30 + 20} />
        </motion.div>
      ))}
    </div>
  );
};

// --- مكون تتبع الماوس بقلوب (Heart Trail) ---
const HeartTrail = () => {
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newHeart = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setTrail((prev) => [...prev, newHeart]);

      setTimeout(() => {
        setTrail((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, 800); // تختفي بعد 0.8 ثانية
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {trail.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{ position: 'absolute', left: t.x, top: t.y }}
            className="text-pink-400"
          >
            <Heart fill="currentColor" size={12} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- شاشة الترحيب (Intro) ---
const IntroScreen = ({ onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      className="flex flex-col items-center justify-center h-full w-full px-6 pt-10 pb-6 relative z-10"
    >
      <div className="text-center mb-8">
        <div className="bg-white/10 p-3 rounded-2xl inline-block mb-3 backdrop-blur-sm shadow-lg border border-white/10">
          <Heart className="text-pink-400 fill-pink-400" size={32} />
        </div>
        <h1 className="text-white text-xl font-bold tracking-wider">{CONFIG.appName}</h1>
        <p className="text-pink-200/60 text-xs tracking-[0.2em] uppercase mt-1">Private Love Page</p>
      </div>

      <div className="w-full bg-white/5 border border-white/10 backdrop-blur-md rounded-[30px] p-2 shadow-2xl overflow-hidden relative group">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-black/60 to-transparent z-10"></div>

        <div className="relative z-20 pt-12 pb-6 px-4 text-center">
          <h2 className="text-3xl text-white font-bold mb-2 drop-shadow-lg" style={{ fontFamily: 'Tajawal, sans-serif' }}>وحشتيني</h2>
          <p className="text-pink-200 text-lg drop-shadow-md" style={{ fontFamily: 'Tajawal, sans-serif' }}>يا أجمل جنى ❤️</p>
        </div>

        <div className="rounded-[24px] overflow-hidden aspect-[3/4] relative">
          <img
            src={CONFIG.coupleImage}
            alt="Couple"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent"></div>
        </div>

        <button
          onClick={onNext}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-full font-medium transition-all active:scale-95 shadow-lg z-30 flex items-center gap-2"
        >
          <span>اضغط للمتابعة</span>
          <ArrowLeft size={16} className="rotate-180" />
        </button>
      </div>
    </motion.div>
  );
};

// --- شاشة القفل (Lock Screen) ---
const LockScreen = ({ onUnlock }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const passcodeLength = CONFIG.passcode.length;

  const handleKeyPad = (num) => {
    if (input.length < passcodeLength) {
      setInput(prev => prev + num);
      setError(false);
    }
  };

  const handleBackspace = () => {
    setInput(prev => prev.slice(0, -1));
  };

  const checkPasscode = () => {
    if (input === CONFIG.passcode) {
      onUnlock();
    } else {
      setError(true);
      setInput("");
      const form = document.getElementById('passcode-display');
      if (form) {
        form.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(-10px)' },
          { transform: 'translateX(10px)' },
          { transform: 'translateX(0)' }
        ], { duration: 300 });
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="flex flex-col items-center justify-center h-full w-full px-6 z-10"
    >
      <div className="text-center mb-10">
        <Heart className="text-pink-500 fill-pink-500 mx-auto mb-4 animate-pulse" size={40} />
        <h2 className="text-2xl text-white font-bold mb-1" style={{ fontFamily: 'Tajawal, sans-serif' }}>عيد الحب</h2>
        <p className="text-pink-200/80" style={{ fontFamily: 'Tajawal, sans-serif' }}>جاهزة يا روحي؟</p>
      </div>

      <div id="passcode-display" className="flex gap-2 mb-8 bg-black/20 p-4 rounded-2xl border border-white/5 backdrop-blur-sm justify-center">
        {[...Array(passcodeLength)].map((_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full transition-all duration-300 ${i < input.length ? 'bg-pink-500 scale-110 shadow-[0_0_10px_rgba(236,72,153,0.8)]' : 'bg-white/20'}`}></div>
        ))}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <Lock size={16} className="text-white/40" />
        </div>
      </div>

      <button
        onClick={checkPasscode}
        className={`w-full max-w-xs py-4 rounded-xl font-bold text-lg mb-4 transition-all shadow-lg
          ${input.length === passcodeLength
            ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:scale-105 shadow-pink-500/30'
            : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
        disabled={input.length !== passcodeLength}
        style={{ fontFamily: 'Tajawal, sans-serif' }}
      >
        دوسي هنا لفتح قلبي
      </button>

      <p className="text-white/40 text-sm mt-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
        {error ? <span className="text-red-400">الرقم السري غلط يا جميل 😉</span> : "لمسة بسيطة... وبعدها هتبدأ الحكاية ❤️"}
      </p>

      <div className="grid grid-cols-3 gap-4 mt-8 opacity-50">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
          <button key={n} onClick={() => handleKeyPad(n)} className="w-16 h-16 rounded-full bg-white/5 hover:bg-white/10 text-white text-xl flex items-center justify-center transition-colors">
            {n}
          </button>
        ))}
        <div className="w-16 h-16"></div>
        <button onClick={() => handleKeyPad(0)} className="w-16 h-16 rounded-full bg-white/5 hover:bg-white/10 text-white text-xl flex items-center justify-center">0</button>
        <button onClick={handleBackspace} className="w-16 h-16 rounded-full hover:bg-red-500/20 text-white flex items-center justify-center text-sm">مسح</button>
      </div>
    </motion.div>
  );
};

// --- بيانات الخط الزمني ---
const TIMELINE_EVENTS = [
  { date: "أكتوبر 2021", title: "أول مرة شوفتك", description: "اليوم اللي غير حياتي وعرفتك فيه يا أجمل جنى.", image: img1 },
  { date: "2022", title: "أجمل ذكريات", description: "كل لحظة قضيناها سوا كانت بتخليني أحبك أكتر.", image: img2 },
  { date: "2023", title: "تحديات وحب", description: "رغم المشاكل، كنا دايماً بنرجع أقوى.", image: img3 },
  { date: "دلوقتي", title: "وحشتيني", description: "مستني اليوم اللي نرجع فيه لبعض.", image: img1 },
];

// --- رسائل "افتحها لما..." ---
const OPEN_WHEN_MESSAGES = [
  {
    label: "لما توحشيني",
    emoji: "😢",
    content: "وحشتيني جداً وحشتني ايامنا سوا ونفسي نرجع.. عمري ما افكر اني ازعلك زي ما كنت بعمل ولا هعمل اي حاجة تخسرنا بعضينا من تاني.. هعرفك فعلاً اني بجد بحبك."
  },
  {
    label: "لما تفتكري أول يوم",
    emoji: "📅",
    content: "كان اول يوم بينا ف اكتوبر 2021، السنة الي عرفتك فيها يا اجمل جنى ف الدنيا كلها.. حبينا بعض وعشنا سوا اجمل سنين حياتنا."
  },
  {
    label: "لما تحسي اني بعيد",
    emoji: "💔",
    content: "بسبب مشكلة بسيطة وانا كبرتها خسرنا بعضينا، ومن ساعتها مش بتروحي من بالي.. مازلت بحبك اكيد ودايماً بتيجي ف بالي كتير.."
  },
  {
    label: "لما تكوني زعلانة",
    emoji: "🥺",
    content: "أنا آسف على أي وقت زعلتك فيه. انتي أغلى حاجة عندي ومقدرش أشوفك زعلانة. بحبك يا جنى."
  },
];

// --- مكون الرسائل المنبثقة (Open When) ---
const OpenWhenModal = ({ message, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.8, y: 50 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.8, y: 50 }}
      className="bg-[#fff9f0] w-full max-w-md p-6 rounded-3xl shadow-2xl relative border-4 border-pink-200"
      onClick={e => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600">
        <VolumeX size={24} className="rotate-45" />
      </button>
      <div className="text-center mb-4">
        <span className="text-4xl">{message.emoji}</span>
        <h3 className="text-xl font-bold text-pink-600 mt-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>{message.label}</h3>
      </div>
      <p className="text-gray-700 text-right leading-relaxed whitespace-pre-line" style={{ fontFamily: 'Tajawal, sans-serif' }}>
        {message.content}
      </p>
    </motion.div>
  </motion.div>
);

// --- مكون معاينة الصور (Image Preview) ---
const ImageModal = ({ src, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
    onClick={onClose}
  >
    <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
      <VolumeX size={32} className="rotate-45" />
    </button>
    <motion.img
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      src={src}
      alt="Memory Preview"
      className="max-w-full max-h-[90vh] rounded-xl shadow-2xl border-2 border-white/10"
      onClick={(e) => e.stopPropagation()}
    />
  </motion.div>
);

// --- كارت الخربشة (Scratch Card) ---
const ScratchCard = () => {
  const canvasRef = useRef(null);
  const [isScratched, setIsScratched] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;

    canvas.width = width;
    canvas.height = height;

    // Fill with gray overlay
    ctx.fillStyle = '#C0C0C0'; // Silver color
    ctx.fillRect(0, 0, width, height);

    // Add text "اخربشي هنا"
    ctx.fillStyle = '#666';
    ctx.font = '20px Tajawal';
    ctx.textAlign = 'center';
    ctx.fillText('اخربشي هنا وشوفي المفاجأة ✨', width / 2, height / 2);

    let isDrawing = false;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const scratch = (x, y) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      checkScratchPercentage();
    };

    const checkScratchPercentage = () => {
      if (isScratched) return;
      const imageData = ctx.getImageData(0, 0, width, height);
      const pixels = imageData.data;
      let transparentPixels = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparentPixels++;
      }
      const percentage = (transparentPixels / (pixels.length / 4)) * 100;
      if (percentage > 40) {
        setIsScratched(true);
        canvas.style.opacity = 0; // Fade out canvas
      }
    };

    const handleMouseDown = (e) => { isDrawing = true; const pos = getPos(e); scratch(pos.x, pos.y); };
    const handleMouseMove = (e) => { if (!isDrawing) return; const pos = getPos(e); scratch(pos.x, pos.y); };
    const handleMouseUp = () => { isDrawing = false; };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('touchstart', handleMouseDown, { passive: false });
    canvas.addEventListener('touchmove', handleMouseMove, { passive: false });
    canvas.addEventListener('touchend', handleMouseUp);

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('touchstart', handleMouseDown);
      canvas.removeEventListener('touchmove', handleMouseMove);
      canvas.removeEventListener('touchend', handleMouseUp);
    };
  }, [isScratched]);

  return (
    <div className="mb-10 px-4 text-center">
      <h3 className="text-center text-white/90 font-bold mb-6 flex items-center justify-center gap-2 text-xl" style={{ fontFamily: 'Tajawal, sans-serif' }}>
        <Sparkles className="text-yellow-400" size={20} />
        ذكريات مستخبية
      </h3>
      <div className="relative w-full max-w-sm mx-auto h-48 rounded-xl overflow-hidden shadow-2xl border-4 border-white/20 select-none">
        {/* Hidden Content */}
        <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-4">
          <School size={48} className="text-pink-600 mb-2" />
          <p className="text-pink-600 font-bold text-lg" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            أول مقابلة بينا وبين بعض كانت في المدرسة ❤️
          </p>
        </div>
        {/* Scratch Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-pointer transition-opacity duration-1000"
          style={{ touchAction: 'none' }}
        />
      </div>
    </div>
  );
};


// --- الشاشة الرئيسية (Dashboard) ---
const DashboardScreen = () => {
  const [timeLeft, setTimeLeft] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioSource, setAudioSource] = useState(CONFIG.songUrl);
  const [showSurprise, setShowSurprise] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [clicks, setClicks] = useState([]);
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleGlobalClick = (e) => {
    // Only trigger if we are strictly clicking the background, handled by propagation
    // But since we want effects ANYWHERE, we just let it bubble, but we need to ensure functionality isn't blocked.
    // We already use stopPropagation on buttons, so this is fine.
    const id = Date.now();
    const { clientX, clientY } = e;
    setClicks(prev => [...prev, { id, x: clientX, y: clientY }]);
    setTimeout(() => {
      setClicks(prev => prev.filter(c => c.id !== id));
    }, 1000);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      setAudioSource(fileUrl);
      setAudioError(false);
      // إنشاء كائن صوتي جديد عند تحميل ملف
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = fileUrl;
        audioRef.current.load();
        audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
      }
    }
  };

  useEffect(() => {
    // إنشاء كائن الصوت
    const audio = new Audio(audioSource);
    audio.loop = true;
    audioRef.current = audio;

    // محاولة التشغيل
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch((error) => {
          console.log("Autoplay prevented or failed:", error);
          setIsPlaying(false);
        });
    }

    const handleError = (e) => {
      console.warn("Audio loading error, showing upload UI.");
      setAudioError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [audioSource]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (audioError) {
      fileInputRef.current?.click();
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setAudioError(false);
          })
          .catch((err) => {
            console.error("Play click error:", err);
            setAudioError(true);
          });
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const start = new Date(CONFIG.startDate);
      const now = new Date();
      const difference = now - start;

      const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365));
      const months = Math.floor((difference % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
      const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ years, months, days, hours, minutes, seconds });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ec4899', '#a855f7', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ec4899', '#a855f7', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handleSurprise = () => {
    setShowSurprise(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const StatBox = ({ value, label }) => (
    <div className="bg-white/10 backdrop-blur-md border border-white/5 rounded-2xl p-3 flex flex-col items-center justify-center min-w-[80px]">
      <span className="text-2xl font-bold text-white mb-1">{value || 0}</span>
      <span className="text-pink-200/70 text-xs font-medium" style={{ fontFamily: 'Tajawal, sans-serif' }}>{label}</span>
    </div>
  );

  return (
    <div className="h-full w-full relative" onClick={handleGlobalClick}>
      {/* Click Effects */}
      <AnimatePresence>
        {clicks.map(click => (
          <motion.div
            key={click.id}
            initial={{ opacity: 1, scale: 0, y: 0 }}
            animate={{ opacity: 0, scale: 2, y: -50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{ left: click.x, top: click.y }}
            className="fixed pointer-events-none z-50 text-pink-500"
          >
            <Heart fill="currentColor" size={24} />
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {selectedMessage && (
          <OpenWhenModal message={selectedMessage} onClose={() => setSelectedMessage(null)} />
        )}
        {previewImage && (
          <ImageModal src={previewImage} onClose={() => setPreviewImage(null)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full h-full overflow-y-auto px-4 pt-8 pb-20 z-10 scrollbar-hide"
      >
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-2xl">😍</span>
          <h2 className="text-2xl text-white font-bold drop-shadow-lg" style={{ fontFamily: 'Tajawal, sans-serif' }}>بداية حكايتنا</h2>
          <Heart className="fill-white text-white" size={24} />
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap dir-rtl">
          <StatBox value={timeLeft.years} label="سنين" />
          <StatBox value={timeLeft.months} label="شهور" />
          <StatBox value={timeLeft.days} label="أيام" />
          <StatBox value={timeLeft.hours} label="ساعات" />
          <StatBox value={timeLeft.minutes} label="دقائق" />
          <StatBox value={timeLeft.seconds} label="ثواني" />
        </div>

        <div className={`bg-gradient-to-br from-[#2a1b3d]/80 to-[#4a2b5e]/80 backdrop-blur-xl border border-white/10 rounded-[30px] p-5 mb-8 shadow-xl relative overflow-hidden transition-all duration-300 ${audioError ? 'border-red-500/30' : ''}`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 blur-[50px] rounded-full -mr-10 -mt-10"></div>

          <div className="flex items-center gap-4 mb-4 relative z-10">
            <div className="w-14 h-14 bg-gradient-to-tr from-pink-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse-slow relative group cursor-pointer" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
              <Music className="text-white" size={24} />
              <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Edit3 size={16} className="text-white" />
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="audio/*"
                className="hidden"
              />
            </div>
            <div className="flex-1 text-right">
              <div className="flex items-center justify-end gap-2 text-pink-300 text-sm mb-1">
                <span>{CONFIG.artistName}</span>
                <Music size={12} />
              </div>
              <h3 className="text-white font-bold text-lg">{CONFIG.songTitle} 😍💗</h3>
              {audioError && <span className="text-xs text-red-300">تعذر تحميل الرابط التلقائي</span>}
            </div>
          </div>

          <div className="w-full h-1 bg-white/10 rounded-full mb-2 overflow-hidden">
            <motion.div
              className={`h-full ${audioError ? 'bg-red-500' : 'bg-pink-500'}`}
              initial={{ width: "0%" }}
              animate={{ width: isPlaying ? "100%" : "30%" }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            ></motion.div>
          </div>
          <div className="flex justify-between text-xs text-white/40 mb-4 font-mono">
            <span>0:37</span>
            <span>3:45</span>
          </div>

          <div className="flex items-center justify-center gap-8 relative z-10">
            <SkipBack className="text-white/60 hover:text-white cursor-pointer" size={24} onClick={(e) => e.stopPropagation()} />
            <button
              onClick={(e) => { e.stopPropagation(); togglePlay(); }}
              className={`w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]
              ${audioError ? 'bg-red-500/50 animate-pulse' : 'bg-white text-purple-900'}`}
            >
              {audioError ? (
                <AlertCircle fill="currentColor" size={20} className="text-white" />
              ) : (
                isPlaying ? <Pause fill="currentColor" size={20} /> : <Play fill="currentColor" size={20} className="ml-1" />
              )}
            </button>
            <SkipForward className="text-white/60 hover:text-white cursor-pointer" size={24} onClick={(e) => e.stopPropagation()} />
          </div>

        </div>

        {/* Scratch Card */}
        <ScratchCard />

        {/* Timeline Section */}
        <div className="mb-10 px-4">
          <h3 className="text-center text-white/90 font-bold mb-6 flex items-center justify-center gap-2 text-xl" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            <Sparkles className="text-yellow-400" size={20} />
            شريط ذكرياتنا
          </h3>
          <div className="relative border-r-2 border-white/20 mr-4 space-y-8">
            {TIMELINE_EVENTS.map((event, index) => (
              <div key={index} className="relative pr-8">
                <div className="absolute -right-[9px] top-0 w-4 h-4 rounded-full bg-pink-500 border-2 border-purple-900"></div>
                <span className="text-pink-300 text-sm font-bold block mb-1" style={{ fontFamily: 'Tajawal, sans-serif' }}>{event.date}</span>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                  <h4 className="text-white font-bold mb-2 text-lg text-right" style={{ fontFamily: 'Tajawal, sans-serif' }}>{event.title}</h4>
                  <p className="text-gray-300 text-sm mb-3 text-right leading-relaxed" style={{ fontFamily: 'Tajawal, sans-serif' }}>{event.description}</p>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={(e) => { e.stopPropagation(); setPreviewImage(event.image); }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open When Info Cards */}
        <div className="mb-10 px-4">
          <h3 className="text-center text-white/90 font-bold mb-6 flex items-center justify-center gap-2 text-xl" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            <Quote className="text-pink-400" size={20} />
            افتحها لما...
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {OPEN_WHEN_MESSAGES.map((msg, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.stopPropagation(); setSelectedMessage(msg); }}
                className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-2 shadow-lg hover:bg-white/20 transition-colors"
              >
                {i === 0 && <Heart size={32} className="text-pink-400" />}
                {i === 1 && <Calendar size={32} className="text-purple-400" />}
                {i === 2 && <Cloud size={32} className="text-blue-400" />}
                {i === 3 && <Frown size={32} className="text-yellow-400" />}
                <span className="text-white text-sm font-medium mt-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>{msg.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* رسالة الحب (Love Letter) */}
        <div className="mb-14 px-4 text-center">
          <h3 className="text-center text-white/90 font-bold mb-6 flex items-center justify-center gap-2 text-xl" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            <Quote className="text-pink-400" size={20} />
            كلمات من القلب
          </h3>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); setSelectedMessage({ label: "رسالة ليكي يا جنتي ❤️", emoji: "💌", content: CUSTOM_MESSAGE }); }}
            className="relative group bg-[#fff9f0] p-8 rounded-xl shadow-2xl border-4 border-pink-200 max-w-sm mx-auto flex flex-col items-center gap-4 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-pink-300 via-pink-500 to-pink-300"></div>
            <div className="bg-pink-100 p-4 rounded-full group-hover:bg-pink-200 transition-colors">
              <Gift size={40} className="text-pink-600" />
            </div>
            <div className="text-center">
              <h4 className="text-xl font-bold text-gray-800 mb-1" style={{ fontFamily: 'Tajawal, sans-serif' }}>جواب ليكي 💌</h4>
              <p className="text-gray-500 text-sm" style={{ fontFamily: 'Tajawal, sans-serif' }}>اضغطي هنا عشان تقري الرسالة</p>
            </div>
          </motion.button>
        </div>

        {/* أسباب حبي ليكي */}
        <ReasonsCarousel />

        {/* معرض الذكريات */}
        <div className="mb-10 px-4">
          <h3 className="text-center text-white/80 font-bold mb-6 flex items-center justify-center gap-2">
            <ImageIcon className="w-5 h-5" />
            أجمل صور ليكي
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {MEMORIES.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 0 }}
                className={`relative overflow-hidden rounded-xl border-4 border-white/10 shadow-lg w-[45%] h-40 ${index % 2 === 0 ? 'rotate-2' : '-rotate-2'} hover:z-10 bg-white/5 backdrop-blur-sm cursor-pointer`}
                onClick={(e) => { e.stopPropagation(); setPreviewImage(src); }}
              >
                <img src={src} alt={`Memory ${index + 1}`} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Surprise Button Section */}
        <div className="mb-20 px-4 text-center">
          {!showSurprise ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => { e.stopPropagation(); handleSurprise(); }}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-lg text-xl"
              style={{ fontFamily: 'Tajawal, sans-serif' }}
            >
              دوسي هنا مفاجأة 🎁
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
              onClick={() => setShowSurprise(false)}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/10 border-2 border-pink-500/50 p-10 rounded-[3rem] shadow-[0_0_50px_rgba(236,72,153,0.5)] text-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-600/10 z-0"></div>
                <div className="relative z-10">
                  <div className="mb-6">
                    <Heart size={64} className="text-pink-500 fill-pink-500 mx-auto animate-bounce" />
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_0_15px_rgba(236,72,153,1)] mb-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>
                    {SURPRISE_MESSAGE}
                  </h2>
                  <p className="text-pink-200 text-xl mt-4" style={{ fontFamily: 'Tajawal, sans-serif' }}>أنتي أجمل حاجة في حياتي</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>

      </motion.div>
    </div>
  );
};

// --- المكون الرئيسي (App) ---
export default function ValentineApp() {
  const [screen, setScreen] = useState("intro");

  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4e] to-[#431452] overflow-hidden relative font-sans">
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&family=Dancing+Script:wght@700&display=swap');`}
      </style>

      <FloatingHearts />
      <HeartTrail />

      <div className="relative z-10 w-full h-full max-w-md mx-auto bg-black/5 shadow-2xl backdrop-blur-[2px] border-x border-white/5 flex flex-col">
        <AnimatePresence mode="wait">
          {screen === "intro" && (
            <IntroScreen key="intro" onNext={() => setScreen("lock")} />
          )}
          {screen === "lock" && (
            <LockScreen key="lock" onUnlock={() => setScreen("dashboard")} />
          )}
          {screen === "dashboard" && (
            <DashboardScreen key="dashboard" />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
