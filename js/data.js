(function () {
  "use strict";

  // Mock data (academic project). All pages read from this single source to avoid duplication.
  var products = [
    {
      id: "jrnl-classic1",
      category: "journals",
      name: "The Executive Personalized Gift Suit",
      price: 3999,
      summary: "Custom Engraved Journal, Bamboo Pen & Multi-Tool in Premium Wooden Box",
      description:
        "Make a lasting impression with the RasaGrid Executive Gift Suite, a perfect blend of sophistication and utility. This curated set is designed for the modern professional who values organization, style, and preparedness. Housed in a beautifully finished, deep-grain wooden gift box, each item is custom-engraved to add a personal touch that turns a simple gift into a cherished keepsake. Whether you are rewarding a top employee, celebrating a milestone, or looking for a meaningful gift for a loved one, this all-in-one set offers a premium tactile experience that exudes quality and class.",
      image: "Assets/journal01.jpg",
      doc: "docs/journal-classic-features.doc",
      tags: ["lined", "hardcover", "minimal"]
    },
    
    {
      id: "jrnl-planner2",
      category: "journals",
      name: "Premium Ramadan Journal",
      price: 1150,
      summary: "Spiritual Reflection, Goal Tracking & Daily Planner.",
      description:
        "Elevate your spiritual journey this holy month with our Premium Ramadan Journal. Designed for mindfulness and reflection, this journal is the perfect companion for anyone looking to make the most of Ramadan. Whether you want to track your prayers, plan your meals, or reflect on daily Quranic verses, this journal provides a beautiful, organized space to capture your spiritual growth. With its calming lilac cover and elegant Arabic calligraphy, it is more than just a notebook—it is a keepsake for your most cherished intentions and reflections.",
      image: "Assets/journal02.jpg",
      doc: "docs/journal-weekly-planner-features.doc",
      tags: ["weekly", "planner"]
    },
    {
      id: "jrnl-compact3",
      category: "journals",
      name: "Classic Executive Journal & Signature Pen Set",
      price: 1950,
      summary: "Premium Vegan Leather Notebook with Professional Gold-Tone Pen.",
      description:
        "Experience the perfect blend of style and substance with our Classic Executive Journal Set. Designed for those who appreciate the tactile feel of pen on paper, this set is an essential tool for high-achievers, creative thinkers, and professionals. Whether you are capturing meeting minutes, sketching big ideas, or journaling your daily reflections, this set offers a 'bold and classic' aesthetic that never goes out of style. Available in sophisticated Mint Green and Serene Blue, each journal comes with a matching signature pen, making it a complete ready-to-use kit or a thoughtful gift for someone special.",
      image: "Assets/journal03.jpg",
      doc: "docs/journal-compact-features.doc",
      tags: ["compact", "notes"]
    },
    {
      id: "jrnl-classic4",
      category: "journals",
      name: "Mini Daisy Dream Journal",
      price: 899,
      summary: "Portable Transparent 3-Ring Binder & Planner Set.",
      description:
        "Add a touch of floral charm to your daily notes with our Mini Daisy Dream Journal. Designed for those who love 'kawaii' and minimalist aesthetics, this pocket-sized binder is the perfect companion for quick thoughts, small sketches, or organizing your day on the go. Its compact size and durable transparent cover make it both a functional tool and a stylish accessory for students, artists, and stationery lovers. Available in a variety of soft pastel colors, these journals feature a delightful white daisy pattern that brings a cheerful vibe to any desk setup.",
      image: "Assets/journal04.jpg",
      doc: "docs/journal-classic-features.doc",
      tags: ["lined", "hardcover", "minimal"]
    },
    
    {
      id: "jrnl-planner5",
      category: "journals",
      name: "The Minimalist Aesthetic Journal",
      price: 1599,
      summary: "2026 Premium Hardcover Planner for Mindful Writing",
      description:
        "Embrace the beauty of simplicity with our Minimalist Aesthetic Journal. Designed for those who find inspiration in clean lines and quiet spaces, this journal is the ultimate companion for your thoughts, dreams, and daily plans. Whether you are a dedicated bullet journaler, a professional taking meeting notes, or someone who loves to reflect at the end of the day, this notebook offers a premium, clutter-free experience that keeps the focus on your words. With its crisp white cover and elegant, modern typography, it is a statement piece for your desk and a sanctuary for your mind.",
      image: "Assets/journal05.jpg",
      doc: "docs/journal-weekly-planner-features.doc",
      tags: ["weekly", "planner"]
    },
    {
      id: "jrnl-compact6",
      category: "journals",
      name: "The Mindful Gratitude Journal",
      price:1799,
      summary: "Premium Aesthetic Hardcover for Daily Reflection & Positive Living",
      description:
        "Transform your mindset and cultivate a heart of thankfulness with our Aesthetic Gratitude Journal. In a world that moves fast, this journal is your invitation to slow down, breathe, and appreciate the small wins. Designed with a stunning, intricate cover inspired by classic mandala art and organic textures, this journal serves as both a beautiful lifestyle accessory and a powerful tool for mental well-being. Whether you are starting a morning ritual or winding down before bed, the premium feel and thoughtful design of this journal make every entry a rewarding experience.",
      image: "Assets/journal06.jpg",
      doc: "docs/journal-compact-features.doc",
      tags: ["compact", "notes"]
    },
    {
      id: "cal-wall",
      category: "calendars",
      name: "2026 Premium Monthly Wall Calendar",
      price: 1999,
      summary: "Bold monthly view with Spacious Layout, Vibrant Design & Goal Tracking",
      description:
        "A large-format wall calendar with a modern grid. Great for home and office spaces where you need a clear overview of the month at a glance.",
      image: "Assets/wall calendar.jpg",
      doc: "docs/calendar-wall-features.doc",
      tags: ["monthly", "wall"]
    },
    {
      id: "cal-desk",
      category: "calendars",
      name: "Cute Duck Wooden Perpetual Desk Calendar",
      price: 1899,
      summary: "Add charm, asthetic, organization, and joy to your workspace!",
      description:
        "This adorable Duck-themed Wooden Perpetual Desk Calendar is not just a date keeper — it’s a beautiful desk decor piece that brings warmth and personality to your home, office, or study table. ",
      image: "Assets/desk calendar.jpg",
      doc: "docs/calendar-desk-features.doc",
      tags: ["desk", "monthly"]
    },
    {
      id: "cal-pocket",
      category: "calendars",
      name: "2026 Mini Desk Calendar – Premium Spiral Stand Calendar",
      price: 799,
      summary: "Perfect for students, professionals, and home offices.",
      description:
        "Stay organized in style with this beautifully designed 2026 Mini Desk Calendar. Featuring soft pastel colors, gold-foil year print, and a compact standing design, this calendar is perfect for modern workspaces, study tables, and home offices.",
      image: "Assets/pocket calendar.jpg",
      doc: "docs/calendar-pocket-features.doc",
      tags: ["pocket", "portable"]
    },
   {
      id: "cal-wall2",
      category: "calendars",
      name: "2026 Premium Islamic Wall Calendar",
      price: 1799,
      summary: "Elegant Arabic Calligraphy Art & Spiritual Monthly Planner",
      description:
        "Bring a sense of peace, spirituality, and artistic beauty into your home with our Premium Islamic Wall Calendar. This is not just a tool for tracking dates; it is a stunning piece of wall art that celebrates the rich heritage of Islamic culture through exquisite Arabic calligraphy. Designed for the modern Muslim household, this calendar combines traditional aesthetics with practical functionality. Whether placed in your living room, prayer area, or office, its minimalist yet sophisticated design serves as a daily reminder of faith and organization.",
      image: "Assets/islamic calendar3.jpg",
      doc: "docs/calendar-wall-features.doc",
      tags: ["monthly", "wall"]
    },
    {
      id: "cal-desk2",
      category: "calendars",
      name: "Timeless Wooden Perpetual Desk Calendar",
      price: 1399,
      summary: "Elegant Flip Calendar for Home & Office Decor.",
      description:
        "Upgrade your workspace with our Minimalist Perpetual Desk Calendar. Combining classic charm with modern simplicity, this calendar is more than just a way to keep track of the date—it's a sophisticated piece of decor. ",
      image: "Assets/simple desk calendar2.jpg",
      doc: "docs/calendar-desk-features.doc",
      tags: ["desk", "monthly"]
    },
    {
      id: "cal-cubic",
      category: "calendars",
      name: "Handcrafted 2026 Wooden Dodecahedron Desk Calendar",
      price: 2499,
      summary: "12-Sided 3D Geometric Masterpiece.",
      description:
        "Elevate your workspace with a perfect blend of mathematics, art, and functionality. Our 2026 Wooden Dodecahedron Calendar is not just a tool for tracking dates—it is a sophisticated piece of handcrafted decor designed to spark conversation and inspire productivity. Carved into a unique 12-sided geometric shape, this calendar features one full month laser-engraved on each face. Made from premium quality natural wood, it offers a tactile and visual experience that traditional flat calendars simply cannot match.",
      image: "Assets/cubic calendar.jpg",
      doc: "docs/calendar-pocket-features.doc",
      tags: ["pocket", "portable"]
    },

    {
      id: "diary-daily1",
      category: "diaries",
      name: "The Secret Heart Premium Lock Diary",
      price: 2150,
      summary: "Aesthetic Vegan Leather Journal with Gold-Tone Key & Chain.",
      description:
        "Keep your most private thoughts, dreams, and memories safely tucked away with our Secret Heart Premium Lock Diary. Combining a sophisticated aesthetic with top-tier craftsmanship, this diary is designed for those who appreciate both security and style. Whether you are writing your daily reflections or capturing creative ideas, the elegant heart-shaped lock and gold-tone key add a touch of timeless charm to your writing ritual. Available in soft Pastel Pink and Elegant Dove Grey, this diary set is the ultimate blend of 'cute' and 'premium,' making it an essential accessory for any stationery lover's collection.",
      image: "Assets/diary01.jpg",
      doc: "docs/diary-daily-features.doc",
      tags: ["daily", "premium"]
    },
    {
      id: "diary-custom1",
      category: "diaries",
      name: "Personalized Zodiac Sign Diary – Custom Engraved Diary",
      price: 2599,
      summary: "Personalized zodiac-engraved premium diary.",
      description:
        "Turn your thoughts into something truly personal with our Zodiac Sign Customized Diary. Each diary is beautifully designed with your own zodiac sign engraved on the cover, making it a meaningful and stylish companion for your daily writing, planning, and creativity. Crafted with a premium wooden-style hardcover, this diary is perfect for journaling, goal-setting, sketching, or as a thoughtful personalized gift.",
      image: "Assets/diary02.webp",
      doc: "docs/diary-dated-features.doc",
      tags: ["dated", "planning"]
    },
    {
      id: "diary-travel1",
      category: "diaries",
      name: "'Tiny Hopes & Dreams' Premium Velvet Mini Travel Diary – Pocket-Sized Diary",
      price: 1099,
      summary: "Perfectly sized to fit into your pocket, handbag, or travel carry-on without adding bulk.",
      description:
        "Capture your biggest inspirations in our smallest Diary! The 'Tiny Hopes & Dreams' Mini Travel Diary is designed for those who find magic in the little things. Wrapped in a luxurious blue velvet cover, this pocket-sized diary is your perfect companion for flights, road trips, or quiet cafe mornings.",
      image: "Assets/diary03.jpg",
      doc: "docs/diary-travel-features.doc",
      tags: ["travel", "memories"]
    },
    {
      id: "diary-daily2",
      category: "diaries",
      name: "Ultra-Soft Plush Faux Fur Animal Diary – Cute Kawaii Secret Notebook for Girls",
      price: 1359,
      summary: "Super soft, high-quality plush fabric that feels like a hug for your hands..",
      description:
        "Add a touch of magic and comfort to your writing with our Premium Furry Animal Diaries! These diaries aren't just for writing; they are a cozy experience. Featuring adorable embroidered animal faces and vibrant rainbow colors, they are the perfect place to store secrets, doodles, and daily thoughts.",
      image: "Assets/diary04.jpg",
      doc: "docs/diary-daily-features.doc",
      tags: ["daily", "premium"]
    },
    {
      id: "diary-custom2",
      category: "diaries",
      name: "Premium Faux-Suede Diary",
      price: 1599,
      summary: "soft, high-quality faux-suede cover with a subtle embossed deer head logo and minimalist typography for a modern look..",
      description:
        "Stay inspired and organized with our Minimalist Deer Series Notebooks. Featuring a sleek, textured cover and a motivational 'Keep On Going' embossed message, these diaries are designed for those who value both style and productivity.",
      image: "Assets/diary05.webp",
      doc: "docs/diary-dated-features.doc",
      tags: ["dated", "planning"]
    },
    {
      id: "diary-travel2",
      category: "diaries",
      name: "Cute Bear & Purple Tulip Aesthetic Mini Diary – Pocket-Sized Daily Diary",
      price: 899,
      summary: "A smooth, matte-finish cover that feels great to hold and resists wear.",
      description:
        "Bring a touch of Korean-inspired aesthetic to your desk! These adorable mini diaries feature soft purple hues with charming 'Cute Bear' and 'Tulip' illustrations. The smooth, high-quality cover and compact size make it the perfect companion for your daily thoughts.",
      image: "Assets/diary06.jpg",
      doc: "docs/diary-travel-features.doc",
      tags: ["travel", "memories"]
    }

    
  ];

  var blogs = [
    {
      id: "paper-quality-guide",
      title: "Choosing Paper Quality for Journals and Diaries: A Comprehensive Guide by RasaGrid",
      date: "2026-01-01",
      excerpt: "A simple guide to paper weight, texture, and ink performance for everyday writing.",
      content:
        "Selecting the right paper is the most essential part of a premium journaling experience, as the quality of your canvas determines how smoothly your thoughts flow. At RasaGrid, we understand that understanding paper weight, measured in GSM (Grams per Square Meter), is key; while lighter 70-90 GSM paper is suitable for basic note-taking, a heavier 100-120 GSM stock is the gold standard for avoiding ink bleed-through and 'ghosting' when using fountain or gel pens. Beyond weight, the texture plays a vital role—smooth, satin-finish pages allow a pen to glide effortlessly for fast writing, whereas a more 'toothy' or textured surface provides the necessary grip for pencil sketching and artistic shading. Furthermore, choosing acid-free, archival-quality paper ensures that your writing remains crisp and the pages stay white for decades without turning yellow or brittle. Whether you are a daily planner, a creative artist, or a professional writer, paying attention to the balance between paper thickness, ink absorption, and surface smoothness will transform your diary from a simple notebook into a lifelong treasure that perfectly complements your unique writing style."
    },
    {
      id: "planning-systems",
      title: "Mastering Productivity: 3 Minimalist Planning Systems That Actually Work",
      date: "2026-01-03",
      excerpt: "Minimal systems for students and professionals: weekly planning, time-blocking, and checklists.",
      content:
        "In an era of digital distractions, the most effective planning systems remain the simplest ones, designed specifically to bridge the gap between ambition and execution for both students and professionals. At RasaGrid, we believe that high-level productivity starts with Weekly Planning, a birds-eye view strategy that allows you to map out major deadlines and priorities before the week begins, ensuring you never feel overwhelmed by sudden tasks. Complementing this is the power of Time-Blocking, a disciplined method where you dedicate specific 'slots' of your day to a single task, effectively eliminating the cognitive drain of multitasking and allowing for deep, focused work. Finally, the classic Checklist serves as the ultimate tactical tool, providing a satisfying, tangible sense of progress as you tick off micro-goals, keeping your momentum high throughout the day. By integrating these three minimal systems—planning the week, guarding your time, and tracking your tasks—you create a structured environment where goals become achievements, allowing you to manage your busy schedule with professional precision and effortless clarity."
    }



  ];

  function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) return products[i];
    }
    return null;
  }

  function findBlog(id) {
    for (var i = 0; i < blogs.length; i++) {
      if (blogs[i].id === id) return blogs[i];
    }
    return null;
  }

  window.RyanaData = {
    products: products,
    blogs: blogs,
    findProduct: findProduct,
    findBlog: findBlog
  };
})();
