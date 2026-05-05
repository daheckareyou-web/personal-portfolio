import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "./lib/supabase";
import "./App.css";

function App() {
  // --- SYSTEM TRAY TIME STATE (Moved inside the App component) ---
  const [sysTime, setSysTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setSysTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time and date for Windows 11 style
  const timeString = sysTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateString = sysTime.toLocaleDateString();

  const [scrollWidth, setScrollWidth] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // NEW: State for the dynamic stats card
  const [activeStatsView, setActiveStatsView] = useState("stats");
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [activeCarouselView, setActiveCarouselView] = useState("sunsets");
  const sunsetImages = [
    "/sunset.png",
    "/banner.png",
    "/profile.png",
    "/profile1.png",
  ];
  const foodImages = ["/food2.png", "/pos.png", "/sonata.png", "/akatsuki.png"];
  const catImages = [
    "/pet.png",
    "/profile1.png",
    "/akatsuki.png",
    "/banner.png",
  ];
  const animeImages = ["/anime.png", "/banner.png", "/bns.png", "/pos.png"];

  const scrollSectionRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const mainContainerRef = useRef(null);
  const visitCounted = useRef(false); // Prevents StrictMode double-counting

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // --- THEME STATE FIX ---
  // Initialize from localStorage so it doesn't flash the wrong theme on refresh
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : false; // Defaults to false (light mode)
  });

  // useLayoutEffect runs synchronously BEFORE the browser paints
  useLayoutEffect(() => {
    document.body.classList.toggle("light-mode", !darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    
    // If you added <body class="preload"> to your index.html, this removes it safely
    const timeout = setTimeout(() => {
      document.body.classList.remove('preload');
    }, 50);
    return () => clearTimeout(timeout);
  }, [darkMode]);

  // Admin Messages
  const [messages, setMessages] = useState([]);
  const [showMessages, setShowMessages] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  // Fetch messages from Supabase
  useEffect(() => {
    if (!supabase) return;
    
    const fetchMessages = async () => {
      try {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setMessages(data || []);
      } catch (err) {
        console.error('Error fetching messages:', err);
      }
    };

    fetchMessages();
  }, []);

  // Music Player State
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const songs = [
    { title: "Remember Me", artist: "Renz Verano", src: "/music1.mp3", cover: "/rememberme.png" },
    { title: "Stigmatized", artist: "The Calling", src: "/Stigmatized.mp3", cover: "/Stigmatized.png" },
    { title: "Take Me To Church", artist: "Hozier", src: "/Take_Me_To_Church.mp3", cover: "/hozier.jpg" },
    { title: "The Drug In Me Is You", artist: "Falling In Reverse", src: "/The_Drug_In_Me_Is_You.mp3", cover: "/fallinginreverse.jpg" },
    { title: "This Love", artist: "Maroon 5", src: "/This_Love.mp3", cover: "/maroon5.jpg" },
    { title: "Thnks fr th Mmrs", artist: "Fall Out Boy", src: "/Thnks_fr_th_Mmrs.mp3", cover: "/fall-out-boy-a23t9jwqsxhrvuxb.jpg" },
    { title: "Tongue Tied", artist: "Faber Drive", src: "/Tongue_Tied.mp3", cover: "/grouplove.jpg" },
    { title: "Toxicity", artist: "System of a Down", src: "/Toxicity.mp3", cover: "/systemofadown.jpg" },
    { title: "Welcome to the Black Parade", artist: "My Chemical Romance", src: "/Welcome_to_the_Black_Parade.mp3", cover: "/Welcome_to_the_Black_Parade.png" },
  ];
  const [currentTrack, setCurrentTrack] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visitCount, setVisitCount] = useState(0);

  // --- DATA ---
  const webProjects = [
    {
      title: "POS System ni Librong James",
      desc: "Specialized POS for Car Accessories management.",
      image: "/pos.png",
      link: "https://pos.bns-santacruz.com",
      tags: ["Laravel", "PHP", "HTML", "CSS", "JavaScript", "SQL"],
    },
    {
      title: "Malnutrition Profiling and Monitoring System",
      desc: "A web and mobile platform for Barangay Nutrition Scholars of Sta. Cruz.",
      image: "/bns.png",
      link: "https://bns-santacruz.com",
      tags: ["Laravel", "Flutter", "Dart", "SQLite", "SQL"],
    },
    {
      title: "Inventory Management System",
      desc: "Real-time inventory tracking and management for Goldtown.",
      image: "/goldtown.png",
      link: "https://inventory-goldtown.onrender.com",
      tags: ["Laravel", "PHP", "HTML", "CSS", "SQL", "Supabase", "Render"],
    },
    {
      title: "Manga Reader Platform",
      desc: "Online manga reading platform with modern UI.",
      image: "/manga.png",
      link: "https://manga.bns-santacruz.com",
      tags: ["Laravel", "PHP", "HTML", "CSS", "JavaScript", "SQL"],
    },
    {
      title: "Codeos",
      desc: "A web application built with React JS.",
      image: "/codeos.png",
      link: "https://codeos-eight.vercel.app",
      tags: ["React", "JavaScript", "HTML", "CSS"],
    },
  ];

  const creativeWorks = [
    {
      title: "Branding & Layout Design",
      desc: "Professional layouts and business stationary designed in Photoshop.",
      image: "/banner.png",
      tags: ["Photoshop", "Word"],
    },
    {
      title: "Graphic Manipulation",
      desc: "Advanced photo editing and digital art compositions.",
      image: "/propesiya.png",
      tags: ["Photoshop"],
    },
  ];

  const certificates = [
    { title: "Certificate 1", image: "/cert1.png" },
    { title: "Certificate 2", image: "/cert2.png" },
    { title: "Certificate 3", image: "/cert3.png" },
    { title: "Certificate 4", image: "/cert4.png" },
    { title: "Certificate 5", image: "/cert5.png" },
  ];

  // --- TYPING ANIMATION ---
  const [roleText, setRoleText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = [
    "Full-Stack Developer",
    "UI/UX Designer",
    "Hardware Specialist",
    "Mobile App Developer",
  ];

  useEffect(() => {
    const currentFullRole = roles[roleIndex];
    const handleTyping = () => {
      if (!isDeleting) {
        const nextText = currentFullRole.slice(0, roleText.length + 1);
        setRoleText(nextText);
        if (nextText === currentFullRole)
          setTimeout(() => setIsDeleting(true), 2000);
      } else {
        const nextText = currentFullRole.slice(0, roleText.length - 1);
        setRoleText(nextText);
        if (nextText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };
    const timer = setTimeout(handleTyping, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex]);

  // Visit Counter - using Supabase
  useEffect(() => {
    const trackVisit = async () => {
      try {
        // Get current count
        const { data, error } = await supabase
          .from('site_stats')
          .select('visit_count')
          .eq('id', 1)
          .single();

        if (error) throw error;

        const newCount = (data?.visit_count || 0) + 1;

        // Update count
        const { error: updateError } = await supabase
          .from('site_stats')
          .update({ visit_count: newCount, updated_at: new Date() })
          .eq('id', 1);

        if (updateError) throw updateError;

        setVisitCount(newCount);
      } catch (err) {
        console.error('Error tracking visit:', err);
        // Fallback to localStorage
        const currentVisits = localStorage.getItem("siteVisits");
        const newVisits = currentVisits ? parseInt(currentVisits) + 1 : 1;
        localStorage.setItem("siteVisits", newVisits);
        setVisitCount(newVisits);
      }
    };

    if (!visitCounted.current) {
      trackVisit();
      visitCounted.current = true;
    }
  }, []);

  // Handle Scroll Events (Horizontal on desktop, Vertical on mobile)
  const handleScroll = (e) => {
    const container = e.target;
    const isVert = isMobile;

    const scrollPos = isVert ? container.scrollTop : container.scrollLeft;
    const totalSize = isVert
      ? container.scrollHeight - container.clientHeight
      : container.scrollWidth - container.clientWidth;

    const progress = totalSize > 0 ? (scrollPos / totalSize) * 100 : 0;
    setScrollWidth(progress);
    setShowScrollTop(scrollPos > 500);

    const sections = [
      "home",
      "about",
      "works",
      "creative",
      "certificates",
      "contact",
    ];
    for (const section of sections) {
      const el = document.getElementById(section);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (isVert) {
          if (
            rect.top >= -window.innerHeight / 2 &&
            rect.top < window.innerHeight / 2
          ) {
            setActiveSection(section);
            break;
          }
        } else {
          if (
            rect.left >= -window.innerWidth / 2 &&
            rect.left < window.innerWidth / 2
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    }

    const reveals = document.querySelectorAll(".reveal-section");
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const check = isVert
        ? rect.top < window.innerHeight - 150
        : rect.left < window.innerWidth - 150;
      if (check) el.classList.add("active");
    });
  };

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % certificates.length);
    }, 3000);

    return () => {
      clearInterval(slideInterval);
    };
  }, []);

  // Audio player event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const updateTime = () => setCurrentTime(audio.currentTime);
      const updateDuration = () => setDuration(audio.duration);
      const handleEnded = () => {
        setIsPlaying(false);
        // Auto-play next track
        setCurrentTrack((prev) => (prev + 1) % songs.length);
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play();
            setIsPlaying(true);
          }
        }, 100);
      };

      audio.addEventListener("timeupdate", updateTime);
      audio.addEventListener("loadedmetadata", updateDuration);
      audio.addEventListener("ended", handleEnded);

      return () => {
        audio.removeEventListener("timeupdate", updateTime);
        audio.removeEventListener("loadedmetadata", updateDuration);
        audio.removeEventListener("ended", handleEnded);
      };
    }
  }, [currentTrack]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el && mainContainerRef.current) {
      if (isMobile) {
        mainContainerRef.current.scrollTo({
          top: el.offsetTop,
          behavior: "smooth",
        });
      } else {
        mainContainerRef.current.scrollTo({
          left: el.offsetLeft,
          behavior: "smooth",
        });
      }
    }
    setActiveSection(sectionId);
  };

  return (
    <div
      className="portfolio-wrapper"
      style={{
        overflow: "hidden",
        height: "100vh",
        width: "100vw",
        background: "var(--win-bg)",
      }}
    >
      {/* CSS For Bento Cards Hover Effects & Insta Card Animation */}
      <style>{`
         .bento-card {
           background: var(--win-surface);
           border-radius: 24px;
           box-shadow: 0 4px 15px rgba(0,0,0,0.04);
           transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
           position: relative;
           overflow: hidden;
         }
         .hover-animate:hover {
           transform: translateY(-8px);
           box-shadow: 0 15px 35px rgba(0,0,0,0.1);
         }
         .bento-icon-top-right {
           position: absolute;
           top: 20px;
           right: 20px;
           width: 45px;
           height: 45px;
           border-radius: 12px;
           display: flex;
           align-items: center;
           justify-content: center;
           font-size: 1.4rem;
         }
         .bento-button {
           width: 100%;
           padding: 12px;
           border-radius: 50px;
           border: 1px solid var(--win-border);
           background: transparent;
           font-weight: 600;
           color: var(--win-text);
           cursor: pointer;
           transition: background 0.2s, color 0.2s, transform 0.2s ease, opacity 0.2s ease;
         }
         .hover-animate-btn:hover {
           background: var(--win-text);
           color: var(--win-surface);
           transform: scale(1.03);
           opacity: 0.9;
         }
         .player-controls i {
           color: var(--win-text-secondary);
           cursor: pointer;
           transition: color 0.2s, transform 0.2s;
         }
         .player-controls i.hover-icon:hover {
           color: var(--win-blue) !important;
           transform: scale(1.1);
         }

         /* --- Instagram Card Hover Effects (Expanding Ripple) --- */
         .insta-card {
           position: relative;
           overflow: hidden;
           background-color: var(--win-surface);
         }
        .insta-card > * {
          position: relative;
          z-index: 1; 
        }
        .insta-card::before {
          content: "";
          position: absolute;
          top: 24px;   
          right: 24px; 
          width: 40px; 
          height: 40px;
          background-color: #E1306C; 
          border-radius: 50%; 
          transform: scale(0); 
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1); 
          z-index: 0; 
        }
        .insta-card:hover::before {
          transform: scale(35); 
        }
        .insta-card h3, .insta-card p, .insta-card span, .insta-card .insta-icon, .insta-card .insta-btn {
          transition: all 0.4s ease !important;
        }
        .insta-card:hover .insta-text-main,
        .insta-card:hover .insta-text-sub,
        .insta-card:hover .insta-text-body,
        .insta-card:hover .insta-highlight {
          color: #ffffff !important;
        }
        .insta-card:hover .insta-icon {
          background-color: transparent !important;
          font-size: 1.6rem !important; 
        }
        .insta-card:hover .insta-btn {
          background-color: transparent !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.5) !important;
        }
      `}</style>

      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={songs[currentTrack].src} preload="metadata" />

      <div
        className="scroll-progress-line"
        style={{
          transform: `scaleX(${scrollWidth / 100})`,
          transformOrigin: "left",
          zIndex: 1000,
        }}
      ></div>

      {selectedImage && (
        <div
          className="cert-modal fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div className="modal-content scale-up">
            <img src={selectedImage} alt="Preview" />
          </div>
        </div>
      )}

      <button
        className={`scroll-up-btn ${showScrollTop ? "pop" : ""}`}
        onClick={() => {
          if (mainContainerRef.current) {
            if (isMobile) {
              mainContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              mainContainerRef.current.scrollTo({
                left: 0,
                behavior: "smooth",
              });
            }
          }
        }}
        title="Go to Start"
      >
        <i className={`fas ${isMobile ? "fa-arrow-up" : "fa-arrow-left"}`}></i>
      </button>

      {/* MAIN CONTAINER - Horizontal on desktop, Vertical on mobile */}
      <main
        ref={mainContainerRef}
        onScroll={handleScroll}
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          overflowX: isMobile ? "hidden" : "auto",
          overflowY: isMobile ? "auto" : "hidden",
          width: "100vw",
          height: "100vh",
          scrollSnapType: isMobile ? "y mandatory" : "x mandatory",
          scrollBehavior: "smooth",
        }}
      >
        {/* HERO SECTION */}
        <section
          id="home"
          className="reveal-section active"
          style={{
            minWidth: "100vw",
            height: "100vh",
            scrollSnapAlign: "start",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          {/* Flipped the grid columns: 0.9fr for the 4-grid (left), 1.1fr for the details (right) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.9fr 1.1fr",
              gap: "24px",
              width: "100%",
              maxWidth: "1200px",
              height: "80vh",
            }}
          >
            {/* LEFT COLUMN - 2x2 BENTO GRID (Picture & Others) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "1fr 1fr",
                gap: "24px",
              }}
            >
              {/* TOP LEFT (1) - PHOTO CARD */}
              {/* TOP LEFT (1) - PHOTO CARD (Instagram Post Style) */}
              <div
                className="bento-card hover-animate"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "var(--win-surface)",
                  overflow: "hidden",
                }}
              >
                {/* 1. Header (Profile Pic & Name) */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    {/* Instagram Story Gradient Ring */}
                    <div
                      style={{
                        padding: "2px",
                        background:
                          "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                        borderRadius: "50%",
                        display: "flex",
                      }}
                    >
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          backgroundImage: "url(/profile.png)", // Tiny profile pic
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          border: "2px solid var(--win-surface)",
                        }}
                      ></div>
                    </div>
                    <span
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        color: "var(--win-text)",
                      }}
                    >
                      laxsauce_
                    </span>
                  </div>
                  <i
                    className="fas fa-ellipsis-v"
                    style={{
                      color: "var(--win-text)",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                    }}
                  ></i>
                </div>

                {/* 2. Main Square Image */}
                <div
                  style={{
                    flex: 1, // Automatically fills the middle space
                    width: "100%",
                    backgroundImage: "url(/profile.png)", // Replace with your main photo
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundColor: "var(--win-bg)",
                  }}
                ></div>

                {/* 3. Action Bar (Like, Comment, Share, Save) */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      fontSize: "1.3rem",
                      color: "var(--win-text)",
                    }}
                  >
                    {/* Heart icon with a fun red hover effect */}
                    <i
                      className="far fa-heart"
                      style={{ cursor: "pointer", transition: "color 0.2s" }}
                      onMouseEnter={(e) => {
                        e.target.className = "fas fa-heart";
                        e.target.style.color = "#ed4956";
                      }}
                      onMouseLeave={(e) => {
                        e.target.className = "far fa-heart";
                        e.target.style.color = "var(--win-text)";
                      }}
                    ></i>
                    <i
                      className="far fa-comment"
                      style={{ cursor: "pointer" }}
                    ></i>
                    <i
                      className="far fa-paper-plane"
                      style={{ cursor: "pointer" }}
                    ></i>
                  </div>
                  <i
                    className="far fa-bookmark"
                    style={{
                      fontSize: "1.3rem",
                      color: "var(--win-text)",
                      cursor: "pointer",
                    }}
                  ></i>
                </div>
              </div>

              {/* TOP RIGHT (2) - PROFILE CARD */}
              <div
                className="bento-card hover-animate insta-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* TOP HEADER: Name and Icon aligned */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div>
                    <h3
                      className="insta-text-main"
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        color: "var(--win-text)",
                        margin: "0 0 4px 0",
                      }}
                    ></h3>
                    <p
                      className="insta-text-sub"
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--win-text-secondary)",
                        margin: 0,
                      }}
                    >
                      @laxsauce_
                    </p>
                  </div>

                  <div
                    className="insta-icon"
                    style={{
                      background: "#E1306C",
                      color: "#fff",
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.2rem",
                    }}
                  >
                    <i className="fab fa-instagram"></i>
                  </div>
                </div>

                {/* BODY TEXT */}
                <p
                  className="insta-text-body"
                  style={{
                    fontSize: "1rem",
                    color: "var(--win-text)",
                    lineHeight: "1.5",
                    margin: "16px 0",
                  }}
                >
                  <span
                    className="insta-highlight"
                    style={{ color: "#E1306C" }}
                  >
                    @coding
                  </span>{" "}
                  full-stack applications <br />
                  <span
                    className="insta-highlight"
                    style={{ color: "#E1306C" }}
                  >
                    @designing
                  </span>{" "}
                  user-centric layouts <br />
                  <span
                    className="insta-highlight"
                    style={{ color: "#E1306C" }}
                  >
                    @fixing
                  </span>{" "}
                  IT infrastructure
                </p>
                {/* BUTTON */}
                <button
                  className="bento-button hover-animate-btn insta-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(
                      "https://www.instagram.com/laxsauce_/",
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                >
                  View profile
                </button>
              </div>

              {/* BOTTOM LEFT (3) - MUSIC PLAYER */}
              {/* BOTTOM LEFT (3) - MUSIC PLAYER */}
              <div
                className="bento-card hover-animate music-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  className="bento-icon-top-right music-icon-bg"
                  style={{ background: "#1DB954", color: "#fff" }}
                >
                  <i className="fab fa-spotify"></i>
                </div>

                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "12px",
                    backgroundImage: `url(${songs[currentTrack].cover})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  }}
                ></div>
                <div style={{ marginTop: "16px" }}>
                  <h3
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--win-text)",
                      margin: "0 0 2px 0",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {songs[currentTrack].title}
                  </h3>

                  <div
                    style={{
                      color: "var(--win-text)",
                      fontWeight: 500,
                      fontSize: "0.85rem",
                      marginBottom: "4px",
                    }}
                  >
                    <span>{songs[currentTrack].artist}</span>
                  </div>

                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--win-text-secondary)",
                      margin: 0,
                    }}
                  >
                    {isPlaying ? "Now Playing" : "Paused"}
                  </p>
                </div>

                {/* Progress Bar */}
                <div style={{ margin: "12px 0" }}>
                  <div
                    className="progress-track"
                    style={{
                      width: "100%",
                      height: "4px",
                      background: "var(--win-border)",
                      borderRadius: "2px",
                      cursor: "pointer",
                    }}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const percent = x / rect.width;
                      if (audioRef.current && duration) {
                        audioRef.current.currentTime = percent * duration;
                      }
                    }}
                  >
                    <div
                      className="progress-fill"
                      style={{
                        width: `${duration ? (currentTime / duration) * 100 : 0}%`,
                        height: "100%",
                        background: "#FF3366",
                        borderRadius: "2px",
                        transition: "width 0.1s",
                      }}
                    ></div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.7rem",
                      color: "var(--win-text-secondary)",
                      marginTop: "4px",
                    }}
                  >
                    <span>
                      {Math.floor(currentTime / 60)}:
                      {Math.floor(currentTime % 60)
                        .toString()
                        .padStart(2, "0")}
                    </span>
                    <span>
                      {Math.floor(duration / 60)}:
                      {Math.floor(duration % 60)
                        .toString()
                        .padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div
                  className="player-controls"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "20px",
                    alignItems: "center",
                    padding: "10px 16px",
                    background: "var(--win-gray-100)",
                    borderRadius: "50px",
                    marginTop: "8px",
                  }}
                >
                  <i
                    className="fas fa-backward hover-icon"
                    style={{ color: "var(--win-text-secondary)" }}
                    onClick={() => {
                      setCurrentTrack((prev) => (prev - 1 + songs.length) % songs.length);
                      setIsPlaying(false);
                      setTimeout(() => {
                        if (audioRef.current) {
                          audioRef.current.play();
                          setIsPlaying(true);
                        }
                      }, 100);
                    }}
                  ></i>
                  <i
                    className={`fas ${isPlaying ? "fa-pause" : "fa-play"} hover-icon`}
                    style={{ fontSize: "1.2rem", color: "var(--win-text)" }}
                    onClick={() => {
                      if (audioRef.current) {
                        if (isPlaying) {
                          audioRef.current.pause();
                        } else {
                          audioRef.current.play();
                        }
                        setIsPlaying(!isPlaying);
                      }
                    }}
                  ></i>
                  <i
                    className="fas fa-forward hover-icon"
                    style={{ color: "var(--win-text-secondary)" }}
                    onClick={() => {
                      setCurrentTrack((prev) => (prev + 1) % songs.length);
                      setIsPlaying(false);
                      setTimeout(() => {
                        if (audioRef.current) {
                          audioRef.current.play();
                          setIsPlaying(true);
                        }
                      }, 100);
                    }}
                  ></i>
                </div>
              </div>
              {/* BOTTOM RIGHT (4) - DYNAMIC STATS & TECH CARD */}
              <div
                className="bento-card hover-animate stats-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Changed top right icon background to gray */}
                <div
                  className="bento-icon-top-right stats-icon-bg"
                  style={{
                    background: "var(--win-gray-400)",
                    color: "var(--win-surface)",
                  }}
                >
                  <i className="fas fa-code"></i>
                </div>

                {/* DYNAMIC 80x80 BOX */}
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "12px",
                    background:
                      activeStatsView === "stats"
                        ? "var(--win-text)"
                        : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow:
                      activeStatsView === "stats"
                        ? "0 4px 10px rgba(0,0,0,0.1)"
                        : "none",
                    overflow: "hidden",
                  }}
                >
                  {activeStatsView === "stats" && (
                    <div
                      style={{
                        textAlign: "center",
                        color: "var(--win-surface)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "2.2rem",
                          fontWeight: 900,
                          lineHeight: "1",
                        }}
                      >
                        {visitCount}
                      </span>
                      <div
                        style={{
                          fontSize: "0.55rem",
                          fontWeight: 700,
                          marginTop: "4px",
                          letterSpacing: "2px",
                          color: "#00E5FF",
                        }}
                      >
                        VISITS
                      </div>
                    </div>
                  )}

                  {activeStatsView === "html" && (
                    <i
                      className="fab fa-html5"
                      style={{ fontSize: "4rem", color: "#E34F26" }}
                    ></i>
                  )}

                  {activeStatsView === "css" && (
                    <i
                      className="fab fa-css3-alt"
                      style={{ fontSize: "4rem", color: "#1572B6" }}
                    ></i>
                  )}

                  {activeStatsView === "js" && (
                    <i
                      className="fab fa-js"
                      style={{ fontSize: "4rem", color: "#F7DF1E" }}
                    ></i>
                  )}

                  {activeStatsView === "php" && (
                    <i
                      className="fab fa-php"
                      style={{ fontSize: "4rem", color: "#777BB4" }}
                    ></i>
                  )}

                  {activeStatsView === "laravel" && (
                    <i
                      className="fab fa-laravel"
                      style={{ fontSize: "4rem", color: "#FF2D20" }}
                    ></i>
                  )}
                </div>

                {/* DYNAMIC TEXT INFO */}
                <div style={{ marginTop: "16px" }}>
                  {activeStatsView === "stats" && (
                    <>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "var(--win-text)",
                          margin: "0 0 4px 0",
                        }}
                      >
                        Portfolio Analytics
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--win-text-secondary)",
                          margin: 0,
                        }}
                      >
                        Total lifetime views
                      </p>
                    </>
                  )}
                  {activeStatsView === "html" && (
                    <>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "var(--win-text)",
                          margin: "0 0 4px 0",
                        }}
                      >
                        HTML5
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--win-text-secondary)",
                          margin: 0,
                        }}
                      >
                        Structure & Semantics
                      </p>
                    </>
                  )}
                  {activeStatsView === "css" && (
                    <>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "var(--win-text)",
                          margin: "0 0 4px 0",
                        }}
                      >
                        CSS3 / Tailwind
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--win-text-secondary)",
                          margin: 0,
                        }}
                      >
                        Styling & Animations
                      </p>
                    </>
                  )}
                  {activeStatsView === "js" && (
                    <>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "var(--win-text)",
                          margin: "0 0 4px 0",
                        }}
                      >
                        JavaScript
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--win-text-secondary)",
                          margin: 0,
                        }}
                      >
                        Interactive Logic
                      </p>
                    </>
                  )}
                  {activeStatsView === "php" && (
                    <>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "var(--win-text)",
                          margin: "0 0 4px 0",
                        }}
                      >
                        PHP
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--win-text-secondary)",
                          margin: 0,
                        }}
                      >
                        Backend processing
                      </p>
                    </>
                  )}
                  {activeStatsView === "laravel" && (
                    <>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          color: "var(--win-text)",
                          margin: "0 0 4px 0",
                        }}
                      >
                        Laravel
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--win-text-secondary)",
                          margin: 0,
                        }}
                      >
                        Framework architecture
                      </p>
                    </>
                  )}
                </div>

                {/* CLICKABLE NAVIGATION BUTTONS */}
                <div
                  className="player-controls"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 16px",
                    background: "var(--win-gray-100)",
                    borderRadius: "50px",
                    marginTop: "16px",
                  }}
                >
                  {/* Changed active state color to gray */}
                  <i
                    className="fas fa-eye hover-icon"
                    onClick={() => setActiveStatsView("stats")}
                    style={{
                      color:
                        activeStatsView === "stats"
                          ? "var(--win-text)"
                          : "var(--win-text-secondary)",
                    }}
                    title="Stats"
                  ></i>
                  <i
                    className="fab fa-html5 hover-icon"
                    onClick={() => setActiveStatsView("html")}
                    style={{
                      color:
                        activeStatsView === "html"
                          ? "#E34F26"
                          : "var(--win-text-secondary)",
                    }}
                    title="HTML"
                  ></i>
                  <i
                    className="fab fa-css3-alt hover-icon"
                    onClick={() => setActiveStatsView("css")}
                    style={{
                      color:
                        activeStatsView === "css"
                          ? "#1572B6"
                          : "var(--win-text-secondary)",
                    }}
                    title="CSS"
                  ></i>
                  <i
                    className="fab fa-js hover-icon"
                    onClick={() => setActiveStatsView("js")}
                    style={{
                      color:
                        activeStatsView === "js"
                          ? "#F7DF1E"
                          : "var(--win-text-secondary)",
                    }}
                    title="JavaScript"
                  ></i>
                  <i
                    className="fab fa-php hover-icon"
                    onClick={() => setActiveStatsView("php")}
                    style={{
                      color:
                        activeStatsView === "php"
                          ? "#777BB4"
                          : "var(--win-text-secondary)",
                    }}
                    title="PHP"
                  ></i>
                  <i
                    className="fab fa-laravel hover-icon"
                    onClick={() => setActiveStatsView("laravel")}
                    style={{
                      color:
                        activeStatsView === "laravel"
                          ? "#FF2D20"
                          : "var(--win-text-secondary)",
                    }}
                    title="Laravel"
                  ></i>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - ABOUT ME & SKILLS (Details) */}
            {/* RIGHT COLUMN - ABOUT ME & SKILLS (Browser Window Style) */}
            <div
              className="win-window hover-animate"
              style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                height: "100%", // Ensures it matches the height of the left grid
              }}
            >
              {/* 1. Browser Title Bar */}
              <div className="win-titlebar">
                <div className="win-titlebar-title">
                  <i
                    className="fab fa-chrome"
                    style={{ color: "var(--win-blue)" }}
                  ></i>{" "}
                  Developer Profile
                </div>
                <div className="win-titlebar-controls">
                  <button className="win-btn">
                    <i className="fas fa-minus"></i>
                  </button>
                  <button className="win-btn">
                    <i className="fas fa-expand"></i>
                  </button>
                  <button className="win-btn close">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>

              {/* 2. Browser Address Bar */}
              <div
                style={{
                  padding: "8px 12px",
                  background: "var(--win-gray-100)",
                  borderBottom: "1px solid var(--win-border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    color: "var(--win-text-secondary)",
                    fontSize: "0.9rem",
                  }}
                >
                  <i
                    className="fas fa-arrow-left"
                    style={{ cursor: "pointer" }}
                  ></i>
                  <i
                    className="fas fa-arrow-right"
                    style={{ cursor: "pointer", opacity: 0.3 }}
                  ></i>
                  <i className="fas fa-redo" style={{ cursor: "pointer" }}></i>
                </div>
                <div
                  style={{
                    flex: 1,
                    background: "var(--win-surface)",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    border: "1px solid var(--win-border)",
                    fontSize: "0.85rem",
                    color: "var(--win-text)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02)",
                  }}
                >
                  <i
                    className="fas fa-lock"
                    style={{ fontSize: "0.75rem", color: "var(--win-success)" }}
                  ></i>
                  <span>
                    https://https://portfolio-chopsuey.vercel.app/profile
                  </span>
                </div>
              </div>

              {/* 3. Browser Content Area (Your Details) */}
              <div
                className="win-body"
                style={{
                  padding: "40px",
                  display: "flex",
                  flexDirection: "column",
                  overflowY: "auto",
                  flex: 1,
                  background: "var(--win-surface)",
                }}
              >
                <h1
                  style={{
                    fontSize: "3rem",
                    fontWeight: 700,
                    color: "var(--win-text)",
                    marginBottom: "8px",
                    letterSpacing: "-1px",
                  }}
                >
                  Maximino Jr. Olbido
                </h1>
                <h2
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 500,
                    color: "var(--win-blue)",
                    marginBottom: "24px",
                  }}
                >
                  {roleText}
                  <span className="cursor" style={{ color: "var(--win-text)" }}>
                    |
                  </span>
                </h2>

                <div
                  style={{
                    fontSize: "1.05rem",
                    color: "var(--win-text-secondary)",
                    lineHeight: "1.7",
                    marginBottom: "32px",
                  }}
                >
                  <p>
                    I am a 4th-year student at Tagoloan Community College with a
                    strong drive for building seamless digital experiences. My
                    expertise bridges software development and hardware
                    infrastructure—ranging from crafting full-stack web
                    applications and interactive UIs to PC troubleshooting and
                    network configurations throughout the office.
                  </p>
                </div>

                <h3
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "var(--win-text-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: "16px",
                  }}
                >
                  My Arsenal
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginTop: "auto",
                  }}
                >
                  {[
                    "Laravel",
                    "PHP",
                    "Tailwind CSS",
                    "JavaScript",
                    "Flutter",
                    "Photoshop",
                    "Hardware Tech",
                    "Networking",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="skill-badge"
                      style={{
                        background: "var(--win-gray-100)",
                        padding: "8px 16px",
                        borderRadius: "12px",
                        fontSize: "0.85rem",
                        color: "var(--win-text)",
                        fontWeight: 600,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        {/* ABOUT ME SECTION */}
        <section
          id="about"
          className="reveal-section"
          style={{
            minWidth: "100vw",
            height: "100vh",
            scrollSnapAlign: "start",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "24px",
              width: "100%",
              maxWidth: "1200px",
              height: "80vh",
            }}
          >
            {/* LEFT COLUMN - TEXT CONTENT */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "20px 40px",
              }}
            >
              {/* LEFT COLUMN - TEXT CONTENT (Browser Window Style) */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="win-window hover-animate"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  height: "100%", // Match height of the grid
                }}
              >
                {/* 1. Browser Title Bar */}
                <div className="win-titlebar">
                  <div className="win-titlebar-title">
                    <i
                      className="fab fa-chrome"
                      style={{ color: "var(--win-blue)" }}
                    ></i>{" "}
                    About Me
                  </div>
                  <div className="win-titlebar-controls">
                    <button className="win-btn">
                      <i className="fas fa-minus"></i>
                    </button>
                    <button className="win-btn">
                      <i className="fas fa-expand"></i>
                    </button>
                    <button className="win-btn close">
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                </div>

                {/* 2. Browser Address Bar */}
                <div
                  style={{
                    padding: "8px 12px",
                    background: "var(--win-gray-100)",
                    borderBottom: "1px solid var(--win-border)",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      color: "var(--win-text-secondary)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <i
                      className="fas fa-arrow-left"
                      style={{ cursor: "pointer" }}
                    ></i>
                    <i
                      className="fas fa-arrow-right"
                      style={{ cursor: "pointer", opacity: 0.3 }}
                    ></i>
                    <i
                      className="fas fa-redo"
                      style={{ cursor: "pointer" }}
                    ></i>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background: "var(--win-surface)",
                      padding: "4px 12px",
                      borderRadius: "4px",
                      border: "1px solid var(--win-border)",
                      fontSize: "0.85rem",
                      color: "var(--win-text)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02)",
                    }}
                  >
                    <i
                      className="fas fa-lock"
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--win-success)",
                      }}
                    ></i>
                    <span>
                      https://https://portfolio-chopsuey.vercel.app/hobbies
                    </span>
                  </div>
                </div>

                {/* 3. Browser Content Area */}
                <div
                  className="win-body"
                  style={{
                    padding: "40px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    overflowY: "auto",
                    flex: 1,
                    background: "var(--win-surface)",
                  }}
                >
                  <p className="section-label" style={{ marginBottom: "12px" }}>
                    GET TO KNOW ME
                  </p>
                  <h2
                    className="section-title"
                    style={{ fontSize: "3rem", marginBottom: "20px" }}
                  >
                    My <span>Hobbies</span>
                  </h2>
                  <p
                    style={{
                      fontSize: "1.05rem",
                      color: "var(--win-text-secondary)",
                      lineHeight: "1.7",
                      marginBottom: "28px",
                    }}
                  >
                    When I'm not deep into coding, you'll usually find me
                    playing online games. Whether I'm grinding ranked
                    matchmaking, exploring massive open worlds, or just hanging
                    out with friends on Discord, I love immersing myself in
                    competitive and cooperative gaming universes to unwind after
                    a long day of development.
                  </p>

                  {/* Hobby Tags */}
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
                  >
                    {[
                      "Gaming",
                      "Basketball",
                      "Music",
                      "Photography",
                      "Travel",
                      "Coding",
                    ].map((hobby, idx) => (
                      <motion.span
                        key={hobby}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        style={{
                          background: "var(--win-gray-100)",
                          padding: "8px 18px",
                          borderRadius: "50px",
                          fontSize: "0.9rem",
                          fontWeight: 600,
                          color: "var(--win-text)",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                        }}
                      >
                        {hobby}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN - 2 TOP CARDS + 1 BOTTOM RECTANGLE */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "auto 1fr", // Let top cards size naturally, bottom card fills the rest
                gap: "20px",
                height: "100%",
                padding: "10px 0", // Give a tiny bit of breathing room inside the 80vh container
              }}
            >
              {/* TOP LEFT CARD - GAMING (Instagram hover) */}
              {/* TOP LEFT CARD - GAMING (Discord Video Style with Ripple Hover) */}
              {/* TOP LEFT CARD - DOTA 2 (Steam Light Theme w/ Status Dot) */}
              <motion.div
                className="bento-card hover-animate steam-card-light"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  backgroundColor: "var(--win-surface)",
                  border: "1px solid var(--win-border)",
                }}
              >
                {/* CSS specifically for the Steam Expanding Ripple Hover */}
                <style>{`
                   .steam-card-light {
                     position: relative;
                     overflow: hidden;
                   }
                   .steam-card-light > * {
                     position: relative;
                     z-index: 1;
                   }
                   .steam-card-light::before {
                     content: "";
                     position: absolute;
                     top: 24px;
                     right: 24px;
                     width: 40px;
                     height: 40px;
                     background-color: #2a475e; /* Steam Dark Navy for the hover ripple */
                     border-radius: 50%;
                     transform: scale(0);
                     transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
                     z-index: 0;
                   }
                   .steam-card-light:hover::before {
                     transform: scale(35);
                   }
                   /* Makes text turn white when hovered */
                   .steam-card-light:hover h3,
                   .steam-card-light:hover span,
                   .steam-card-light:hover i {
                     color: #ffffff !important;
                     transition: color 0.3s ease;
                   }
                 `}</style>

                {/* Activity Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "#90ba3c",
                      textTransform: "uppercase",
                      margin: 0,
                      letterSpacing: "0.5px",
                    }}
                  >
                    Currently In-Game
                  </h3>
                  {/* Changed Steam icon to Dark Blue */}
                  <i
                    className="fab fa-steam"
                    style={{ color: "#2a475e", fontSize: "1.2rem" }}
                  ></i>
                </div>

                {/* Game Info Row */}
                <div
                  style={{ display: "flex", gap: "16px", alignItems: "center" }}
                >
                  {/* Dota 2 Live Video Container */}
                  <div
                    style={{
                      position: "relative",
                      width: "65px",
                      height: "65px",
                      flexShrink: 0,
                    }}
                  >
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      src="queen.mp4"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "12px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                      }}
                    />
                    {/* Steam green circle status dot (Matches the Discord style) */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: "-4px",
                        right: "-4px",
                        width: "16px",
                        height: "16px",
                        backgroundColor: "#90ba3c", // Steam Green
                        borderRadius: "50%",
                        border: "3px solid var(--win-surface)", // White border to match background
                        zIndex: 2,
                      }}
                    ></div>
                  </div>

                  {/* Steam Text Layout */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "var(--win-text)",
                      }}
                    >
                      Dota 2
                    </span>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--win-text-secondary)",
                      }}
                    >
                      Competitive esports
                    </span>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--win-text-secondary)",
                      }}
                    >
                      Ranked Matchmaking
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* TOP RIGHT CARD - BASKETBALL (Instagram hover) */}
              {/* TOP RIGHT CARD - GENSHIN IMPACT (Discord Light Theme) */}
              <motion.div
                className="bento-card hover-animate discord-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  backgroundColor: "var(--win-surface)",
                  border: "1px solid var(--win-border)",
                }}
              >
                {/* CSS specifically for the Discord Expanding Ripple Hover */}
                <style>{`
                  .discord-card {
                    position: relative; 
                    overflow: hidden; 
                  }
                  .discord-card > * {
                    position: relative;
                    z-index: 1; 
                  }
                  .discord-card::before {
                    content: "";
                    position: absolute;
                    top: 24px;   
                    right: 24px; 
                    width: 40px; 
                    height: 40px;
                    background-color: #5865F2; /* Discord Blurple */
                    border-radius: 50%; 
                    transform: scale(0); 
                    transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1); 
                    z-index: 0; 
                  }
                  .discord-card:hover::before {
                    transform: scale(35); 
                  }
                  /* Makes text turn white when hovered */
                  .discord-card:hover h3, 
                  .discord-card:hover span, 
                  .discord-card:hover i {
                    color: #ffffff !important;
                    transition: color 0.3s ease;
                  }
                `}</style>

                {/* Activity Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "var(--win-text-secondary)",
                      textTransform: "uppercase",
                      margin: 0,
                      letterSpacing: "0.5px",
                    }}
                  >
                    Playing a game
                  </h3>
                  <i
                    className="fab fa-discord"
                    style={{ color: "#5865F2", fontSize: "1.2rem" }}
                  ></i>
                </div>

                {/* Game Info Row */}
                <div
                  style={{ display: "flex", gap: "16px", alignItems: "center" }}
                >
                  {/* Genshin Impact Video Container */}
                  <div
                    style={{
                      position: "relative",
                      width: "65px",
                      height: "65px",
                      flexShrink: 0,
                    }}
                  >
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      src="/yelan.mp4" /* Pointing to your Yelan video! */
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "12px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)", // Softened the shadow for light theme
                      }}
                    />
                    {/* Tiny green online status dot */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: "-4px",
                        right: "-4px",
                        width: "16px",
                        height: "16px",
                        backgroundColor: "#23A559",
                        borderRadius: "50%",
                        border: "3px solid var(--win-surface)", // Matches the new white background
                        zIndex: 2,
                      }}
                    ></div>
                  </div>

                  {/* Discord Text Layout */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "var(--win-text)",
                      }}
                    >
                      Genshin Impact
                    </span>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--win-text-secondary)",
                      }}
                    >
                      Action RPG
                    </span>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--win-text-secondary)",
                      }}
                    >
                      Playing as Yelan 🎲
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* BOTTOM RECTANGLE - CAROUSEL (Instagram Post Style) */}
              <motion.div
                className="bento-card hover-animate"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{
                  gridColumn: "1 / -1", // Spans both columns
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "var(--win-surface)",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* CSS for macOS-style carousel filters */}
                <style>{`
                  .carousel-filters {
                    display: flex;
                    justifyContent: center;
                    alignItems: center;
                    gap: 16px;
                    padding: 8px 12px;
                    background: transparent;
                    border-radius: 12px;
                    opacity: 0;
                    transform: translateX(-50%) translateY(10px);
                    transition: opacity 0.3s ease, transform 0.3s ease;
                    position: absolute;
                    bottom: 20px;
                    left: 50%;
                    z-index: 10;
                  }
                  .bento-card:hover .carousel-filters {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                  }
                  .carousel-filters button {
                    padding: 8px;
                    font-size: 1.5rem;
                    border: none;
                    borderRadius: 50%;
                    background: transparent;
                    color: white;
                    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
                    cursor: pointer;
                    transition: all 0.2s ease;
                    opacity: 0.9;
                    display: flex;
                    alignItems: center;
                    justifyContent-content: center;
                    width: 40px;
                    height: 40px;
                    position: relative;
                  }
                  .carousel-filters button:hover {
                    opacity: 1;
                    color: #ed4956;
                    background: rgba(255, 255, 255, 0.1);
                    transform: scale(1.15);
                  }
                  .carousel-filters button.active {
                    opacity: 1;
                    color: #ed4956;
                  }
                  .carousel-filters button::after {
    content: attr(data-tooltip);
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%) scale(0.8);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    white-space: nowrap; /* Fixed: standard CSS uses a hyphen */
    opacity: 0;
    transition: all 0.2s ease;
    pointer-events: none;
    
    /* Add these lines to control the font */
    font-size: 12px;           /* Adjust this value as needed */
    font-weight: 500;          /* Makes it a bit clearer on dark backgrounds */
    padding: 4px 8px;          /* Recommended: adds space around the text */
    border-radius: 4px;        /* Recommended: softens the corners */
}
                  .carousel-filters button:hover::after {
                    opacity: 1;
                    transform: translateX(-50%) scale(1);
                  }
                `}</style>
                {/* 1. Header (Profile Pic & Name) */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    {/* Instagram Story Gradient Ring */}
                    <div
                      style={{
                        padding: "2px",
                        background:
                          "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                        borderRadius: "50%",
                        display: "flex",
                      }}
                    >
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          backgroundImage: "url(/profile.png)",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          border: "2px solid var(--win-surface)",
                        }}
                      ></div>
                    </div>
                    <span
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        color: "var(--win-text)",
                      }}
                    >
                      laxsauce_
                    </span>
                  </div>
                  <i
                    className="fas fa-ellipsis-v"
                    style={{
                      color: "var(--win-text)",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                    }}
                  ></i>
                </div>

                {/* 2. Main Image (Dynamic Carousel) - Uses flex: 1 to auto-fit remaining height */}
                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    minHeight: "100px", // Ensures it doesn't collapse too much on small screens
                    position: "relative",
                    backgroundColor: "var(--win-bg)",
                  }}
                >
                  <motion.img
                    key={`${activeCarouselView}-${carouselIdx}`}
                    src={
                      activeCarouselView === "sunsets"
                        ? sunsetImages[carouselIdx]
                        : activeCarouselView === "food"
                          ? foodImages[carouselIdx]
                          : activeCarouselView === "cat"
                            ? catImages[carouselIdx]
                            : activeCarouselView === "anime"
                              ? animeImages[carouselIdx]
                              : personImages[carouselIdx]
                    }
                    alt={activeCarouselView}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      position: "absolute",
                      top: 0,
                      left: 0,
                    }}
                  />
                  {/* INTERACTIVE BUTTON ROW - Overlaid on image, shows on hover */}
                  <div className="carousel-filters">
                    <button
                      onClick={() => {
                        setActiveCarouselView("sunsets");
                        setCarouselIdx(0);
                      }}
                      className={
                        activeCarouselView === "sunsets" ? "active" : ""
                      }
                      data-tooltip="Sunsets"
                    >
                      <i className="fas fa-sun"></i>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCarouselView("food");
                        setCarouselIdx(0);
                      }}
                      className={activeCarouselView === "food" ? "active" : ""}
                      data-tooltip="Food"
                    >
                      <i className="fas fa-utensils"></i>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCarouselView("cat");
                        setCarouselIdx(0);
                      }}
                      className={activeCarouselView === "cat" ? "active" : ""}
                      data-tooltip="Pets"
                    >
                      <i className="fas fa-paw"></i>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCarouselView("anime");
                        setCarouselIdx(0);
                      }}
                      className={activeCarouselView === "anime" ? "active" : ""}
                      data-tooltip="Anime"
                    >
                      <i className="fas fa-tv"></i>
                    </button>
                  </div>
                </div>

                {/* 3. Action Bar (Like, Comment, Share, Save) */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 16px 4px 16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      fontSize: "1.2rem",
                      color: "var(--win-text)",
                    }}
                  >
                    <i
                      className="far fa-heart"
                      style={{ cursor: "pointer", transition: "color 0.2s" }}
                      onMouseEnter={(e) => {
                        e.target.className = "fas fa-heart";
                        e.target.style.color = "#ed4956";
                      }}
                      onMouseLeave={(e) => {
                        e.target.className = "far fa-heart";
                        e.target.style.color = "var(--win-text)";
                      }}
                    ></i>
                    <i
                      className="far fa-comment"
                      style={{ cursor: "pointer" }}
                    ></i>
                    <i
                      className="far fa-paper-plane"
                      style={{ cursor: "pointer" }}
                    ></i>
                  </div>
                  <i
                    className="far fa-bookmark"
                    style={{
                      fontSize: "1.2rem",
                      color: "var(--win-text)",
                      cursor: "pointer",
                    }}
                  ></i>
                </div>

                {/* 4. Caption & Interactive Buttons */}
                <div
                  style={{
                    padding: "0 16px 16px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {/* IG Caption */}
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--win-text)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    <span style={{ fontWeight: 600, marginRight: "6px" }}>
                      laxsauce_
                    </span>
                    {activeCarouselView === "sunsets"
                      ? "Beautiful weather & sunsets 🌅"
                      : activeCarouselView === "food"
                        ? "Delicious favorite foods 🍔"
                        : activeCarouselView === "cat"
                          ? "My favorite pets 🐾"
                          : activeCarouselView === "anime"
                            ? "Anime I love 📺"
                            : "My favorite person ❤️"}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* WORKS SECTION */}
        <section
          id="works"
          className="works-section reveal-section"
          style={{
            minWidth: "100vw",
            height: "100vh",
            overflowY: "auto",
            scrollSnapAlign: "start",
          }}
        >
          <div className="container">
            <div className="win-window">
              <div className="win-titlebar">
                <div className="win-titlebar-title">
                  <i className="fas fa-code"></i> Web Projects
                </div>
                <div className="win-titlebar-controls">
                  <button className="win-btn">
                    <i className="fas fa-minus"></i>
                  </button>
                  <button className="win-btn">
                    <i className="fas fa-expand"></i>
                  </button>
                  <button className="win-btn close">
                    <i className="fas fa-times"></i>
                  </button>
               </div>
               </div>
               {/* Browser Address Bar */}
               <div
                 style={{
                   padding: "8px 12px",
                   background: "var(--win-gray-100)",
                   borderBottom: "1px solid var(--win-border)",
                   display: "flex",
                   alignItems: "center",
                   gap: "12px",
                 }}
               >
                 <div
                   style={{
                     display: "flex",
                     gap: "8px",
                     color: "var(--win-text-secondary)",
                     fontSize: "0.9rem",
                   }}
                 >
                   <i className="fas fa-arrow-left" style={{ cursor: "pointer" }}></i>
                   <i className="fas fa-arrow-right" style={{ cursor: "pointer", opacity: 0.3 }}></i>
                   <i className="fas fa-redo" style={{ cursor: "pointer" }}></i>
                 </div>
                 <div
                   style={{
                     flex: 1,
                     background: "var(--win-surface)",
                     padding: "4px 12px",
                     borderRadius: "4px",
                     border: "1px solid var(--win-border)",
                     fontSize: "0.85rem",
                     color: "var(--win-text)",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px",
                     boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02)",
                   }}
                 >
                   <i className="fas fa-lock" style={{ fontSize: "0.75rem", color: "var(--win-success)" }}></i>
                   <span>https://portfolio-chopsuey.vercel.app/projects</span>
                 </div>
               </div>
               <div className="win-body">
                 <p className="section-label">FULLSTACK DEVELOPMENT</p>
                 <h2 className="section-title">
                   My <span>Projects</span>
                 </h2>
                <div className="works-grid">
                  {webProjects.map((proj, idx) => (
                    <a
                      href={proj.link}
                      key={idx}
                      className="work-card"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="work-image">
                        <img src={proj.image} alt={proj.title} />
                      </div>
                      <div className="work-info">
                        <h3>{proj.title}</h3>
                        <p>{proj.desc}</p>
                        <div
                          style={{
                            marginTop: "8px",
                            display: "flex",
                            gap: "6px",
                          }}
                        >
                          {proj.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                background: "var(--win-gray-100)",
                                padding: "4px 10px",
                                fontSize: "0.75rem",
                                color: "var(--win-blue)",
                                fontWeight: 600,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CREATIVE SECTION */}
        <section
          id="creative"
          className="works-section reveal-section"
          style={{
            minWidth: "100vw",
            height: "100vh",
            overflowY: "auto",
            scrollSnapAlign: "start",
          }}
        >
          <div className="container">
            <div className="win-window">
              <div className="win-titlebar">
                <div className="win-titlebar-title">
                  <i className="fas fa-palette"></i> Creative Design
                </div>
                <div className="win-titlebar-controls">
                  <button className="win-btn">
                    <i className="fas fa-minus"></i>
                  </button>
                  <button className="win-btn">
                    <i className="fas fa-expand"></i>
                  </button>
                  <button className="win-btn close">
                    <i className="fas fa-times"></i>
                  </button>
               </div>
               </div>
               {/* Browser Address Bar */}
               <div
                 style={{
                   padding: "8px 12px",
                   background: "var(--win-gray-100)",
                   borderBottom: "1px solid var(--win-border)",
                   display: "flex",
                   alignItems: "center",
                   gap: "12px",
                 }}
               >
                 <div
                   style={{
                     display: "flex",
                     gap: "8px",
                     color: "var(--win-text-secondary)",
                     fontSize: "0.9rem",
                   }}
                 >
                   <i className="fas fa-arrow-left" style={{ cursor: "pointer" }}></i>
                   <i className="fas fa-arrow-right" style={{ cursor: "pointer", opacity: 0.3 }}></i>
                   <i className="fas fa-redo" style={{ cursor: "pointer" }}></i>
                 </div>
                 <div
                   style={{
                     flex: 1,
                     background: "var(--win-surface)",
                     padding: "4px 12px",
                     borderRadius: "4px",
                     border: "1px solid var(--win-border)",
                     fontSize: "0.85rem",
                     color: "var(--win-text)",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px",
                     boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02)",
                   }}
                 >
                   <i className="fas fa-lock" style={{ fontSize: "0.75rem", color: "var(--win-success)" }}></i>
                   <span>https://portfolio-chopsuey.vercel.app/creative</span>
                 </div>
               </div>
               <div className="win-body">
                 <p className="section-label">PHOTOSHOP & LAYOUTS</p>
                 <h2 className="section-title">
                   Creative <span>Works</span>
                 </h2>
                <div className="works-grid">
                  {creativeWorks.map((work, idx) => (
                    <div
                      key={idx}
                      className="work-card"
                      onClick={() => setSelectedImage(work.image)}
                    >
                      <div className="work-image">
                        <img src={work.image} alt={work.title} />
                      </div>
                      <div className="work-info">
                        <h3>{work.title}</h3>
                        <p>{work.desc}</p>
                        <div
                          style={{
                            marginTop: "8px",
                            display: "flex",
                            gap: "6px",
                          }}
                        >
                          {work.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                background: "var(--win-gray-100)",
                                padding: "4px 10px",
                                fontSize: "0.75rem",
                                color: "var(--win-blue)",
                                fontWeight: 600,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section
          id="certificates"
          className="reveal-section"
          style={{
            padding: "60px 0",
            background: "var(--win-bg)",
            minWidth: "100vw",
            height: "100vh",
            overflowY: "auto",
            scrollSnapAlign: "start",
          }}
        >
          <div className="container">
            <div className="win-window">
              <div className="win-titlebar">
                <div className="win-titlebar-title">
                  <i className="fas fa-award"></i> Certificates
               </div>
               </div>
               {/* Browser Address Bar */}
               <div
                 style={{
                   padding: "8px 12px",
                   background: "var(--win-gray-100)",
                   borderBottom: "1px solid var(--win-border)",
                   display: "flex",
                   alignItems: "center",
                   gap: "12px",
                 }}
               >
                 <div
                   style={{
                     display: "flex",
                     gap: "8px",
                     color: "var(--win-text-secondary)",
                     fontSize: "0.9rem",
                   }}
                 >
                   <i className="fas fa-arrow-left" style={{ cursor: "pointer" }}></i>
                   <i className="fas fa-arrow-right" style={{ cursor: "pointer", opacity: 0.3 }}></i>
                   <i className="fas fa-redo" style={{ cursor: "pointer" }}></i>
                 </div>
                 <div
                   style={{
                     flex: 1,
                     background: "var(--win-surface)",
                     padding: "4px 12px",
                     borderRadius: "4px",
                     border: "1px solid var(--win-border)",
                     fontSize: "0.85rem",
                     color: "var(--win-text)",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px",
                     boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02)",
                   }}
                 >
                   <i className="fas fa-lock" style={{ fontSize: "0.75rem", color: "var(--win-success)" }}></i>
                   <span>https://portfolio-chopsuey.vercel.app/certificates</span>
                 </div>
               </div>
               <div className="win-body">
                 <p className="section-label">ACHIEVEMENTS</p>
                 <h2 className="section-title">
                   Certificates <span>Of Participation</span>
                 </h2>

                <div
                  style={{
                    position: "relative",
                    maxWidth: "600px",
                    margin: "0 auto",
                  }}
                >
                  <div
                    className="cert-card"
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      setSelectedImage(certificates[currentSlide].image)
                    }
                  >
                    <img
                      src={certificates[currentSlide].image}
                      alt={certificates[currentSlide].title}
                    />
                    <div className="cert-info-overlay">
                      <h3>{certificates[currentSlide].title}</h3>
                      <span>Click to enlarge</span>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      setCurrentSlide(
                        (prev) =>
                          (prev - 1 + certificates.length) %
                          certificates.length,
                      )
                    }
                    style={{
                      position: "absolute",
                      left: "-40px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "var(--win-surface)",
                      border: "1px solid var(--win-border)",
                      borderRadius: "2px",
                      width: "32px",
                      height: "32px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--win-text)",
                      fontSize: "0.8rem",
                    }}
                  >
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <button
                    onClick={() =>
                      setCurrentSlide(
                        (prev) => (prev + 1) % certificates.length,
                      )
                    }
                    style={{
                      position: "absolute",
                      right: "-40px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "var(--win-surface)",
                      border: "1px solid var(--win-border)",
                      borderRadius: "2px",
                      width: "32px",
                      height: "32px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--win-text)",
                      fontSize: "0.8rem",
                    }}
                  >
                    <i className="fas fa-chevron-right"></i>
                  </button>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "8px",
                      marginTop: "16px",
                    }}
                  >
                    {certificates.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          border: "none",
                          background:
                            idx === currentSlide
                              ? "var(--win-blue)"
                              : "var(--win-gray-300)",
                          cursor: "pointer",
                          transition: "background 0.2s",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="footer-section reveal-section"
          style={{
            minWidth: "100vw",
            height: "100vh",
            overflowY: "auto",
            scrollSnapAlign: "start",
          }}
        >
          <div className="container">
            <div className="win-window">
              <div className="win-titlebar">
                <div className="win-titlebar-title">
                  <i className="fas fa-envelope"></i> Contact
                </div>
                <div className="win-titlebar-controls">
                  <button className="win-btn">
                    <i className="fas fa-minus"></i>
                  </button>
                  <button className="win-btn">
                    <i className="fas fa-expand"></i>
                  </button>
                  <button className="win-btn close">
                    <i className="fas fa-times"></i>
                  </button>
               </div>
               </div>
               {/* Browser Address Bar */}
               <div
                 style={{
                   padding: "8px 12px",
                   background: "var(--win-gray-100)",
                   borderBottom: "1px solid var(--win-border)",
                   display: "flex",
                   alignItems: "center",
                   gap: "12px",
                 }}
               >
                 <div
                   style={{
                     display: "flex",
                     gap: "8px",
                     color: "var(--win-text-secondary)",
                     fontSize: "0.9rem",
                   }}
                 >
                   <i className="fas fa-arrow-left" style={{ cursor: "pointer" }}></i>
                   <i className="fas fa-arrow-right" style={{ cursor: "pointer", opacity: 0.3 }}></i>
                   <i className="fas fa-redo" style={{ cursor: "pointer" }}></i>
                 </div>
                 <div
                   style={{
                     flex: 1,
                     background: "var(--win-surface)",
                     padding: "4px 12px",
                     borderRadius: "4px",
                     border: "1px solid var(--win-border)",
                     fontSize: "0.85rem",
                     color: "var(--win-text)",
                     display: "flex",
                     alignItems: "center",
                     gap: "8px",
                     boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02)",
                   }}
                 >
                   <i className="fas fa-lock" style={{ fontSize: "0.75rem", color: "var(--win-success)" }}></i>
                   <span>https://portfolio-chopsuey.vercel.app/contact</span>
                 </div>
               </div>
               <div className="win-body">
                 <h2 className="footer-title">
                   Let's <span>Connect</span>
                 </h2>
                <p
                  style={{
                    color: "var(--win-text-secondary)",
                    marginBottom: "24px",
                  }}
                >
                  Looking for a dedicated Intern or Developer?
                </p>
                <div className="contact-links" style={{ marginBottom: "32px" }}>
                  <a
                    href="mailto:olbidojunex@gmail.com"
                    className="contact-item"
                  >
                    <i className="fas fa-envelope"></i>
                    <div>
                      <span>Email Me</span>
                      <p>olbidojunex@gmail.com</p>
                    </div>
                  </a>
                  <a href="tel:+639947587140" className="contact-item">
                    <i className="fas fa-phone"></i>
                    <div>
                      <span>Call Me</span>
                      <p>+63 994 758 7140</p>
                    </div>
                  </a>
                </div>

                {/* VISITOR MESSAGE FORM */}
                <div
                  style={{
                    borderTop: "1px solid var(--win-border)",
                    paddingTop: "24px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: "16px",
                    }}
                  >
                    <i
                      className="fas fa-paper-plane"
                      style={{ marginRight: "8px", color: "var(--win-blue)" }}
                    ></i>
                    Send me a Message
                  </h3>
                  {formSubmitted ? (
                    <div
                      style={{
                        background: "var(--win-gray-100)",
                        border: "1px solid var(--win-border)",
                        padding: "12px 16px",
                        borderRadius: "2px",
                        color: "var(--win-success)",
                        fontSize: "0.9rem",
                      }}
                    >
                      <i className="fas fa-check-circle"></i> Message sent
                      successfully!
                    </div>
                  ) : (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (
                          !formData.name ||
                          !formData.email ||
                          !formData.message
                        )
                          return;

                        // If Supabase is configured, use it
                        if (supabase && import.meta.env.VITE_SUPABASE_URL) {
                          try {
                            const response = await fetch(
                              `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`,
                              {
                                method: 'POST',
                                headers: {
                                  'Content-Type': 'application/json',
                                  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                                },
                                body: JSON.stringify(formData),
                              }
                            );

                            if (!response.ok) throw new Error('Failed to send');

                            // Refresh messages from database
                            const { data } = await supabase
                              .from('messages')
                              .select('*')
                              .order('created_at', { ascending: false });

                            setMessages(data || []);

                            setFormData({ name: "", email: "", message: "" });
                            setFormSubmitted(true);
                            setTimeout(() => setFormSubmitted(false), 3000);
                          } catch (err) {
                            console.error('Error sending message:', err);
                            alert('Failed to send message. Please try again.');
                          }
                        } else {
                          // Fallback: store in localStorage
                          const newMessage = {
                            id: Date.now(),
                            name: formData.name,
                            email: formData.email,
                            message: formData.message,
                            created_at: new Date().toISOString(),
                          };
                          const updatedMessages = [newMessage, ...messages];
                          setMessages(updatedMessages);
                          localStorage.setItem("visitorMessages", JSON.stringify(updatedMessages));

                          setFormData({ name: "", email: "", message: "" });
                          setFormSubmitted(true);
                          setTimeout(() => setFormSubmitted(false), 3000);
                        }
                      }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "12px",
                          marginBottom: "12px",
                        }}
                      >
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          style={{
                            padding: "10px 12px",
                            border: "1px solid var(--win-border)",
                            borderRadius: "2px",
                            fontSize: "0.85rem",
                            fontFamily: "Segoe UI, sans-serif",
                          }}
                        />
                        <input
                          type="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          style={{
                            padding: "10px 12px",
                            border: "1px solid var(--win-border)",
                            borderRadius: "2px",
                            fontSize: "0.85rem",
                            fontFamily: "Segoe UI, sans-serif",
                          }}
                        />
                      </div>
                      <textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        rows="3"
                        style={{
                          width: "100%",
                          padding: "10px 12px",
                          border: "1px solid var(--win-border)",
                          borderRadius: "2px",
                          fontSize: "0.85rem",
                          fontFamily: "Segoe UI, sans-serif",
                          marginBottom: "12px",
                          resize: "vertical",
                        }}
                      />
                      <button type="submit" className="btn-win btn-primary">
                        <i className="fas fa-paper-plane"></i> Send Message
                      </button>
                    </form>
                  )}
                </div>

                {/* ADMIN MESSAGE VIEWER */}
                <div
                  style={{
                    borderTop: "1px solid var(--win-border)",
                    paddingTop: "16px",
                    marginTop: "24px",
                  }}
                >
                  {!isAdmin ? (
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    ></div>
                  ) : (
                    <>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "12px",
                        }}
                      >
                        <h3 style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                          <i
                            className="fas fa-inbox"
                            style={{
                              marginRight: "8px",
                              color: "var(--win-blue)",
                            }}
                          ></i>
                          Messages ({messages.length})
                        </h3>
                        <button
                          onClick={() => {
                            setIsAdmin(false);
                            setShowMessages(false);
                          }}
                          className="btn-win btn-secondary"
                          style={{ padding: "6px 12px", fontSize: "0.75rem" }}
                        >
                          <i className="fas fa-sign-out-alt"></i> Logout
                        </button>
                      </div>
                      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                        {messages.length === 0 ? (
                          <p
                            style={{
                              color: "var(--win-text-secondary)",
                              fontSize: "0.85rem",
                              textAlign: "center",
                            }}
                          >
                            No messages yet.
                          </p>
                        ) : (
                          messages
                            .slice()
                            .reverse()
                            .map((msg) => (
                              <div
                                key={msg.id}
                                style={{
                                  background: "var(--win-gray-100)",
                                  border: "1px solid var(--win-border)",
                                  borderRadius: "2px",
                                  padding: "12px",
                                  marginBottom: "8px",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: "4px",
                                  }}
                                >
                                  <strong style={{ fontSize: "0.85rem" }}>
                                    {msg.name}
                                  </strong>
                                <span
                                  style={{
                                    fontSize: "0.7rem",
                                    color: "var(--win-text-secondary)",
                                  }}
                                >
                                  {new Date(msg.created_at).toLocaleString()}
                                </span>
                                </div>
                                <p
                                  style={{
                                    fontSize: "0.8rem",
                                    color: "var(--win-text-secondary)",
                                    marginBottom: "4px",
                                  }}
                                >
                                  {msg.email}
                                </p>
                                <p style={{ fontSize: "0.85rem" }}>
                                  {msg.message}
                                </p>
                              </div>
                            ))
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 Olbido. All Rights Reserved.</p>
            </div>
          </div>
        </section>
      </main>

      {/* --- WINDOWS 10 TASKBAR (TOP) --- */}
      {/* --- WINDOWS 11 TASKBAR (TOP) --- */}
      <div
        className="taskbar"
        style={{ display: "flex", alignItems: "center", padding: "0 10px" }}
      >
        {/* NAVIGATION (CENTER) */}
        <div
          className="taskbar-center"
          style={{
            display: "flex",
            gap: "4px",
            flex: "1",
            justifyContent: "center",
          }}
        >
          <button
            className={`taskbar-item ${activeSection === "home" ? "active" : ""}`}
            onClick={() => scrollToSection("home")}
          >
            <i className="fas fa-house"></i>
            <span>Home</span>
          </button>
          <button
            className={`taskbar-item ${activeSection === "about" ? "active" : ""}`}
            onClick={() => scrollToSection("about")}
          >
            <i className="fas fa-user-circle"></i>
            <span>About</span>
          </button>
          <button
            className={`taskbar-item ${activeSection === "works" ? "active" : ""}`}
            onClick={() => scrollToSection("works")}
          >
            <i className="fas fa-code"></i>
            <span>Projects</span>
          </button>
          <button
            className={`taskbar-item ${activeSection === "creative" ? "active" : ""}`}
            onClick={() => scrollToSection("creative")}
          >
            <i className="fas fa-palette"></i>
            <span>Creative</span>
          </button>
          <button
            className={`taskbar-item ${activeSection === "certificates" ? "active" : ""}`}
            onClick={() => scrollToSection("certificates")}
          >
            <i className="fas fa-award"></i>
            <span>Certs</span>
          </button>
          <button
            className={`taskbar-item ${activeSection === "contact" ? "active" : ""}`}
            onClick={() => scrollToSection("contact")}
          >
            <i className="fas fa-envelope"></i>
            <span>Contact</span>
          </button>
        </div>

        {/* THEME TOGGLE */}
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          <i className={darkMode ? "fas fa-sun" : "fas fa-moon"}></i>
        </button>

        {/* TIME & DATE (RIGHT) */}
        <div
          className="system-tray-time"
          style={{
            marginLeft: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            fontSize: "0.75rem",
            cursor: "pointer",
            lineHeight: "1.3",
            padding: "4px 8px",
            color: "var(--win-text)",
            paddingRight: "8px",
          }}
          title={dateString}
        >
          <span>{timeString}</span>
          <span>{dateString}</span>
        </div>
      </div>
    </div>
  );
}

export default App;