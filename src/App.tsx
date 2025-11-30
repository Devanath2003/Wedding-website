import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Sun, Moon, Flower, TreePine, Music, ChevronLeft, ChevronRight, VolumeX, Flame, Map, Coffee } from 'lucide-react'; // Import VolumeX icon for music off
import Preloader from './components/Preloader';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [currentMood, setCurrentMood] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false); // Set isPlaying to false for music off by default
  const [activeCard, setActiveCard] = useState(1); // Middle card active by default
  const [hasEntered, setHasEntered] = useState(false); // New state for entry
  const [isMobile, setIsMobile] = useState(false); // Mobile state
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null); // Add audioRef

  const weddingImages = [
    '/DSC09093.jpg',
    '/DSC09215.jpg',
    '/DSC09232.jpg',
    '/DSC09492.jpg',
    '/DSC09505.jpg'
  ];

  // Love journey images with metadata - INCLUDING NEW PHOTO
  const loveJourneyImages = [
    {
      src: '/photo_2024-10-04_22-08-56.jpg',
      icon: Map
    },
    { // This is the new second image
      src: '/sixth.jpeg',
      icon: Flower
    },
    {
      src: '/WhatsApp Image 2025-06-30 at 12.18.46 AM.jpeg',
      icon: Sparkles
    },
    {
      src: '/fifth.jpeg',
      icon: Flame
    },
    { // This is the new fifth image
      src: '/photo_2024-10-04_22-09-14.jpg',
      icon: Coffee
    }
  ];

  const moods = [
    { name: 'Sacred Fire', color: 'from-orange-600 via-red-500 to-pink-600', icon: Sun },
    { name: 'Moonlit Vows', color: 'from-indigo-600 via-purple-500 to-pink-500', icon: Moon },
    { name: 'Golden Hour', color: 'from-yellow-400 via-orange-500 to-red-500', icon: Sparkles },
    { name: 'Emerald Dreams', color: 'from-green-600 via-teal-500 to-blue-500', icon: TreePine },
    { name: 'Rose Petals', color: 'from-pink-500 via-rose-400 to-red-400', icon: Flower }
  ];

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio('/Sita Kalyana Vaibhogame _  KS Harisankar  _ Kurinji.mp3');
    audioRef.current.loop = true; // Optional: loop the music

    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Auto-rotate cards every 3 seconds (faster)
    const cardInterval = setInterval(() => {
      setActiveCard(prev => (prev + 1) % loveJourneyImages.length);
    }, 3000);

    // Auto-change mood every 8 seconds
    const moodInterval = setInterval(() => {
      setCurrentMood(prev => (prev + 1) % moods.length);
    }, 8000);

    // Canvas animation
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles: Array<{ x: number, y: number, vx: number, vy: number, size: number, color: string }> = [];

      for (let i = 0; i < 50; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * 3 + 1,
          color: `hsl(${Math.random() * 60 + 320}, 70%, 60%)`
        });
      }

      const animate = () => {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.fill();
        });

        requestAnimationFrame(animate);
      };
      animate();
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkMobile);
      clearInterval(cardInterval);
      clearInterval(moodInterval);
      // Cleanup audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null; // Release the audio object
      }
    };
  }, []); // Empty dependency array means this effect runs once on mount and cleans up on unmount

  // New useEffect to control audio playback based on isPlaying state
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(error => console.error("Audio playback failed:", error));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]); // This effect runs whenever isPlaying changes

  const currentMoodData = moods[currentMood];
  const MoodIcon = currentMoodData.icon;

  const handleMoodChange = () => {
    setCurrentMood(prev => (prev + 1) % moods.length);
  };

  const handleCardClick = (index: number) => {
    setActiveCard(index);
  };

  const nextCard = () => {
    setActiveCard(prev => (prev + 1) % loveJourneyImages.length);
  };

  const prevCard = () => {
    setActiveCard(prev => (prev - 1 + loveJourneyImages.length) % loveJourneyImages.length);
  };

  const handleEnter = () => {
    setHasEntered(true);
    setIsPlaying(true);
  };

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextCard();
    }
    if (isRightSwipe) {
      prevCard();
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  // ULTRA-FAST Animation Calculations - VERY RESPONSIVE
  const phase1End = 150; // MUCH FASTER - Only 150px to complete rotation!
  const phase2End = 450; // Copy creation starts much sooner

  // Phase 1: Ultra-fast rotation (0-150px scroll)
  const phase1Progress = Math.min(scrollY / phase1End, 1);
  const rotationAngle = phase1Progress * 90; // 90 degrees rotation

  // Phase 2: Copy creation and alternating positions (150px+)
  const phase2Progress = Math.max(0, (scrollY - phase1End) / (phase2End - phase1End));

  // Calculate main names positions - STARTS HORIZONTAL
  const centerX = 50;
  const centerY = 50;
  const radius = 25;

  // ADARSH: starts LEFT (180°), rotates to TOP (270°)
  const adarshAngle = 180 + rotationAngle;
  const adarshX = centerX + radius * Math.cos(adarshAngle * Math.PI / 180);
  const adarshY = centerY + radius * Math.sin(adarshAngle * Math.PI / 180);

  // DEVIKA: starts RIGHT (0°), rotates to BOTTOM (90°)
  const devikaAngle = 0 + rotationAngle;
  const devikaX = centerX + radius * Math.cos(devikaAngle * Math.PI / 180);
  const devikaY = centerY + radius * Math.sin(devikaAngle * Math.PI / 180);

  // Generate alternating copies based on scroll
  const generateCopies = () => {
    const copies = [];
    const copySpacing = 200; // Even faster copy generation - every 200px
    const startScroll = phase1End; // Start creating copies after first rotation

    if (scrollY > startScroll) {
      const numCopies = Math.floor((scrollY - startScroll) / copySpacing);

      for (let i = 0; i < Math.min(numCopies, 6); i++) { // Max 6 copies
        const copyProgress = (scrollY - startScroll - (i * copySpacing)) / copySpacing;
        const opacity = Math.max(0, Math.min(1, copyProgress * 3)); // Faster fade in
        const scale = 0.4 + (i * 0.05); // Each copy slightly smaller
        const isRight = i % 2 === 0; // Alternate sides

        copies.push({
          id: i,
          opacity,
          scale,
          isRight,
          yPosition: 20 + (i * 15), // Stagger vertically
        });
      }
    }

    return copies;
  };

  const copies = generateCopies();

  if (!hasEntered) {
    return <Preloader onEnter={handleEnter} />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white cursor-none">
      {/* Beautiful Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/DSC09688.jpg)',
          backgroundPosition: 'center 30%', // Focus on the couple
          filter: 'brightness(0.3) contrast(1.1)',
          zIndex: 0
        }}
      />

      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{ zIndex: 1 }}
      />

      {/* Dynamic Gradient Overlay */}
      <div
        className={`fixed inset-0 bg-gradient-to-br ${currentMoodData.color} opacity-30 transition-all duration-[3000ms]`}
        style={{ zIndex: 2 }}
      />

      {/* Custom Cursor */}
      <div
        className="fixed w-2 h-2 bg-white rounded-full pointer-events-none mix-blend-difference z-[100]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: 'translate(-50%, -50%)'
        }}
      />
      <div
        className="fixed pointer-events-none z-[100] transition-all duration-300 ease-out"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <Heart className="w-6 h-6 text-pink-400/80 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" fill="currentColor" />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section - ULTRA RESPONSIVE */}
        <section className="min-h-[120vh] flex items-start justify-center p-6 relative">
          <div className="w-full max-w-7xl relative">

            {/* MAIN NAMES CONTAINER - First Screen */}
            <div className="sticky top-0 h-screen flex items-center justify-center">

              {/* Center Heart - Fixed Position */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-px h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>

                  {/* Simple, Clean Heart */}
                  <div className="relative">
                    <Heart className="w-8 h-8 text-red-400 transition-all duration-300 hover:scale-110" fill="currentColor" />
                  </div>

                  <div className="w-px h-16 bg-gradient-to-t from-transparent via-white to-transparent"></div>
                </div>
              </div>

              {/* ADARSH - Main Position with ULTRA-SMOOTH transition */}
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
                style={{
                  left: `${adarshX}%`,
                  top: `${adarshY}%`,
                  transform: `translate(-50%, -50%) rotate(${phase1Progress * 3}deg)`
                }}
              >
                <h1
                  className="text-8xl font-black tracking-tighter leading-none text-center whitespace-nowrap"
                  style={{
                    fontFamily: 'Impact, Arial Black, sans-serif',
                    textShadow: '4px 4px 8px rgba(0,0,0,0.8)'
                  }}
                >
                  ADARSH
                </h1>
              </div>

              {/* DEVIKA - Main Position with ULTRA-SMOOTH transition */}
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
                style={{
                  left: `${devikaX}%`,
                  top: `${devikaY}%`,
                  transform: `translate(-50%, -50%) rotate(${-phase1Progress * 3}deg)`
                }}
              >
                <h1
                  className="text-8xl font-black tracking-tighter leading-none text-center whitespace-nowrap"
                  style={{
                    fontFamily: 'Impact, Arial Black, sans-serif',
                    textShadow: '4px 4px 8px rgba(0,0,0,0.8)'
                  }}
                >
                  DEVIKA
                </h1>
              </div>

              {/* ALTERNATING COPIES */}
              {copies.map((copy) => (
                <div key={copy.id} className="absolute inset-0">
                  {/* Copy Container */}
                  <div
                    className="absolute flex items-center gap-4 transition-all duration-500"
                    style={{
                      [copy.isRight ? 'right' : 'left']: '5%',
                      top: `${copy.yPosition}%`,
                      opacity: copy.opacity,
                      transform: `scale(${copy.scale})`,
                    }}
                  >
                    {/* Mini Heart */}
                    <div className="flex items-center gap-2">
                      {!copy.isRight && (
                        <>
                          <span
                            className="text-4xl font-black tracking-tighter"
                            style={{
                              fontFamily: 'Impact, Arial Black, sans-serif',
                              textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                            }}
                          >
                            ADARSH
                          </span>
                          <Heart className="w-4 h-4 text-red-400" fill="currentColor" />
                          <span
                            className="text-4xl font-black tracking-tighter"
                            style={{
                              fontFamily: 'Impact, Arial Black, sans-serif',
                              textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                            }}
                          >
                            DEVIKA
                          </span>
                        </>
                      )}

                      {copy.isRight && (
                        <>
                          <span
                            className="text-4xl font-black tracking-tighter"
                            style={{
                              fontFamily: 'Impact, Arial Black, sans-serif',
                              textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                            }}
                          >
                            DEVIKA
                          </span>
                          <Heart className="w-4 h-4 text-red-400" fill="currentColor" />
                          <span
                            className="text-4xl font-black tracking-tighter"
                            style={{
                              fontFamily: 'Impact, Arial Black, sans-serif',
                              textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                            }}
                          >
                            ADARSH
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Date - Vertical Text */}
              <div className="absolute left-1/2 top-24 transform -translate-x-1/2 md:left-4 md:top-1/2 md:translate-x-0 md:-translate-y-1/2 z-30">
                <div
                  className="text-2xl font-mono tracking-widest whitespace-nowrap"
                  style={{
                    textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                  }}
                >
                  01.12.2024
                </div>
              </div>

              {/* Interactive Mood Changer - SMALLER SIZE */}
              <div className="absolute bottom-32 left-8 w-64">
                <button
                  onClick={handleMoodChange}
                  className="w-full flex items-center gap-3 hover:bg-white/10 transition-all duration-300 rounded-lg p-3 border border-white/20 hover:border-white/40 backdrop-blur-sm"
                >
                  <MoodIcon className="w-8 h-8 animate-pulse" />
                  <div className="text-left">
                    <div className="text-xs opacity-60">CLICK TO CHANGE MOOD</div>
                    <div className="text-lg font-bold">{currentMoodData.name}</div>
                  </div>
                </button>
              </div>

              {/* Smaller Music Icon */}
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  {isPlaying ? (
                    <Music className="w-5 h-5 animate-bounce" />
                  ) : (
                    <VolumeX className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Simple Decorative Element */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
              </div>

              {/* Kerala Reference */}
              <div className="absolute bottom-8 right-8 text-right">
                <div className="text-sm opacity-60">NJ CONVENTION CENTER</div>
                <div className="text-lg">BHARANIKAVU</div>
              </div>

            </div>
          </div>
        </section>

        {/* Wedding Photos Section - MAIN FOCUS */}
        <section className="min-h-screen p-6 relative">
          <div className="max-w-7xl mx-auto">

            {/* Section Title - Deconstructed */}
            <div className="mb-32 relative z-40">
              <div className="flex items-center gap-8 mb-8">
                <div className="text-6xl font-black -mt-4" style={{ fontFamily: 'Arial, sans-serif' }}>MOMENTS</div>
                <div className="flex-1 h-px bg-gradient-to-r from-white to-transparent"></div>
              </div>
              <div className="text-right text-4xl font-light opacity-60">captured in time</div>
            </div>

            {/* Chaotic Photo Grid - Responsive */}
            <div className="relative h-screen">
              {weddingImages.map((image, index) => {
                const desktopPositions = [
                  { top: '35%', left: '5%', width: '25%', rotation: -5 },
                  { top: '45%', right: '10%', width: '30%', rotation: 8 },
                  { bottom: '40%', left: '15%', width: '35%', rotation: -12 },
                  { top: '60%', right: '5%', width: '28%', rotation: 15 },
                  { bottom: '10%', left: '40%', width: '32%', rotation: -8 }
                ];

                const mobilePositions = [
                  { top: '5%', left: '5%', width: '60%', rotation: -5 },
                  { top: '20%', right: '5%', width: '65%', rotation: 5 },
                  { top: '40%', left: '10%', width: '60%', rotation: -3 },
                  { top: '60%', right: '10%', width: '65%', rotation: 4 },
                  { top: '80%', left: '5%', width: '60%', rotation: -2 }
                ];

                const pos = isMobile ? mobilePositions[index] : desktopPositions[index];

                return (
                  <div
                    key={index}
                    className="absolute cursor-pointer group transition-all duration-700 hover:z-30"
                    style={{
                      ...pos,
                      transform: `rotate(${pos.rotation + (mousePos.x - window.innerWidth / 2) * 0.01}deg) scale(${1 + Math.sin(scrollY * 0.01 + index) * 0.1})`,
                    }}
                  >
                    <div className="relative overflow-hidden rounded-lg shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                      <img
                        src={image}
                        alt={`Memory ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 text-white">
                          <div className="text-sm font-mono">#{index + 1}</div>
                          <div className="text-xs opacity-80">01.12.2024</div>
                        </div>
                      </div>

                      {/* Glitch Effect on Hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-200">
                        <div className="absolute inset-0 bg-red-500 mix-blend-multiply animate-pulse"></div>
                        <div className="absolute inset-0 bg-blue-500 mix-blend-multiply animate-pulse" style={{ animationDelay: '100ms' }}></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stylish Love Journey Carousel */}
        <section className="py-32 px-2 md:px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">

            {/* Elegant Title */}
            <div className="text-center mb-20">
              <div className="flex items-center justify-center gap-8 mb-8">
                <div className="w-16 h-px bg-gradient-to-r from-transparent to-pink-400"></div>
                <div className="text-3xl font-light tracking-[0.3em] opacity-80">BEFORE THE VOWS</div>
                <div className="w-16 h-px bg-gradient-to-l from-transparent to-pink-400"></div>
              </div>
              <div className="text-sm font-mono opacity-40">teenage dreams • growing love • forever promises</div>
            </div>

            {/* Interactive Card Carousel */}
            <div
              className={isMobile ? "relative h-[500px] w-full flex justify-center items-center" : "relative flex items-center justify-center gap-4 px-10"}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {loveJourneyImages.map((image, index) => {
                const isActive = index === activeCard;
                const isPrev = index === (activeCard - 1 + loveJourneyImages.length) % loveJourneyImages.length;
                const isNext = index === (activeCard + 1) % loveJourneyImages.length;

                let cardStyle: React.CSSProperties = {};
                let cardClass = "transition-all duration-700 cursor-pointer";

                if (isMobile) {
                  // MOBILE STACK LAYOUT
                  cardClass += " absolute"; // Absolute positioning for stack

                  if (isActive) {
                    cardStyle = {
                      zIndex: 10,
                      opacity: 1,
                      transform: 'scale(1) translateY(0)',
                    };
                    cardClass += " shadow-2xl";
                  } else if (isNext) {
                    cardStyle = {
                      zIndex: 5,
                      opacity: 0.6,
                      transform: 'scale(0.9) translateY(20px)', // Peek from behind
                    };
                  } else if (isPrev) {
                    cardStyle = {
                      zIndex: 0,
                      opacity: 0,
                      transform: 'scale(0.8) translateX(-100%) rotate(-10deg)', // Fly out
                      pointerEvents: 'none'
                    };
                  } else {
                    cardStyle = {
                      zIndex: -1,
                      opacity: 0,
                      transform: 'scale(0.8)',
                      pointerEvents: 'none'
                    };
                  }
                } else {
                  // DESKTOP 3D LAYOUT
                  if (isActive) {
                    cardStyle = {
                      transform: `scale(1.1) translateY(-20px) rotateY(0deg)`,
                      zIndex: 10,
                      opacity: 1
                    };
                    cardClass += " shadow-2xl";
                  } else if (isPrev) {
                    cardStyle = {
                      transform: `scale(0.85) translateY(10px) rotateY(25deg) translateX(30px)`,
                      zIndex: 5,
                      opacity: 0.7
                    };
                  } else if (isNext) {
                    cardStyle = {
                      transform: `scale(0.85) translateY(10px) rotateY(-25deg) translateX(-30px)`,
                      zIndex: 5,
                      opacity: 0.7
                    };
                  } else {
                    cardStyle = {
                      transform: `scale(0.7) translateY(20px)`,
                      zIndex: 1,
                      opacity: 0.3
                    };
                  }
                }

                return (
                  <div
                    key={index}
                    className={cardClass}
                    style={cardStyle}
                    onClick={() => handleCardClick(index)}
                  >
                    <div className="relative w-72 h-96 md:w-80 md:h-96 group">
                      {/* Main Card */}
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-3xl backdrop-blur-sm border border-white/20"></div>

                      {/* Image Container */}
                      <div className="relative p-6 h-full flex flex-col">
                        <div className="flex-1 overflow-hidden rounded-2xl mb-4">
                          <img
                            src={image.src}
                            alt={`Love Journey ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>

                        {/* Card Content */}
                        <div className="flex justify-center pt-2">
                          <image.icon className="w-8 h-8 text-pink-300 opacity-80" />
                        </div>
                      </div>

                      {/* Glow Effect for Active Card */}
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-400/30 to-purple-600/30 rounded-3xl blur-xl -z-10 animate-pulse"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center gap-3 mt-12">
              {loveJourneyImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleCardClick(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeCard
                    ? 'bg-pink-400 scale-125'
                    : 'bg-white/30 hover:bg-white/50'
                    }`}
                />
              ))}
            </div>

            {/* Floating Background Elements */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '000ms' }}></div>
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2000ms' }}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4000ms' }}></div>
          </div>
        </section>

        {/* Abstract Story Section */}
        <section className="min-h-screen p-6 relative flex items-center">
          <div className="max-w-4xl mx-auto text-center">

            {/* Animated Text Reveal */}
            <div className="mb-16">
              <div
                className="text-8xl font-black mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400"
                style={{
                  transform: `translateY(${Math.sin(scrollY * 0.005) * 20}px)`,
                  filter: `hue-rotate(${scrollY * 0.5}deg)`
                }}
              >
                LOVE
              </div>
              <div className="text-2xl font-light tracking-[0.5em] opacity-60">
                IS NOT JUST A FEELING
              </div>
            </div>

            {/* Interactive Story Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                { title: "BEFORE", text: "Two separate stories", image: "/before.png" },
                { title: "DURING", text: "One sacred moment", image: "/traditional.png" },
                { title: "AFTER", text: "Infinite possibilities", image: "/after.png" }
              ].map((block, index) => {
                return (
                  <div
                    key={index}
                    className="group cursor-pointer"
                    style={{
                      transform: `translateY(${Math.sin(scrollY * 0.01 + index) * 10}px)`,
                      animationDelay: `${index * 200}ms`
                    }}
                  >
                    <div className="border border-white/20 rounded-lg p-8 hover:border-white/60 transition-all duration-500 hover:bg-white/5 backdrop-blur-sm">
                      <img
                        src={block.image}
                        alt={block.title}
                        className="w-20 h-20 mx-auto mb-4 object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="text-xl font-bold mb-2">{block.title}</div>
                      <div className="text-sm opacity-60">{block.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Poetic Text */}
            <p className="text-xl leading-relaxed font-light mb-8">
              In the land where spices dance with monsoon winds, where coconut palms whisper ancient secrets,
              two souls found their rhythm in the cosmic dance of existence.
            </p>
            <div className="text-sm font-mono opacity-40 tracking-widest">
              KERALA • DECEMBER • 2024 • FOREVER
            </div>
          </div>
        </section>

        {/* Simplified Footer */}
        <footer className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-12 gap-4 items-end">

              <div className="col-span-8">
                <div className="text-6xl font-black opacity-10">THE END?</div>
                <div className="text-2xl font-light">No, just the beginning.</div>
              </div>

              <div className="col-span-4 text-right">
                <div className="text-xs font-mono opacity-40">
                  {new Date().getFullYear()} • MEMORIES ETERNAL
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div >
    </div >
  );
}

export default App;
