(() => {
  "use strict";

  const MIN_PRICE = 990;
  const MAX_PRICE = 100000;

  const CATEGORY_LABELS = {
    frames: "Photo Frames",
    quotes: "Quotes Frames",
    modern: "Modern Arts",
    imported: "Handmade Imported Frames",
    traditional: "Indian Traditional",
    murals: "Mural Paintings",
    ravivarma: "Raja Ravi Varma Paintings",
    leather: "Leather Embossed",
    canvas: "Canvas",
    shadow: "3D Shadow Boxes",
    wall: "Wall Art & Murals",
    materials: "Frame Materials",
  };

  const HIGHLIGHT_LABELS = {
    popular: "Popular",
    sale: "Best Sale",
    new: "New",
    hot: "High Demand",
  };

  const THEME_LABELS = {
    hindu: "Hindu",
    christian: "Christian",
    muslim: "Muslim",
    buddha: "Buddha",
    artwork: "Art Work & 3D",
  };

  const CATALOG_ITEMS = [
    {
      name: "Resurrection Gold Frame",
      category: "frames",
      theme: "christian",
      highlights: ["new", "popular", "hot"],
      finishes: ["gold"],
      swatches: ["#d4a843", "#7d4e2d"],
      material: "Korean-Imported Gold Profile • Glass",
      price: "₹3,499",
      priceNum: 3499,
      badges: ["New", "Popular"],
      img: "assets/Frame-1 (1).jpg",
    },
    {
      name: "Classic Gold Canvas",
      category: "frames",
      theme: "christian",
      highlights: ["popular"],
      finishes: ["gold"],
      swatches: ["#d4a843", "#1c1c1c"],
      material: "Antique Gold Border • Museum Canvas",
      price: "₹2,450",
      priceNum: 2450,
      badges: [],
      img: "assets/Frame-1 (2).jpg",
    },
    {
      name: "Devi Mantra Gold Frame",
      category: "wall",
      theme: "hindu",
      highlights: ["sale", "popular"],
      finishes: ["gold"],
      swatches: ["#d4a843"],
      material: "Metallic Matte Gold • Spiritual Art",
      price: "₹1,499",
      oldPrice: "₹1,999",
      priceNum: 1499,
      badges: ["Best Sale"],
      img: "assets/Frame-1 (3).jpg",
    },
    {
      name: "3D Lykan Supercar Box",
      category: "shadow",
      theme: "artwork",
      highlights: ["hot", "popular"],
      finishes: ["black"],
      swatches: ["#1c1c1c", "#cf2e2e"],
      material: "Deep Black Shadow Box • Diecast 3D",
      price: "₹2,890",
      priceNum: 2890,
      badges: ["High Demand"],
      img: "assets/Frame-1 (4).jpg",
    },
    {
      name: "3D Trueno AE86 Box",
      category: "shadow",
      theme: "artwork",
      highlights: ["new", "hot"],
      finishes: ["black"],
      swatches: ["#1c1c1c", "#9ca3af"],
      material: "Brushed Dark Frame • Collector Edition",
      price: "₹2,990",
      priceNum: 2990,
      badges: ["New"],
      img: "assets/Frame-1 (5).jpg",
    },
    {
      name: "Guruvayoorappan Frame",
      category: "wall",
      theme: "hindu",
      highlights: ["popular", "hot"],
      finishes: ["black"],
      swatches: ["#1c1c1c", "#d4a843"],
      material: "Textured Black Wood • Traditional Finish",
      price: "₹2,150",
      priceNum: 2150,
      badges: [],
      img: "assets/Frame-1 (6).jpg",
    },
    {
      name: "Royal Lotus LED Mural",
      category: "wall",
      theme: "hindu",
      highlights: ["new", "popular", "hot"],
      finishes: ["teak"],
      swatches: ["#7d4e2d", "#d4a843"],
      material: "Solid Teak • Warm LED Backlit",
      price: "₹5,990",
      priceNum: 5990,
      badges: ["New", "Popular"],
      img: "assets/Slide-4.jpeg",
    },
    {
      name: "Botanical 6-Frame Gallery",
      category: "wall",
      theme: "artwork",
      highlights: ["sale"],
      finishes: ["black", "teak"],
      swatches: ["#1c1c1c", "#7d4e2d"],
      material: "Coordinated Wood & Matte Black Set",
      price: "₹4,299",
      oldPrice: "₹5,499",
      priceNum: 4299,
      badges: ["Best Sale"],
      img: "assets/Slide-3.jpeg",
    },
    {
      name: "Inspire Typography Quote Frame",
      category: "quotes",
      theme: "artwork",
      highlights: ["new", "popular"],
      finishes: ["black", "gold"],
      swatches: ["#1c1c1c", "#d4a843"],
      material: "Matte Minimal Profile • Archival Quote Print",
      price: "₹1,390",
      priceNum: 1390,
      badges: ["New", "Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="42" y="32" width="136" height="196" rx="4" fill="#1C1C1C"/>
          <rect x="52" y="42" width="116" height="176" fill="#FAF7F2"/>
          <rect x="64" y="54" width="92" height="152" stroke="#D4A843" stroke-width="1.4" fill="#FFFFFF"/>
          <path d="M84 96C84 88 90 83 96 83V91C92 91 91 94 91 96H96V106H84V96ZM104 96C104 88 110 83 116 83V91C112 91 111 94 111 96H116V106H104V96Z" fill="#1C1C1C"/>
          <path d="M78 124H142M82 136H138M90 148H130" stroke="#1C1C1C" stroke-width="3" stroke-linecap="round"/>
          <path d="M96 170H124" stroke="#C4933F" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Horizon Abstract Modern Art",
      category: "modern",
      theme: "artwork",
      highlights: ["popular", "hot"],
      finishes: ["gold", "black"],
      swatches: ["#d4a843", "#1c1c1c"],
      material: "Gallery Float Frame • Textured Modern Art",
      price: "₹3,290",
      priceNum: 3290,
      badges: ["Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="40" y="34" width="140" height="192" rx="4" fill="#C4933F"/>
          <rect x="49" y="43" width="122" height="174" fill="#FFFFFF"/>
          <rect x="59" y="53" width="102" height="154" fill="#F2ECE1"/>
          <circle cx="122" cy="98" r="22" fill="#D46A4E"/>
          <path d="M59 156C78 134 102 140 122 152C138 162 150 154 161 144V207H59V156Z" fill="#2A4747"/>
          <path d="M74 128C96 112 126 118 148 136" stroke="#1C1C1C" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Handmade Imported Leaf Frame",
      category: "imported",
      theme: "artwork",
      highlights: ["new", "hot"],
      finishes: ["gold"],
      swatches: ["#d4a843", "#b98a44"],
      material: "Handcrafted Imported Moulding • Museum Glass",
      price: "₹3,690",
      priceNum: 3690,
      badges: ["High Demand"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.18))">
          <rect x="38" y="30" width="144" height="200" rx="8" fill="#B98A44"/>
          <rect x="46" y="38" width="128" height="184" rx="5" stroke="#F3D778" stroke-width="2.5"/>
          <rect x="56" y="48" width="108" height="164" fill="#FAF7F0"/>
          <rect x="66" y="58" width="88" height="144" fill="#EDE4D5"/>
          <circle cx="110" cy="130" r="28" stroke="#8C5E3C" stroke-width="2" fill="#D4A843" fill-opacity="0.24"/>
          <path d="M110 108V152M88 130H132" stroke="#8C5E3C" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Indian Traditional Kathakali Frame",
      category: "traditional",
      theme: "hindu",
      highlights: ["popular", "sale"],
      finishes: ["teak", "gold"],
      swatches: ["#7d4e2d", "#d4a843"],
      material: "Carved Kerala Teak • Traditional Heritage Print",
      price: "₹2,890",
      oldPrice: "₹3,490",
      priceNum: 2890,
      badges: ["Best Sale", "Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="42" y="32" width="136" height="196" rx="4" fill="#6F4427"/>
          <rect x="52" y="42" width="116" height="176" fill="#FFF8EA"/>
          <rect x="62" y="52" width="96" height="156" fill="#21352C"/>
          <circle cx="110" cy="112" r="28" fill="#D4A843"/>
          <circle cx="110" cy="118" r="18" fill="#3B8754"/>
          <path d="M90 144C96 164 124 164 130 144" stroke="#E8C66D" stroke-width="4" stroke-linecap="round"/>
          <circle cx="110" cy="88" r="5" fill="#CF2E2E"/>
        </g>
      </svg>`,
    },
    {
      name: "Kerala Temple Mural Painting",
      category: "murals",
      theme: "hindu",
      highlights: ["new", "hot"],
      finishes: ["teak", "gold"],
      swatches: ["#7d4e2d", "#cf2e2e"],
      material: "Authentic Mural Palette • Solid Teak Frame",
      price: "₹6,490",
      priceNum: 6490,
      badges: ["New", "High Demand"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.18))">
          <rect x="40" y="32" width="140" height="196" rx="4" fill="#7D4E2D"/>
          <rect x="50" y="42" width="120" height="176" fill="#F8E7C9"/>
          <rect x="60" y="52" width="100" height="156" fill="#C9733B"/>
          <circle cx="110" cy="124" r="34" fill="#F3C14B" stroke="#7D261D" stroke-width="2.5"/>
          <path d="M88 156C96 138 124 138 132 156" stroke="#2D5A43" stroke-width="5" stroke-linecap="round"/>
          <circle cx="110" cy="116" r="14" fill="#2D5A43"/>
        </g>
      </svg>`,
    },
    {
      name: "Raja Ravi Varma Heritage Frame",
      category: "ravivarma",
      theme: "hindu",
      highlights: ["sale", "popular", "hot"],
      finishes: ["gold"],
      swatches: ["#b98a44", "#7d4e2d"],
      material: "Royal Antique Gold Carved Border • Museum Print",
      price: "₹4,950",
      oldPrice: "₹5,990",
      priceNum: 4950,
      badges: ["Best Sale", "Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.2))">
          <rect x="38" y="30" width="144" height="200" rx="8" fill="#A67632"/>
          <rect x="46" y="38" width="128" height="184" rx="5" stroke="#EAD09B" stroke-width="2.5"/>
          <rect x="56" y="48" width="108" height="164" fill="#2B1E1A"/>
          <ellipse cx="110" cy="112" rx="22" ry="26" fill="#E3B98D"/>
          <path d="M78 188C82 154 94 142 110 142C126 142 138 154 142 188H78Z" fill="#9E2A2B"/>
          <path d="M90 148C100 158 120 158 130 148" stroke="#F3D778" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Royal Leather Embossed Frame",
      category: "leather",
      theme: "artwork",
      highlights: ["hot", "popular"],
      finishes: ["teak", "gold"],
      swatches: ["#5c3a21", "#d4a843"],
      material: "Deep Relief Leather Embossed Art • Teak Frame",
      price: "₹5,490",
      priceNum: 5490,
      badges: ["High Demand"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.18))">
          <rect x="42" y="32" width="136" height="196" rx="4" fill="#4A2E1B"/>
          <rect x="52" y="42" width="116" height="176" fill="#D4A843" fill-opacity="0.22"/>
          <rect x="60" y="50" width="100" height="160" fill="#5C3A21" stroke="#C4933F" stroke-width="1.5"/>
          <circle cx="110" cy="122" r="28" fill="#8C5E3C" stroke="#E8C66D" stroke-width="2"/>
          <path d="M110 100C118 112 118 132 110 144C102 132 102 112 110 100Z" fill="#E8C66D"/>
          <path d="M84 176H136" stroke="#D4A843" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Stretched Museum Canvas Print",
      category: "canvas",
      theme: "artwork",
      highlights: ["new", "sale"],
      finishes: ["teak", "black"],
      swatches: ["#7d4e2d", "#1c1c1c"],
      material: "Archival Cotton Canvas • Floating Wood Border",
      price: "₹2,190",
      oldPrice: "₹2,690",
      priceNum: 2190,
      badges: ["Best Sale"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.14))">
          <rect x="44" y="34" width="132" height="192" rx="3" fill="#7D4E2D"/>
          <rect x="52" y="42" width="116" height="176" fill="#FAF8F4"/>
          <rect x="58" y="48" width="104" height="164" fill="#DCE6E3"/>
          <path d="M58 164L92 122L120 150L142 130L162 156V212H58V164Z" fill="#3E615B"/>
          <circle cx="132" cy="86" r="14" fill="#E8B85D"/>
        </g>
      </svg>`,
    },
    {
      name: "Mihrab Gold Arch Frame",
      category: "wall",
      theme: "muslim",
      highlights: ["new", "popular"],
      finishes: ["gold"],
      swatches: ["#d4a843", "#1d4035"],
      material: "Islamic Geometric Arch • Gold Leaf Mat",
      price: "₹2,690",
      priceNum: 2690,
      badges: ["New", "Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="42" y="32" width="136" height="196" rx="4" fill="#B98A44"/>
          <rect x="52" y="42" width="116" height="176" fill="#FFFFFF"/>
          <rect x="62" y="52" width="96" height="156" fill="#17382D"/>
          <path d="M74 196V122C74 96 90 74 110 66C130 74 146 96 146 122V196H74Z" stroke="#E8C66D" stroke-width="2.5" fill="#122B22"/>
          <circle cx="110" cy="116" r="18" fill="#E8C66D"/>
          <circle cx="116" cy="112" r="15" fill="#122B22"/>
          <polygon points="122,110 124,115 129,115 125,118 126,123 122,120 118,123 119,118 115,115 120,115" fill="#E8C66D"/>
          <path d="M90 168H130M98 178H122" stroke="#E8C66D" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Crescent Onyx Frame",
      category: "frames",
      theme: "muslim",
      highlights: ["sale", "hot"],
      finishes: ["black", "gold"],
      swatches: ["#1c1c1c", "#d4a843"],
      material: "Matte Onyx Border • Calligraphic Art",
      price: "₹1,890",
      oldPrice: "₹2,390",
      priceNum: 1890,
      badges: ["Best Sale", "High Demand"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="44" y="34" width="132" height="192" rx="4" fill="#1B1B1B"/>
          <rect x="54" y="44" width="112" height="172" fill="#FAF7F2"/>
          <rect x="64" y="54" width="92" height="152" fill="#1F2421"/>
          <rect x="70" y="60" width="80" height="140" stroke="#D4A843" stroke-width="1.5"/>
          <circle cx="110" cy="114" r="22" stroke="#D4A843" stroke-width="2"/>
          <path d="M112 99C103 102 98 111 101 120C104 128 113 132 121 128C114 128 109 122 109 114C109 107 113 102 118 100C116 99 114 99 112 99Z" fill="#D4A843"/>
          <path d="M88 158H132M96 168H124" stroke="#F7E363" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Serene Buddha Gold Frame",
      category: "frames",
      theme: "buddha",
      highlights: ["new", "popular"],
      finishes: ["gold"],
      swatches: ["#d4a843", "#7d4e2d"],
      material: "Brushed Gold Border • Zen Canvas Mount",
      price: "₹2,490",
      priceNum: 2490,
      badges: ["New", "Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="42" y="32" width="136" height="196" rx="4" fill="#C4933F"/>
          <rect x="52" y="42" width="116" height="176" fill="#FAF7F0"/>
          <rect x="62" y="52" width="96" height="156" fill="#2A241E"/>
          <circle cx="110" cy="108" r="30" fill="#E8C66D" fill-opacity="0.22" stroke="#E8C66D" stroke-width="1.5"/>
          <circle cx="110" cy="102" r="10" fill="#E8C66D"/>
          <path d="M104 91C104 87 116 87 116 91" stroke="#E8C66D" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M92 146C92 128 99 116 110 116C121 116 128 128 128 146H92Z" fill="#E8C66D"/>
          <path d="M78 164C86 154 134 154 142 164C132 172 88 172 78 164Z" fill="#D4A843"/>
          <path d="M94 176C100 183 120 183 126 176" stroke="#E8C66D" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Zen Lotus Buddha Mural",
      category: "wall",
      theme: "buddha",
      highlights: ["sale", "hot"],
      finishes: ["teak", "gold"],
      swatches: ["#7d4e2d", "#d4a843"],
      material: "Solid Teak • Warm Meditation Backlight",
      price: "₹3,190",
      oldPrice: "₹3,890",
      priceNum: 3190,
      badges: ["Best Sale", "High Demand"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))">
          <rect x="44" y="34" width="132" height="192" rx="4" fill="#6F4427"/>
          <rect x="54" y="44" width="112" height="172" fill="#FFFDF8"/>
          <rect x="64" y="54" width="92" height="152" fill="#1E2C28"/>
          <circle cx="110" cy="112" r="34" fill="#F3D778" fill-opacity="0.18"/>
          <circle cx="110" cy="100" r="9.5" fill="#F3D778"/>
          <path d="M88 148C89 126 98 115 110 115C122 115 131 126 132 148H88Z" fill="#F3D778"/>
          <path d="M80 164C92 152 128 152 140 164C128 174 92 174 80 164Z" fill="#C9973E"/>
          <path d="M84 182H136" stroke="#F3D778" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Solid Teak Portrait Frame",
      category: "materials",
      theme: "artwork",
      highlights: ["popular"],
      finishes: ["teak"],
      swatches: ["#7d4e2d", "#b98a44"],
      material: "Handcrafted Kerala Timber • Custom Size",
      price: "₹1,450",
      priceNum: 1450,
      badges: ["Popular"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="44" y="34" width="132" height="192" rx="3" fill="#7D4E2D" filter="drop-shadow(0 16px 24px rgba(0,0,0,0.16))"/>
        <rect x="57" y="47" width="106" height="166" fill="#FFFFFF"/>
        <rect x="66" y="56" width="88" height="148" fill="#EFE8DC"/>
        <path d="M110 176C110 144 95 118 82 102M110 176C110 140 128 112 140 94M110 144C122 132 132 126 142 122" stroke="#3E614B" stroke-width="4" stroke-linecap="round"/>
        <circle cx="82" cy="100" r="8" fill="#D47448"/>
        <circle cx="140" cy="92" r="9" fill="#E39B4E"/>
      </svg>`,
    },
    {
      name: "5-Grid Gallery Collage",
      category: "materials",
      theme: "artwork",
      highlights: ["hot"],
      finishes: ["black", "teak"],
      swatches: ["#1c1c1c", "#7d4e2d"],
      material: "Matte Black & Oak • Multi-Photo",
      price: "₹2,290",
      priceNum: 2290,
      badges: [],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 12px 20px rgba(0,0,0,0.14))">
          <rect x="30" y="36" width="74" height="92" rx="2" fill="#1C1C1C"/>
          <rect x="38" y="44" width="58" height="76" fill="#FAF7F2"/>
          <rect x="44" y="50" width="46" height="64" fill="#D9B79B"/>
          <rect x="114" y="36" width="76" height="58" rx="2" fill="#8C5E3C"/>
          <rect x="122" y="44" width="60" height="42" fill="#FAF7F2"/>
          <rect x="128" y="49" width="48" height="32" fill="#6F8C78"/>
          <rect x="114" y="104" width="76" height="114" rx="2" fill="#1C1C1C"/>
          <rect x="122" y="112" width="60" height="98" fill="#FAF7F2"/>
          <rect x="128" y="118" width="48" height="86" fill="#E2A86B"/>
          <rect x="30" y="138" width="74" height="80" rx="2" fill="#8C5E3C"/>
          <rect x="38" y="146" width="58" height="64" fill="#FAF7F2"/>
          <rect x="44" y="152" width="46" height="52" fill="#C9735B"/>
        </g>
      </svg>`,
    },
    {
      name: "Carved Polyresin Frame",
      category: "materials",
      theme: "artwork",
      highlights: ["sale"],
      finishes: ["gold"],
      swatches: ["#b98a44", "#ead09b"],
      material: "Carved Antique Gold • Export Grade",
      price: "₹1,290",
      oldPrice: "₹1,750",
      priceNum: 1290,
      badges: ["Best Sale"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 16px 24px rgba(0,0,0,0.18))">
          <rect x="40" y="32" width="140" height="196" rx="10" fill="#B98A44"/>
          <rect x="47" y="39" width="126" height="182" rx="6" stroke="#EAD09B" stroke-width="3" stroke-dasharray="6 4"/>
          <rect x="57" y="49" width="106" height="162" rx="3" fill="#FFFDF9"/>
          <rect x="66" y="58" width="88" height="144" fill="#F2E4D4"/>
          <circle cx="110" cy="116" r="24" fill="#C95641" opacity="0.88"/>
          <path d="M84 168C94 150 126 150 136 168" stroke="#2D4A43" stroke-width="5" stroke-linecap="round"/>
        </g>
      </svg>`,
    },
    {
      name: "Clear Acrylic Standoff",
      category: "materials",
      theme: "artwork",
      highlights: ["new"],
      finishes: ["acrylic"],
      swatches: ["#e3e7ec", "#9ca3af"],
      material: "Shatterproof Acrylic • Brushed Pins",
      price: "₹990",
      priceNum: 990,
      badges: ["New"],
      svg: `<svg viewBox="0 0 220 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="drop-shadow(0 14px 22px rgba(0,0,0,0.12))">
          <rect x="42" y="34" width="136" height="192" rx="6" fill="#FFFFFF" fill-opacity="0.72" stroke="#D2D6DC" stroke-width="2"/>
          <rect x="58" y="50" width="104" height="160" rx="2" fill="#E8DFD5"/>
          <circle cx="110" cy="126" r="32" fill="#3D7068"/>
          <circle cx="50" cy="42" r="3.5" fill="#9CA3AF"/>
          <circle cx="170" cy="42" r="3.5" fill="#9CA3AF"/>
          <circle cx="50" cy="218" r="3.5" fill="#9CA3AF"/>
          <circle cx="170" cy="218" r="3.5" fill="#9CA3AF"/>
        </g>
      </svg>`,
    },
  ];

  const catalogSection = document.getElementById("collectionsCatalog");
  const workspace = document.getElementById("catalogWorkspace");
  const sidebar = document.getElementById("catalogSidebar");
  const filtersToggleBtn = document.getElementById("filtersToggleBtn");
  const countLabel = document.getElementById("catalogCount");
  const quickCatButtons = Array.from(document.querySelectorAll("[data-quick-cat]"));
  const viewButtons = Array.from(document.querySelectorAll(".view-toggle-btn"));
  const activeRow = document.getElementById("catalogActiveRow");
  const activeChipsBox = document.getElementById("catalogActiveChips");
  const filterActiveCount = document.getElementById("filterActiveCount");
  const sidebarResetBtn = document.getElementById("sidebarResetBtn");
  const clearAllBtn = document.getElementById("clearAllFiltersBtn");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const grid = document.getElementById("collectionsGrid");
  const emptyBox = document.getElementById("catalogEmpty");
  const paginationNav = document.getElementById("catalogPagination");

  const filterCheckboxes = Array.from(
    document.querySelectorAll('input[data-filter-group]')
  );
  const accordionTriggers = Array.from(
    document.querySelectorAll(".filter-accordion-trigger")
  );
  const priceRangeMin = document.getElementById("priceRangeMin");
  const priceRangeMax = document.getElementById("priceRangeMax");
  const priceInputMin = document.getElementById("priceInputMin");
  const priceInputMax = document.getElementById("priceInputMax");
  const priceSliderFill = document.getElementById("priceSliderFill");
  const priceReadoutPill = document.getElementById("priceReadoutPill");
  const priceSortButtons = Array.from(
    document.querySelectorAll("[data-price-sort]")
  );

  const state = {
    filtersOpen: false,
    categories: new Set(),
    highlights: new Set(),
    themes: new Set(),
    priceMin: MIN_PRICE,
    priceMax: MAX_PRICE,
    sortMode: "featured",
    viewMode: "comfy",
    page: 1,
  };

  const WHATSAPP_NUMBER = "919747099559";

  function showOrderToast(message) {
    let toast = document.getElementById("orderCopyToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "orderCopyToast";
      toast.className = "order-copy-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4500);
  }

  function buildOrderMessage(item) {
    const catLabel = CATEGORY_LABELS[item.category] || "Custom Frame";
    const themeLabel = THEME_LABELS[item.theme] || "";
    const lines = [
      "*RAIGON ART GALLERY — NEW FRAME ORDER*",
      "──────────────────────",
      `*Product:* ${item.name}`,
      `*Collection:* ${catLabel}${themeLabel ? ` (${themeLabel})` : ""}`,
      `*Price:* ${item.price}${item.oldPrice ? ` (MRP: ${item.oldPrice})` : ""}`,
    ];
    if (item.material) {
      lines.push(`*Finish & Specs:* ${item.material}`);
    }
    lines.push(
      "",
      "Kindly confirm availability, delivery timeline, and payment details."
    );
    return lines.join("\n");
  }

  async function renderItemToPngBlob(item, cardEl) {
    try {
      const imgEl = cardEl && cardEl.querySelector("img");
      const svgEl = cardEl && cardEl.querySelector(".catalog-art svg");
      const canvas = document.createElement("canvas");
      canvas.width = 680;
      canvas.height = 760;
      const cctx = canvas.getContext("2d");
      if (!cctx) return null;

      cctx.fillStyle = "#f3f4f6";
      cctx.fillRect(0, 0, canvas.width, canvas.height);

      if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
        const matPad = 48;
        const maxW = canvas.width - matPad * 2;
        const maxH = canvas.height - matPad * 2;
        const ratio = Math.min(maxW / imgEl.naturalWidth, maxH / imgEl.naturalHeight);
        const drawW = imgEl.naturalWidth * ratio;
        const drawH = imgEl.naturalHeight * ratio;
        const dx = (canvas.width - drawW) / 2;
        const dy = (canvas.height - drawH) / 2;
        cctx.fillStyle = "#ffffff";
        cctx.fillRect(dx - 16, dy - 16, drawW + 32, drawH + 32);
        cctx.drawImage(imgEl, dx, dy, drawW, drawH);
      } else if (svgEl) {
        const xml = new XMLSerializer().serializeToString(svgEl);
        const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);
        await new Promise((resolve) => {
          const tempImg = new Image();
          tempImg.onload = () => {
            cctx.drawImage(tempImg, 90, 80, 500, 600);
            URL.revokeObjectURL(url);
            resolve();
          };
          tempImg.onerror = () => {
            URL.revokeObjectURL(url);
            resolve();
          };
          tempImg.src = url;
        });
      }

      return await new Promise((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/png")
      );
    } catch {
      return null;
    }
  }

  function openWhatsAppOrder(item, cardEl) {
    const orderText = buildOrderMessage(item);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;
    const isCoarseMobile =
      window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

    if (
      isCoarseMobile &&
      navigator.share &&
      typeof File === "function" &&
      cardEl
    ) {
      renderItemToPngBlob(item, cardEl).then((blob) => {
        if (blob) {
          const safeName = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          const file = new File([blob], `${safeName}.png`, { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator
              .share({
                files: [file],
                title: `${item.name} — Raigon Art Gallery`,
                text: orderText,
              })
              .catch(() => {
                window.open(waUrl, "_blank", "noopener,noreferrer");
              });
            return;
          }
        }
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
      return;
    }

    // Open WhatsApp synchronously on desktop so browsers never popup-block
    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Copy PNG product image to clipboard so Ctrl+V attaches it right in WhatsApp
    if (
      navigator.clipboard &&
      typeof navigator.clipboard.write === "function" &&
      typeof ClipboardItem === "function" &&
      cardEl
    ) {
      renderItemToPngBlob(item, cardEl).then((blob) => {
        if (!blob) return;
        navigator.clipboard
          .write([new ClipboardItem({ "image/png": blob })])
          .then(() => {
            showOrderToast(
              `✓ "${item.name}" photo copied — press Ctrl+V in WhatsApp to attach image`
            );
          })
          .catch(() => { });
      });
    }
  }

  function formatRupees(val) {
    return `₹${Number(val).toLocaleString("en-IN")}`;
  }

  function syncPriceUI() {
    priceRangeMin.value = String(state.priceMin);
    priceRangeMax.value = String(state.priceMax);
    priceInputMin.value = String(state.priceMin);
    priceInputMax.value = String(state.priceMax);
    if (priceReadoutPill) {
      priceReadoutPill.textContent = `${formatRupees(state.priceMin)} – ${formatRupees(state.priceMax)}`;
    }

    const span = MAX_PRICE - MIN_PRICE;
    const leftPct = ((state.priceMin - MIN_PRICE) / span) * 100;
    const rightPct = ((state.priceMax - MIN_PRICE) / span) * 100;

    priceSliderFill.style.left = `${leftPct}%`;
    priceSliderFill.style.width = `${Math.max(0, rightPct - leftPct)}%`;

    priceSortButtons.forEach((btn) => {
      const active = btn.getAttribute("data-price-sort") === state.sortMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setSidebarOpen(open) {
    state.filtersOpen = open;
    workspace.classList.toggle("is-filters-open", open);
    filtersToggleBtn.classList.toggle("is-active", open);
    filtersToggleBtn.setAttribute("aria-expanded", String(open));
    sidebar.setAttribute("aria-hidden", String(!open));
  }

  function getFilteredItems() {
    let items = CATALOG_ITEMS.filter((item) => {
      const matchCat =
        state.categories.size === 0 || state.categories.has(item.category);
      const matchHighlight =
        state.highlights.size === 0 ||
        item.highlights.some((h) => state.highlights.has(h));
      const matchTheme =
        state.themes.size === 0 || state.themes.has(item.theme);
      const matchPrice =
        item.priceNum >= state.priceMin && item.priceNum <= state.priceMax;
      return matchCat && matchHighlight && matchTheme && matchPrice;
    });

    if (state.sortMode === "price-asc") {
      items = [...items].sort((a, b) => a.priceNum - b.priceNum);
    } else if (state.sortMode === "price-desc") {
      items = [...items].sort((a, b) => b.priceNum - a.priceNum);
    }

    return items;
  }

  function renderActiveChips(totalFiltered) {
    const chips = [];

    if (state.priceMin > MIN_PRICE || state.priceMax < MAX_PRICE) {
      chips.push({
        type: "price",
        value: "price",
        label: `${formatRupees(state.priceMin)}–${formatRupees(state.priceMax)}`,
      });
    }

    state.categories.forEach((cat) => {
      chips.push({
        type: "category",
        value: cat,
        label: CATEGORY_LABELS[cat] || cat,
      });
    });

    state.highlights.forEach((hl) => {
      chips.push({
        type: "highlight",
        value: hl,
        label: HIGHLIGHT_LABELS[hl] || hl,
      });
    });

    state.themes.forEach((th) => {
      chips.push({
        type: "theme",
        value: th,
        label: THEME_LABELS[th] || th,
      });
    });

    const hasFilters = chips.length > 0;
    activeRow.hidden = !hasFilters;
    if (sidebarResetBtn) sidebarResetBtn.hidden = !hasFilters;
    if (filterActiveCount) {
      filterActiveCount.hidden = !hasFilters;
      filterActiveCount.textContent = String(chips.length);
    }

    countLabel.textContent = hasFilters
      ? `${totalFiltered} of ${CATALOG_ITEMS.length} designs`
      : `${CATALOG_ITEMS.length} designs`;

    if (!hasFilters) {
      activeChipsBox.innerHTML = "";
      return;
    }

    activeChipsBox.innerHTML = chips
      .map(
        (c) => `
        <button class="active-filter-chip" type="button" data-chip-type="${c.type}" data-chip-value="${c.value}" aria-label="Remove ${c.label} filter">
          <span>${c.label}</span>
          <span class="chip-remove" aria-hidden="true">&times;</span>
        </button>
      `
      )
      .join("");

    activeChipsBox.querySelectorAll(".active-filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-chip-type");
        const val = btn.getAttribute("data-chip-value");
        if (type === "price") {
          state.priceMin = MIN_PRICE;
          state.priceMax = MAX_PRICE;
          syncPriceUI();
        } else if (type === "category" && val) {
          state.categories.delete(val);
        } else if (type === "highlight" && val) {
          state.highlights.delete(val);
        } else if (type === "theme" && val) {
          state.themes.delete(val);
        }
        syncCheckboxes();
        state.page = 1;
        render();
      });
    });
  }

  function syncQuickTabs() {
    const activeSingle = state.categories.size === 1 ? Array.from(state.categories)[0] : "all";
    const noneSelected = state.categories.size === 0;

    quickCatButtons.forEach((btn) => {
      const target = btn.getAttribute("data-quick-cat");
      const isMatch = noneSelected
        ? target === "all"
        : state.categories.size === 1 && target === activeSingle;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
  }

  function syncCheckboxes() {
    filterCheckboxes.forEach((cb) => {
      const group = cb.getAttribute("data-filter-group");
      if (group === "category") {
        cb.checked = state.categories.has(cb.value);
      } else if (group === "highlight") {
        cb.checked = state.highlights.has(cb.value);
      } else if (group === "theme") {
        cb.checked = state.themes.has(cb.value);
      }
      const host = cb.closest(".filter-check-row, .finish-chip-card");
      if (host) {
        host.classList.toggle("is-selected", cb.checked);
      }
    });
    syncQuickTabs();
  }

  function renderPagination(totalItems, perPage) {
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) {
      paginationNav.innerHTML = "";
      paginationNav.hidden = true;
      return;
    }

    paginationNav.hidden = false;
    const startNum = (state.page - 1) * perPage + 1;
    const endNum = Math.min(state.page * perPage, totalItems);

    const pageNums = [];
    for (let p = 1; p <= totalPages; p += 1) {
      pageNums.push(
        `<button class="page-num-btn ${p === state.page ? "is-active" : ""}" type="button" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ""
        }>${p}</button>`
      );
    }

    paginationNav.innerHTML = `
      <span class="pagination-summary">Showing ${startNum}&ndash;${endNum} of ${totalItems} designs</span>
      <div class="catalog-pagination-bar">
        <button
          class="page-step-btn"
          type="button"
          data-page="${state.page - 1}"
          ${state.page <= 1 ? "disabled" : ""}
          aria-label="Previous page"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Prev</span>
        </button>

        <div class="pagination-pages">${pageNums.join("")}</div>

        <button
          class="page-step-btn"
          type="button"
          data-page="${state.page + 1}"
          ${state.page >= totalPages ? "disabled" : ""}
          aria-label="Next page"
        >
          <span>Next</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    `;

    paginationNav.querySelectorAll("[data-page]:not([disabled])").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextPage = Number(btn.getAttribute("data-page"));
        if (!Number.isNaN(nextPage) && nextPage >= 1 && nextPage <= totalPages) {
          state.page = nextPage;
          render();
          catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function render() {
    const filtered = getFilteredItems();
    renderActiveChips(filtered.length);

    const perPage = state.viewMode === "dense" ? 10 : 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (state.page > totalPages) {
      state.page = totalPages;
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyBox.hidden = false;
      paginationNav.innerHTML = "";
      paginationNav.hidden = true;
      return;
    }

    emptyBox.hidden = true;
    const start = (state.page - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    const assetDims = {
      "assets/Frame-1 (1).jpg": [560, 568],
      "assets/Frame-1 (2).jpg": [655, 687],
      "assets/Frame-1 (3).jpg": [637, 741],
      "assets/Frame-1 (4).jpg": [556, 725],
      "assets/Frame-1 (5).jpg": [562, 672],
      "assets/Frame-1 (6).jpg": [522, 610],
      "assets/Slide-3.jpeg": [1600, 600],
      "assets/Slide-4.jpeg": [1600, 600],
    };

    grid.setAttribute("data-view", state.viewMode);
    grid.innerHTML = pageItems
      .map((item, idx) => {
        const imgPriority = idx < 4 ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
        const dims = assetDims[item.img];
        const sizeAttrs = dims ? `width="${dims[0]}" height="${dims[1]}"` : "";
        const mediaHtml = item.img
          ? `<div class="catalog-art catalog-art--photo">
               <div class="framed-photo-preview">
                 <img src="${item.img}" ${sizeAttrs} alt="${item.name}" ${imgPriority} draggable="false" />
               </div>
             </div>`
          : `<div class="catalog-art">${item.svg}</div>`;

        const badgesHtml =
          item.badges && item.badges.length
            ? `<div class="card-badges">
                 ${item.badges
              .map((b) => {
                const lower = b.toLowerCase();
                let badgeClass = lower;
                if (lower === "best sale") badgeClass = "sale";
                else if (lower === "high demand") badgeClass = "hot";
                return `<span class="card-badge card-badge--${badgeClass}">${b}</span>`;
              })
              .join("")}
               </div>`
            : "";

        const priceHtml = item.oldPrice
          ? `<span class="product-price product-price--sale">${item.price}</span>
             <span class="product-price product-price--old">${item.oldPrice}</span>`
          : `<span class="product-price">${item.price}</span>`;

        const swatchesHtml = item.swatches && item.swatches.length
          ? `<div class="catalog-card-swatches" aria-hidden="true">
               ${item.swatches
            .map(
              (hex) =>
                `<span class="card-swatch-pill" style="background-color:${hex}"></span>`
            )
            .join("")}
             </div>`
          : "";

        return `
          <article class="catalog-card" style="animation-delay:${idx * 35}ms" data-page-idx="${idx}">
            <div class="catalog-card-thumb">
              ${badgesHtml}
              ${mediaHtml}
              <button class="catalog-card-hover-pill" type="button">
                <span>Order Now</span>
                <span class="hover-pill-circle" aria-hidden="true">+</span>
              </button>
            </div>
            <div class="catalog-card-meta">
              <span class="catalog-card-title">${item.name}</span>
              <div class="product-price-row">${priceHtml}</div>
              ${swatchesHtml}
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".catalog-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-page-idx"));
        const item = pageItems[idx];
        if (item) openWhatsAppOrder(item, card);
      });
    });

    renderPagination(filtered.length, perPage);
  }

  function clearAllFilters() {
    state.categories.clear();
    state.highlights.clear();
    state.themes.clear();
    state.priceMin = MIN_PRICE;
    state.priceMax = MAX_PRICE;
    state.sortMode = "featured";
    state.page = 1;
    syncCheckboxes();
    syncPriceUI();
    render();
  }

  filtersToggleBtn.addEventListener("click", () => {
    setSidebarOpen(!state.filtersOpen);
  });

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const parent = trigger.closest(".filter-accordion");
      if (!parent) return;
      const isOpen = parent.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  filterCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      const group = cb.getAttribute("data-filter-group");
      let targetSet = state.themes;
      if (group === "category") targetSet = state.categories;
      else if (group === "highlight") targetSet = state.highlights;
      if (cb.checked) {
        targetSet.add(cb.value);
      } else {
        targetSet.delete(cb.value);
      }
      const host = cb.closest(".filter-check-row, .finish-chip-card");
      if (host) {
        host.classList.toggle("is-selected", cb.checked);
      }
      syncQuickTabs();
      state.page = 1;
      render();
    });
  });

  quickCatButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-quick-cat") || "all";
      state.categories.clear();
      if (val !== "all") {
        state.categories.add(val);
      }
      syncCheckboxes();
      state.page = 1;
      render();
    });
  });

  priceSortButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSort = btn.getAttribute("data-price-sort") || "featured";
      state.sortMode = state.sortMode === nextSort ? "featured" : nextSort;
      syncPriceUI();
      state.page = 1;
      render();
    });
  });

  function handleMinPriceChange(raw) {
    const num = Math.max(MIN_PRICE, Math.min(Number(raw) || MIN_PRICE, state.priceMax - 100));
    state.priceMin = num;
    syncPriceUI();
    state.page = 1;
    render();
  }

  function handleMaxPriceChange(raw) {
    const num = Math.min(MAX_PRICE, Math.max(Number(raw) || MAX_PRICE, state.priceMin + 100));
    state.priceMax = num;
    syncPriceUI();
    state.page = 1;
    render();
  }

  priceRangeMin.addEventListener("input", (e) => handleMinPriceChange(e.target.value));
  priceRangeMax.addEventListener("input", (e) => handleMaxPriceChange(e.target.value));
  priceInputMin.addEventListener("change", (e) => handleMinPriceChange(e.target.value));
  priceInputMax.addEventListener("change", (e) => handleMaxPriceChange(e.target.value));

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-view") || "comfy";
      if (mode === state.viewMode) return;
      state.viewMode = mode;
      state.page = 1;
      viewButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  clearAllBtn.addEventListener("click", clearAllFilters);
  resetBtn.addEventListener("click", clearAllFilters);
  if (sidebarResetBtn) sidebarResetBtn.addEventListener("click", clearAllFilters);

  syncPriceUI();
  render();

  /* Full-Card Flowing Silk Splines + Scroll Reveal */
  const ctaBannerCard = document.getElementById("ctaBannerCard");
  const splineCanvas = document.getElementById("ctaSplineCanvas");
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (ctaBannerCard) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              ctaBannerCard.classList.add("is-in-view");
              revealObserver.unobserve(ctaBannerCard);
            }
          });
        },
        { threshold: 0.18 }
      );
      revealObserver.observe(ctaBannerCard);
    } else {
      ctaBannerCard.classList.add("is-in-view");
    }
  }

  if (ctaBannerCard && splineCanvas && typeof splineCanvas.getContext === "function") {
    const ctx = splineCanvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let pointerX = 0;
      let pointerY = 0;
      let smoothX = 0;
      let smoothY = 0;
      let t = 0;

      const resizeCanvas = () => {
        const rect = ctaBannerCard.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        splineCanvas.width = Math.round(width * dpr);
        splineCanvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const drawFlowingWave = (yRatio, amp, freq, phase, strokeStyle, lineWidth, fillGrad) => {
        const steps = 64;
        const points = [];
        for (let i = 0; i <= steps; i += 1) {
          const u = i / steps;
          const x = u * width;
          const cursorWave =
            Math.exp(-Math.pow((u - (smoothX * 0.5 + 0.5)) * 3.2, 2)) *
            smoothY *
            18;
          const y =
            height * yRatio +
            Math.sin(u * Math.PI * freq + phase) * amp +
            Math.cos(u * Math.PI * (freq * 0.55) - phase * 0.7) * (amp * 0.45) +
            cursorWave;
          points.push({ x, y });
        }

        if (fillGrad) {
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i += 1) {
            const xc = (points[i - 1].x + points[i].x) * 0.5;
            const yc = (points[i - 1].y + points[i].y) * 0.5;
            ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
          }
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.fillStyle = fillGrad;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i += 1) {
          const xc = (points[i - 1].x + points[i].x) * 0.5;
          const yc = (points[i - 1].y + points[i].y) * 0.5;
          ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
        }
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      };

      const motes = [
        { u: 0.58, v: 0.28, r: 3.2, sp: 0.7 },
        { u: 0.72, v: 0.74, r: 2.4, sp: 1.0 },
        { u: 0.85, v: 0.22, r: 3.6, sp: 0.55 },
        { u: 0.91, v: 0.62, r: 2.2, sp: 0.9 },
        { u: 0.46, v: 0.82, r: 2.6, sp: 0.65 },
        { u: 0.64, v: 0.52, r: 2.0, sp: 1.15 },
      ];

      const renderFrame = () => {
        if (!width || !height) resizeCanvas();
        ctx.clearRect(0, 0, width, height);

        smoothX += (pointerX - smoothX) * 0.08;
        smoothY += (pointerY - smoothY) * 0.08;

        const goldFill = ctx.createLinearGradient(0, height * 0.35, width, height);
        goldFill.addColorStop(0, "rgba(247, 227, 99, 0.03)");
        goldFill.addColorStop(0.65, "rgba(247, 227, 99, 0.16)");
        goldFill.addColorStop(1, "rgba(247, 227, 99, 0.06)");

        // Flowing layered Bezier spline ribbons across the full banner
        drawFlowingWave(0.66, 26, 2.2, t * 0.75, "rgba(247, 227, 99, 0.85)", 2.2, goldFill);
        drawFlowingWave(0.52, 22, 2.8, -t * 0.55 + 1.2, "rgba(20, 20, 20, 0.1)", 1.15, null);
        drawFlowingWave(0.78, 18, 1.9, t * 0.45 + 2.4, "rgba(212, 168, 67, 0.42)", 1.5, null);

        // Subtle golden floating spline motes
        motes.forEach((m, idx) => {
          const mx = m.u * width + Math.cos(t * m.sp + idx) * 14 + smoothX * 10;
          const my = m.v * height + Math.sin(t * m.sp * 1.2 + idx) * 12 + smoothY * 8;
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(247, 227, 99, 0.78)";
          ctx.fill();
        });

        if (!prefersReducedMotion) {
          t += 0.015;
          window.requestAnimationFrame(renderFrame);
        }
      };

      ctaBannerCard.addEventListener("pointermove", (e) => {
        const rect = ctaBannerCard.getBoundingClientRect();
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });

      ctaBannerCard.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
      });

      window.addEventListener("resize", resizeCanvas);
      resizeCanvas();
      renderFrame();
    }
  }
})();
