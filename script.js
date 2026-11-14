"use strict";

// --- 1. PRODUCT DATABASE ---
const products = [
  {
    id: 1,
    name: "Modern Horizontal Entry Door",
    category: "doors",
    price: 28500,
    image: "https://i.pinimg.com/736x/93/20/6f/93206f936028d1e052f915ddc58eea19.jpg",
    description: "Handmade solid African Mahogany 2.25-inch thick single entry unit with horizontal panel design."
  },
  {
    id: 2,
    name: "Modern Pivot Wooden Door",
    category: "doors",
    price: 22000,
    image: "https://i.pinimg.com/1200x/0e/38/15/0e38153a439dc68eeb1f8f1d3a7d2a04.jpg",
    description: "Contemporary architectural pivot door for main exterior entrances."
  },
  {
    id: 3,
    name: "Standard Interior Panel Door",
    category: "doors",
    price: 12500,
    image: "https://wemainteriors.co.ke/wp-content/uploads/2026/06/OS-L2-500x500-1.png",
    description: "Classic four-panel solid wood door for bedrooms and office interiors."
  },
  {
    id: 4,
    name: "Flush Plywood Door Sheet",
    category: "doors",
    price: 7500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRByT2a04TR31FpU9ZH3qIOx755SmWUh7ubI0YAIYBsjQ&s=10",
    description: "Durable light interior flush door ready for varnish or paint coating."
  },
  {
    id: 5,
    name: "Mahogany Timber (Per Foot)",
    category: "timber",
    price: 220,
    image: "https://th.bing.com/th/id/R.283d6f4bae26d73020ecc2afa82cc975?rik=s1mEEWZvc%2fiNfQ&pid=ImgRaw&r=0",
    description: "Seasoned 4x2 premium hardwood mahogany timber stock."
  },
  {
    id: 6,
    name: "Commercial Plywood (18mm Sheet)",
    category: "timber",
    price: 3200,
    image: "https://tse1.explicit.bing.net/th/id/OIP.QATmo6lgzrlqJ1d_xEKdtwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "High-density 8ft x 4ft hardwood plywood sheet for carpentry."
  },
  {
    id: 7,
    name: "Pine Timber (Per Foot)",
    category: "timber",
    price: 3200,
    image: "https://sc04.alicdn.com/kf/U9d5af5673cf04279a46f10c5635feaadk.jpg",
    description: "Quality pine timber suitable for furniture and interior woodwork."
  },
  {
    id: 8,
    name: "Heavy Duty Door Lock & Handles Set",
    category: "hardware",
    price: 950,
    image: "https://beiruthardware.co.ke/wp-content/uploads/2025/07/IMG-20250709-WA0007.jpg",
    description: "Complete brass or chrome mortise cylinder lock with matching handles."
  },
  {
    id: 9,
    name: "Clear Polyurethane Varnish (4L)",
    category: "finishes",
    price: 2500,
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=500&q=80",
    description: "Weather-resistant protective gloss varnish for outdoor doors and furniture."
  },
  {
    id: 10,
    name: "Custom Hardwood Staircase & Railings",
    category: "stairs",
    price: 45000,
    image: "https://stairsteps.ca/wp-content/uploads/2023/12/string-dress-form-2-1.jpg",
    description: "Handcrafted solid wood stairs and polished balustrade rails built to custom site measurements."
  },
  {
    id: 11,
    name: "Solid Mahogany Queen Bed Frame",
    category: "furniture",
    price: 35000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80",
    description: "Durable, elegant queen-size wooden bed frame crafted from seasoned mahogany."
  },
  {
    id: 12,
    name: "Minimalist Wooden Nightstand",
    category: "furniture",
    price: 6500,
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=500&q=80",
    description: "Compact bedside table featuring a smooth drawer and rich wood finish."
  },
  {
    id: 13,
    name: "Executive Wooden Office Desk",
    category: "furniture",
    price: 28000,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=500&q=80",
    description: "Sturdy executive office desk with built-in storage drawers and cable management ports."
  },
  {
    id: 14,
    name: "Glossy Finish Symmetrical Panel Doors",
    category: "doors",
    price: 29000,
    image: "images/doors/glossy-symmetrical-doors.jpg.png",
    description: "Freshly varnished solid timber door slabs featuring clean vertical and square panel detailing."
  },
  {
    id: 15,
    name: "Custom Entrance Door with Side Glass Window",
    category: "doors",
    price: 48000,
    image: "images/doors/entrance-door-with-sidelight.jpg.png",
    description: "Executive main entry solid wood door unit complete with an integrated textured glass sidelight panel."
  },
  {
    id: 16,
    name: "Finished Interior Doorway Frame Set",
    category: "doors",
    price: 7500,
    image: "images/doors/finished-doorway-frame-set.jpg.png",
    description: "Precision-planed solid hardwood door frames and architraves installed along a hallway."
  },
  {
    id: 17,
    name: "Luxury Diamond Glass Double Entry Doors",
    category: "doors",
    price: 65000,
    image: "images/doors/diamond-glass-double-doors.jpg.png",
    description: "Grand architectural double entry doors framed by multi-pane diamond-patterned glass sidelights."
  },
  {
    id: 18,
    name: "Workshop Unfinished Solid Timber Doors",
    category: "doors",
    price: 25000,
    image: "images/doors/workshop-unfinished-timber-doors.jpg.png",
    description: "Raw solid timber double doors undergoing final sanding and fabrication at the workshop."
  },
  {
    id: 19,
    name: "Classic High-Gloss 6-Panel Interior Door",
    category: "doors",
    price: 18500,
    image: "images/doors/classic-glossy-6panel-door.jpg.png",
    description: "Traditional six-panel solid wood interior door finished with a high-gloss protective varnish coat."
  },
  {
    id: 20,
    name: "Modern Louvered & Linear Grooved Doors",
    category: "doors",
    price: 22000,
    image: "images/doors/modern-louvered-grooved-doors.jpg.png",
    description: "Contemporary doors featuring built-in louvered ventilation slots and sleek vertical groove patterns."
  },
  {
    id: 21,
    name: "Heavy-Duty Multi-Panel Hardwood Door",
    category: "doors",
    price: 32000,
    image: "images/doors/heavy-duty-multipanel-door.jpg.png",
    description: "Sturdy multi-square-panel solid wood door custom crafted for durability and style."
  },
  {
    id: 22,
    name: "Precision-Grooved Door Frame Architrave",
    category: "doors",
    price: 3500,
    image: "images/doors/precision-grooved-frame-detail.jpg.png",
    description: "Close-up of finely milled timber door casing featuring clean decorative edge grooves."
  },
  {
    id: 23,
    name: "Asymmetric Split-Design Panel Door",
    category: "doors",
    price: 27000,
    image: "images/doors/asymmetric-split-design-door.jpg.png",
    description: "Modern door design featuring a balanced split layout of vertical panels and square blocks."
  },
  {
    id: 24,
    name: "Geometric Wood-Grain Veneer Door",
    category: "doors",
    price: 21000,
    image: "images/doors/geometric-wood-grain-door.jpg.png",
    description: "Modern interior door featuring an artistic quartered grain panel layout with clean framing lines."
  },
  {
    id: 25,
    name: "Horizontal Multi-Panel Timber Door",
    category: "doors",
    price: 17500,
    image: "images/doors/horizontal-multipanel-door.jpg.png",
    description: "Contemporary five-panel horizontal slat door design built for clean residential interiors."
  },
  {
    id: 26,
    name: "Solid Mahogany 6-Panel Rustic Door",
    category: "doors",
    price: 33000,
    image: "images/doors/solid-mahogany-6panel-rustic.jpg.png",
    description: "Heavy-duty solid timber traditional door showing rich natural wood grain patterns."
  },
  {
    id: 27,
    name: "Classic Oval-Arch Panel Room Door",
    category: "doors",
    price: 19500,
    image: "images/doors/classic-oval-arch-panel-door.jpg.png",
    description: "Bedroom door highlighted by a distinctive raised oval upper molding."
  },
  {
    id: 28,
    name: "Custom Workshop Door Frames Production",
    category: "doors",
    price: 8000,
    image: "images/doors/workshop-door-frames-stack.jpg.png",
    description: "Pre-milled solid timber door jambs stacked and ready for assembly and site delivery."
  },
  {
    id: 29,
    name: "Precision-Milled Hardwood Door Casing",
    category: "doors",
    price: 4000,
    image: "images/doors/precision-milled-door-casing.jpg.png",
    description: "Close-up of cleanly routed structural frame molding installed on a site partition."
  },
  {
    id: 30,
    name: "Modern Dark Grain Flat Flush Door",
    category: "doors",
    price: 16000,
    image: "images/doors/modern-dark-grain-flush-door.jpg.png",
    description: "Sleek dark-toned veneer flush door designed for minimalist apartments and offices."
  },
  {
    id: 31,
    name: "Architectural Slit-Inlay Wooden Door",
    category: "doors",
    price: 26000,
    image: "images/doors/architectural-slit-inlay-door.jpg.png",
    description: "Modern timber door accented with vertical matte-black linear strip inlays."
  },
  {
    id: 32,
    name: "Custom Hardwood Staircase & Railing Assembly",
    category: "stairs",
    price: 55000,
    image: "images/doors/custom-solid-hardwood-staircase-balustrade.jpg.png",
    description: "Hand-finished timber stair treads paired with custom wrought-iron balustrades."
  },
  {
    id: 33,
    name: "Pre-Hung Glass Window Door Frame",
    category: "doors",
    price: 22000,
    image: "images/doors/prehung-glass-window-frame (1).png",
    description: "Unfinished solid cedar door frame built to accommodate custom window panes."
  },
  {
    id: 34,
    name: "Milled Hardwood Door Frame Corner Joint",
    category: "doors",
    price: 4500,
    image: "images/doors/milled-door-frame-corner.jpg.png",
    description: "Close-up of precision-mitered solid timber door jamb joints with a smooth varnish finish."
  },
  {
    id: 35,
    name: "Contemporary Asymmetric Accent Panel Door",
    category: "doors",
    price: 24000,
    image: "images/doors/contemporary-asymmetric-accent-door.jpg.png",
    description: "Modern interior door featuring structured panel boxes and a diagonal grain routing line."
  },
  {
    id: 36,
    name: "Custom Multi-Grid Hardwood Entrance Door",
    category: "doors",
    price: 36000,
    image: "images/doors/custom-multigrid-entrance-door.jpg.png",
    description: "Intricately paneled solid mahogany main entrance door with multi-block square framing."
  },
  {
    id: 37,
    name: "Classic Raised Arch-Top 4-Panel Door",
    category: "doors",
    price: 19000,
    image: "images/doors/classic-raised-arch-4panel-door.jpg.png",
    description: "Traditional four-panel bedroom door featuring gracefully curved upper raised moldings."
  },
  {
    id: 38,
    name: "Modern Vertical Square-Stack Panel Door",
    category: "doors",
    price: 22500,
    image: "images/doors/modern-vertical-square-stack-door.jpg.png",
    description: "Sleek single-leaf interior door designed with a column of balanced square raised blocks."
  },
  {
    id: 39,
    name: "Hardwood Staircase Treads & Wrought Iron Rails",
    category: "stairs",
    price: 52000,
    image: "images/doors/hardwood-stairs-wrought-iron.jpg.png",
    description: "Custom wooden stair steps paired with decorative black wrought-iron balusters."
  },
  {
    id: 40,
    name: "Pre-Assembled Door Casing & Rebated Jamb",
    category: "doors",
    price: 8500,
    image: "images/doors/preassembled-door-casing-rebated.jpg.png",
    description: "High-grade rebated timber door frame built for snug interior room partitioning."
  },
  {
    id: 41,
    name: "Rustic 5-Horizontal-Panel Solid Wood Door",
    category: "doors",
    price: 20000,
    image: "images/doors/rustic-5-horizontal-panel-door.jpg.png",
    description: "Classic timber door built with five stacked horizontal rectangular panels and a warm stain."
  },
  {
    id: 42,
    name: "Dark Walnut Finish Arch-Top 5-Panel Door",
    category: "doors",
    price: 23500,
    image: "images/doors/dark-walnut-arch-5panel-door.jpg.png",
    description: "Dark-toned executive door featuring dual arched upper panels and clean lower blocks."
  },
  {
    id: 43,
    name: "Warm Mahogany Finish 6-Panel Room Door",
    category: "doors",
    price: 19500,
    image: "images/doors/warm-mahogany-6panel-room-door.jpg.png",
    description: "Symmetrical six-panel solid wood interior door with a rich glossy protective finish."
  },
  {
    id: 44,
    name: "Sunburst Half-Arch Carved Accent Door",
    category: "doors",
    price: 27500,
    image: "images/doors/sunburst-half-arch-carved-door.jpg.png",
    description: "Solid timber interior door featuring a half-circle sunburst carving and classic panel lines."
  },
  {
    id: 45,
    name: "Executive Grand Entrance Double Door Set",
    category: "doors",
    price: 72000,
    image: "images/doors/executive-grand-entrance-double-door.jpg.png",
    description: "Solid mahogany double-door unit featuring multi-pane glass sidelights and transom windows."
  },
  {
    id: 46,
    name: "Modern Horizontal Slit-Inlay Entry Door",
    category: "doors",
    price: 34000,
    image: "images/doors/modern-horizontal-slit-inlay-door.jpg.png",
    description: "Contemporary single entry door accented with horizontal shadow lines and a long metal pull handle."
  },
  {
    id: 47,
    name: "Finished Milled Door Jamb Timber Sets",
    category: "doors",
    price: 9000,
    image: "images/doors/finished-milled-door-jamb-sets.jpg.png",
    description: "Stained and varnished custom-grooved wooden door frames ready for on-site fitting."
  },
  {
    id: 48,
    name: "Sleek Minimalist Horizontal Panel Door",
    category: "doors",
    price: 26500,
    image: "images/doors/sleek-minimalist-horizontal-panel-door.jpg.png",
    description: "Rich dark-toned modern door designed with even horizontal segments for executive interiors."
  },
  {
    id: 49,
    name: "Workshop Custom Door Frame Assembly Area",
    category: "doors",
    price: 8200,
    image: "images/doors/workshop-custom-door-frame-assembly.jpg.png",
    description: "Natural pine and stained hardwood door casings shown under construction at the workshop."
  },
  {
    id: 50,
    name: "Luxury Diamond Glass Classic Entrance Door",
    category: "doors",
    price: 68000,
    image: "images/doors/luxury-diamond-glass-classic-entrance.jpg.png",
    description: "Premium solid wood main door surrounded by symmetrical diamond-patterned glass sidelights."
  },
  {
    id: 51,
    name: "Custom Solid Hardwood Staircase & Balustrade",
    category: "stairs",
    price: 58000,
    image: "images/doors/custom-solid-hardwood-staircase-balustrade.jpg.png",
    description: "Polished wooden stair treads featuring matching vertical timber balusters."
  },
  {
    id: 52,
    name: "Classic French-Style Window & Door Shutters",
    category: "doors",
    price: 31000,
    image: "images/doors/classic-french-style-window-shutters.jpg.png",
    description: "Double-hinged wooden glass doors flanked by operational louvered or paneled exterior shutters."
  },
  {
    id: 53,
    name: "Titan Flush Hinge (Antique Bronze)",
    category: "hardware",
    price: 1200,
    image: "images/hardware/{5CD81A6C-F4C0-44C0-B5AB-56263B2A62AB}.png",
    description: "Antique bronze heavy-duty steel hinge with an interlocking non-mortise design."
  },
  {
    id: 54,
    name: "Heritage Lockset (Brushed Antique Gold)",
    category: "hardware",
    price: 4500,
    image: "images/hardware/{8BC053B4-4E42-4A68-ADD9-0FD62DBDBF6B}.png",
    description: "Antique gold mortise lockset with a traditional wave lever and keyed cylinder."
  },
  {
    id: 55,
    name: "Imperial Lockset (Vintage Pewter)",
    category: "hardware",
    price: 4500,
    image: "images/hardware/{99E82DBA-D584-44E9-B8C8-BCBCB1FC381A}.png",
    description: "Pewter-finish door handle lockset with a curved lever and multi-key cylinder."
  },
  {
    id: 56,
    name: "Sterling Flush Hinge (Satin Stainless)",
    category: "hardware",
    price: 1500,
    image: "images/hardware/{B13D1C70-E359-40F4-9F8E-FE772DE51B61}.png",
    description: "Satin stainless steel non-mortise hinge designed for alignment and rust resistance."
  },
  {
    id: 57,
    name: "Stealth Lockset (Matte Obsidian Black)",
    category: "hardware",
    price: 4800,
    image: "images/hardware/{B1597DC2-FF7F-4560-927A-B00F47A17466}.png",
    description: "Matte black handle lockset with a heavy-duty internal deadlock box."
  },
  {
    id: 58,
    name: "Hearthstone Walnut Bar Countertop",
    category: "finishes",
    price: 38000,
    image: "images/{6C22A6AA-5C07-415C-8AF9-4578CCE4BEC2}.png",
    description: "Deep-toned solid timber breakfast bar countertop with a smooth bullnose edge and natural grain."
  },
  {
    id: 59,
    name: "Mosaic Basketweave Parquet Flooring",
    category: "finishes",
    price: 4500,
    image: "images/{D9DE8914-DDA3-4811-8CED-CC6513C3BE72}.png",
    description: "Interlocking square basketweave wooden parquet tiles for a warm geometric floor pattern."
  },
  {
    id: 60,
    name: "Herringbone Polished Timber Hardwood",
    category: "finishes",
    price: 5200,
    image: "images/{DA0FD4AF-2FC6-40B1-AD80-7C5E9D1F76BD}.png",
    description: "Glossy hardwood flooring arranged in a herringbone pattern with natural golden-brown tones."
  },
  {
    id: 61,
    name: "Amber Mahogany Butcher Block Surface",
    category: "finishes",
    price: 34000,
    image: "images/{E4A5F5A1-E414-431A-890A-C06750C669DD}.png",
    description: "Honey-red mahogany countertop slab with finger-joint construction and a rounded edge."
  }
];

// --- 2. GLOBAL STATE ---
function loadSavedCart() {
  try {
    const savedItems = JSON.parse(localStorage.getItem("stemash-order") || "[]");
    if (!Array.isArray(savedItems)) return [];
    return savedItems.reduce((items, savedItem) => {
      const product = products.find(item => item.id === Number(savedItem.id));
      const quantity = Number(savedItem.qty);
      if (product && Number.isSafeInteger(quantity) && quantity > 0) {
        items.push({ ...product, qty: quantity });
      }
      return items;
    }, []);
  } catch (error) {
    console.warn("Unable to restore the saved order from this browser.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("stemash-order", JSON.stringify(cart.map(item => ({ id: item.id, qty: item.qty }))));
  } catch (error) {
    console.warn("Unable to save the current order in this browser.", error);
  }
}

let cart = loadSavedCart();
let activeModalProduct = null;
let currentCatalogItems = products;
let currentCatalogPage = 1;
const productsPerPage = 12;

function formatPrice(amount) {
  return `KSh ${amount.toLocaleString()}`;
}

// --- 3. INITIALIZATION & CATALOG RENDER ---
function renderCatalog(items, page = 1) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  currentCatalogItems = items;
  const pageCount = Math.max(1, Math.ceil(items.length / productsPerPage));
  currentCatalogPage = Math.min(Math.max(1, page), pageCount);
  const firstProductIndex = (currentCatalogPage - 1) * productsPerPage;
  const visibleItems = items.slice(firstProductIndex, firstProductIndex + productsPerPage);

  grid.replaceChildren();
  if (items.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "catalog-empty";
    emptyMessage.textContent = "No products match your search.";
    grid.appendChild(emptyMessage);
    renderCatalogPagination(0, pageCount);
    return;
  }

  visibleItems.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";
    image.style.cursor = "pointer";
    image.addEventListener("click", () => openProductModal(product.id));

    const details = document.createElement("div");
    details.className = "product-details";

    const title = document.createElement("div");
    title.className = "product-title";
    title.textContent = product.name;
    title.style.cursor = "pointer";
    title.addEventListener("click", () => openProductModal(product.id));

    const description = document.createElement("div");
    description.className = "product-desc";
    description.textContent = product.description;

    const price = document.createElement("div");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "btn btn-primary";
    addButton.type = "button";
    addButton.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i> Add to Cart';
    addButton.addEventListener("click", () => addToCart(product.id));

    details.append(title, description, price, addButton);
    card.append(image, details);
    grid.appendChild(card);
  });

  renderCatalogPagination(items.length, pageCount, firstProductIndex);
}

function renderCatalogPagination(totalItems, pageCount, firstProductIndex = 0) {
  const pagination = document.getElementById("catalog-pagination");
  if (!pagination) return;

  pagination.replaceChildren();
  if (totalItems === 0) {
    pagination.hidden = true;
    return;
  }

  pagination.hidden = false;
  const summary = document.createElement("p");
  summary.className = "catalog-pagination-summary";
  summary.textContent = `Showing ${firstProductIndex + 1}\u2013${Math.min(firstProductIndex + productsPerPage, totalItems)} of ${totalItems} products`;
  pagination.appendChild(summary);

  if (pageCount <= 1) return;

  const controls = document.createElement("div");
  controls.className = "catalog-pagination-controls";
  controls.setAttribute("role", "navigation");
  controls.setAttribute("aria-label", "Product pages");

  const addPageButton = (page, label, options = {}, text = label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "catalog-page-button";
    if (options.arrow) button.classList.add("catalog-page-arrow");
    if (options.active) {
      button.classList.add("active");
      button.setAttribute("aria-current", "page");
    }
    if (options.disabled) button.disabled = true;
    button.setAttribute("aria-label", label);
    button.textContent = text;
    if (!options.disabled && !options.active) {
      button.addEventListener("click", () => {
        renderCatalog(currentCatalogItems, page);
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    controls.appendChild(button);
  };

  const addEllipsis = () => {
    const ellipsis = document.createElement("span");
    ellipsis.className = "catalog-page-ellipsis";
    ellipsis.textContent = "...";
    controls.appendChild(ellipsis);
  };

  addPageButton(currentCatalogPage - 1, "Previous page", { disabled: currentCatalogPage === 1, arrow: true }, "\u2190 Previous");
  let pages;
  if (pageCount <= 5) {
    pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  } else if (currentCatalogPage <= 3) {
    pages = [1, 2, 3, "ellipsis", pageCount];
  } else if (currentCatalogPage >= pageCount - 2) {
    pages = [1, "ellipsis", pageCount - 2, pageCount - 1, pageCount];
  } else {
    pages = [1, "ellipsis", currentCatalogPage - 1, currentCatalogPage, currentCatalogPage + 1, "ellipsis", pageCount];
  }

  pages.forEach(page => {
    if (page === "ellipsis") {
      addEllipsis();
    } else {
      addPageButton(page, String(page), { active: page === currentCatalogPage });
    }
  });
  addPageButton(currentCatalogPage + 1, "Next page", { disabled: currentCatalogPage === pageCount, arrow: true }, "Next \u2192");
  pagination.appendChild(controls);
}

document.addEventListener("DOMContentLoaded", () => {
  const catalogFilter = document.querySelector(".catalog-filter");
  const syncCatalogFilterLayout = () => {
    if (catalogFilter && window.matchMedia("(min-width: 769px)").matches) {
      catalogFilter.open = true;
    } else if (catalogFilter) {
      catalogFilter.open = false;
    }
  };
  syncCatalogFilterLayout();
  window.addEventListener("resize", syncCatalogFilterLayout, { passive: true });

  document.querySelectorAll(".inquiry-drawer-overlay").forEach(drawer => {
    drawer.addEventListener("click", event => {
      if (event.target === drawer) closeInquiryDrawer();
    });
  });
  document.querySelectorAll(".inquiry-form").forEach(form => {
    form.addEventListener("submit", handleInquiryFormSubmit);
  });
  setCallbackDateMinimum();
  document.addEventListener("keydown", event => {
    if (!activeInquiryDrawer) return;
    if (event.key === "Escape") {
      closeInquiryDrawer();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = [...activeInquiryDrawer.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
    )].filter(element => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      activeInquiryDrawer.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const search = document.getElementById("catalog-search-input");
  const searchResults = document.getElementById("catalog-search-results");
  document.querySelectorAll("[data-category-count]").forEach(element => {
    const category = element.dataset.categoryCount;
    const count = products.filter(product => product.category === category).length;
    element.textContent = `${count} products`;
  });
  search?.addEventListener("input", filterCatalogSearch);
  search?.addEventListener("keydown", event => {
    if (event.key === "Escape" && searchResults) {
      searchResults.hidden = true;
      search.setAttribute("aria-expanded", "false");
    } else if (event.key === "Enter") {
      searchResults?.querySelector(".catalog-search-result")?.click();
    }
  });
  document.addEventListener("click", event => {
    if (event.target instanceof Node && !document.getElementById("catalog-search")?.contains(event.target)) {
      if (searchResults) searchResults.hidden = true;
      search?.setAttribute("aria-expanded", "false");
    }
  });
  const requestedCategory = new URLSearchParams(window.location.search).get("cat");
  const availableCategories = ["all", "doors", "timber", "doors-timber", "furniture", "stairs", "hardware", "varnishes"];
  if (requestedCategory && availableCategories.includes(requestedCategory)) {
    filterCatalog(requestedCategory);
  } else {
    renderCatalog(products);
  }
  updateCartUI();
});

// --- 4. CATALOG FILTERING & LIVE SEARCH ---
function filterCatalog(category, button) {
  const normalizedCategory = category === "varnishes" ? "finishes" : category;
  document.querySelectorAll(".filter-btn").forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  const activeButton = button || document.querySelector(`.filter-btn[data-category="${normalizedCategory}"]`);
  activeButton?.classList.add("active");
  activeButton?.setAttribute("aria-pressed", "true");
  if (window.matchMedia("(max-width: 768px)").matches) {
    const catalogFilter = document.querySelector(".catalog-filter");
    if (catalogFilter) catalogFilter.open = false;
  }

  const search = document.getElementById("catalog-search-input");
  if (search) search.value = "";
  const searchResults = document.getElementById("catalog-search-results");
  if (searchResults) searchResults.hidden = true;
  const visibleProducts = normalizedCategory === "all"
    ? products
    : normalizedCategory === "doors-timber"
      ? products.filter(item => item.category === "doors" || item.category === "timber")
      : products.filter(item => item.category === normalizedCategory);
  renderCatalog(visibleProducts);
}

function filterCatalogSearch() {
  const input = document.getElementById("catalog-search-input");
  if (!input) return;

  const query = input.value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) || [];
  const matches = products.filter(product => {
    const searchableText = `${product.name} ${product.category} ${product.description}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    return query.every(term => searchableText.includes(term));
  });

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.remove("active");
    button.setAttribute("aria-pressed", "false");
  });
  renderCatalog(matches);
  renderSearchSuggestions(query, matches);
}

function renderSearchSuggestions(query, matches) {
  const input = document.getElementById("catalog-search-input");
  const results = document.getElementById("catalog-search-results");
  if (!input || !results) return;

  results.replaceChildren();
  if (query.length === 0) {
    results.hidden = true;
    input.setAttribute("aria-expanded", "false");
    return;
  }

  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "catalog-search-empty";
    empty.textContent = "No products found. Try another search.";
    results.appendChild(empty);
  } else {
    matches.slice(0, 8).forEach(product => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "catalog-search-result";
      option.setAttribute("role", "option");

      const name = document.createElement("span");
      name.className = "catalog-search-result-name";
      name.textContent = product.name;
      const details = document.createElement("span");
      details.className = "catalog-search-result-details";
      details.textContent = `${product.category} Â· ${formatPrice(product.price)}`;
      option.append(name, details);
      option.addEventListener("click", () => {
        results.hidden = true;
        input.setAttribute("aria-expanded", "false");
        openProductModal(product.id);
      });
      results.appendChild(option);
    });
  }

  results.hidden = false;
  input.setAttribute("aria-expanded", "true");
}

// --- 5. SHOPPING CART LOGIC ---
function addToCart(productId, quantity = 1) {
  const product = products.find(item => item.id === Number(productId));
  if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return;

  const item = cart.find(entry => entry.id === product.id);
  if (item) {
    item.qty += quantity;
  } else {
    cart.push({ ...product, qty: quantity });
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const count = document.getElementById("cart-count");
  const container = document.getElementById("cart-items-container");
  const totalElement = document.getElementById("cart-total-price");
  if (!count || !container || !totalElement) return;

  count.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  container.replaceChildren();
  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Your cart is empty.";
    container.appendChild(empty);
  }

  let total = 0;
  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    const description = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const quantity = document.createElement("small");
    quantity.textContent = `${formatPrice(item.price)} x ${item.qty}`;
    description.append(name, document.createElement("br"), quantity);

    const controls = document.createElement("div");
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "-";
    decrease.setAttribute("aria-label", `Remove one ${item.name}`);
    decrease.addEventListener("click", () => changeCartQty(index, -1));
    const qty = document.createElement("span");
    qty.textContent = ` ${item.qty} `;
    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `Add one ${item.name}`);
    increase.addEventListener("click", () => changeCartQty(index, 1));
    controls.append(decrease, qty, increase);

    const itemTotal = document.createElement("strong");
    itemTotal.textContent = formatPrice(subtotal);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeCartItem(index));

    const itemActions = document.createElement("div");
    itemActions.append(itemTotal, remove);
    row.append(description, controls, itemActions);
    container.appendChild(row);
  });

  totalElement.textContent = formatPrice(total);
}

function changeCartQty(index, change) {
  const item = cart[index];
  if (!item || !Number.isInteger(change)) return;
  item.qty += change;
  if (item.qty <= 0) cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function removeCartItem(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function toggleCartModal() {
  const modal = document.getElementById("cart-modal");
  if (!modal) return;
  const isOpen = modal.style.display === "flex";
  modal.style.display = isOpen ? "none" : "flex";
  if (!isOpen) updateCartUI();
}

function checkoutViaWhatsApp() {
  if (cart.length === 0) {
    alert("Please add items to your cart before checking out.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const lines = cart.map(item => `- ${item.name} (x${item.qty}): ${formatPrice(item.price * item.qty)}`);
  const message = [
    "Hello Stemash Woodworks, I would like to place an order:",
    "",
    ...lines,
    "",
    `Total Amount: ${formatPrice(total)}`,
    "",
    "Please let me know about delivery or pickup at Eastern Bypass."
  ].join("\n");
  window.open(`https://wa.me/254725555655?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

// --- 6. CUSTOM WOODWORK AND SITE VISIT DRAWERS ---
let activeInquiryDrawer = null;
let inquiryDrawerTrigger = null;

function openInquiryDrawer(type, productType) {
  const drawer = document.getElementById(type === "visit" ? "visit-drawer" : "custom-drawer");
  if (!drawer) return;

  if (activeInquiryDrawer) closeInquiryDrawer();
  if (productType) {
    const productTypeField = drawer.querySelector('select[name="product_type"]');
    if (productTypeField) productTypeField.value = productType;
  }
  inquiryDrawerTrigger = document.activeElement;
  activeInquiryDrawer = drawer;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("inquiry-drawer-open");
  drawer.querySelector(".inquiry-drawer-close")?.focus();
}

function closeInquiryDrawer() {
  if (!activeInquiryDrawer) return;

  const drawer = activeInquiryDrawer;
  activeInquiryDrawer = null;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("inquiry-drawer-open");
  inquiryDrawerTrigger?.focus();
  inquiryDrawerTrigger = null;
}

async function handleInquiryFormSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector(".inquiry-form-status");
  const submitButton = form.querySelector('button[type="submit"]');
  if (!status || !submitButton) return;

  submitButton.disabled = true;
  status.textContent = "Sending your details...";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      status.textContent = "We couldn't send your details. Please try again or contact us by phone.";
      return;
    }

    form.reset();
    status.textContent = "Thank you. Your details have been sent, and our team will be in touch.";
  } catch {
    status.textContent = "A connection issue prevented sending. Please check your internet and try again.";
  } finally {
    submitButton.disabled = false;
  }
}

// --- 7. LIVE CUSTOMER CARE & LEAD COLLECTOR ---
const chatbotState = {
  leadFlow: null,
  leadStep: "idle",
  userName: "",
  userPhone: "",
  pendingQuestion: "",
  awaitingCustomDetails: false,
  greeted: false
};

const chatbotGreeting = "Habari! Welcome to Stemash Woodworks & Hardware 🪵. Are you looking for custom doors, timber, plywood, varnishes, or hardware today? Let me know how I can help!";

function toggleChatWindow() {
  const box = document.getElementById("chat-window-box");
  if (!box) return;
  const open = box.style.display !== "flex";
  box.style.display = open ? "flex" : "none";
  box.classList.toggle("is-open", open);
  document.querySelector(".chat-widget-toggle")?.setAttribute("aria-expanded", String(open));
  if (open) {
    showChatGreeting();
    document.getElementById("chat-input")?.focus();
  }
}

function setCallbackDateMinimum() {
  const dateInput = document.getElementById("callback-date");
  if (!dateInput) return;
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateInput.min = localDate;
}

function showChatCallbackForm() {
  const messages = document.getElementById("chat-messages-container");
  const callbackTrigger = document.querySelector(".chat-callback-trigger");
  const callbackForm = document.getElementById("chat-callback-form");
  const inputArea = document.querySelector(".chat-input-area");
  if (!messages || !callbackTrigger || !callbackForm || !inputArea) return;

  setCallbackDateMinimum();
  messages.hidden = true;
  callbackTrigger.hidden = true;
  inputArea.hidden = true;
  callbackForm.hidden = false;
  callbackTrigger.setAttribute("aria-expanded", "true");
  callbackForm.querySelector("#callback-name")?.focus();
}

function hideChatCallbackForm() {
  const messages = document.getElementById("chat-messages-container");
  const callbackTrigger = document.querySelector(".chat-callback-trigger");
  const callbackForm = document.getElementById("chat-callback-form");
  const inputArea = document.querySelector(".chat-input-area");
  if (!messages || !callbackTrigger || !callbackForm || !inputArea) return;

  callbackForm.hidden = true;
  messages.hidden = false;
  callbackTrigger.hidden = false;
  inputArea.hidden = false;
  callbackTrigger.setAttribute("aria-expanded", "false");
  document.getElementById("chat-input")?.focus();
}

let reviewsDialogTrigger = null;

function openReviewsModal() {
  const modal = document.getElementById("reviews-modal");
  if (!modal) return;
  reviewsDialogTrigger = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector(".reviews-close")?.focus();
}

function closeReviewsModal() {
  const modal = document.getElementById("reviews-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  reviewsDialogTrigger?.focus();
  reviewsDialogTrigger = null;
}

function initCollectionSlideshow() {
  const slides = [...document.querySelectorAll(".collection-preview-image")];
  const counter = document.querySelector(".preview-index");
  if (slides.length < 2 || !counter) return;

  let activeIndex = 0;
  window.setInterval(() => {
    slides[activeIndex].classList.remove("is-active");
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add("is-active");
    counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  }, 4200);
}

function showChatGreeting() {
  if (chatbotState.greeted) return;
  appendChatMessage(chatbotGreeting, "bot");
  chatbotState.greeted = true;
}

function handleChatKeypress(event) {
  if (event.key === "Enter") handleChatSubmit();
}

function handleChatSubmit() {
  const input = document.getElementById("chat-input");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  appendChatMessage(text, "user");
  input.value = "";
  processChatResponse(text);
}

function appendChatMessage(message, sender) {
  const container = document.getElementById("chat-messages-container");
  if (!container) return;
  const row = document.createElement("div");
  row.style.textAlign = sender === "user" ? "right" : "left";
  const bubble = document.createElement("div");
  bubble.style.cssText = "display:inline-block;padding:10px 14px;border-radius:12px;max-width:85%;font-size:.9rem;line-height:1.4;white-space:pre-wrap;";
  bubble.style.backgroundColor = sender === "user" ? "#d4a373" : "#f0e6df";
  bubble.style.color = sender === "user" ? "#ffffff" : "#2b1810";
  bubble.textContent = message;
  row.appendChild(bubble);
  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
}

function appendChatProductResults(matches) {
  const container = document.getElementById("chat-messages-container");
  if (!container) return;

  const response = document.createElement("div");
  response.className = "chat-product-results";
  const intro = document.createElement("p");
  intro.textContent = "Here are the closest matches from our products:";
  response.appendChild(intro);

  matches.slice(0, 3).forEach(product => {
    const card = document.createElement("article");
    card.className = "chat-product-card";

    const name = document.createElement("strong");
    name.textContent = product.name;
    const price = document.createElement("span");
    price.className = "chat-product-price";
    price.textContent = formatPrice(product.price);
    const availability = document.createElement("span");
    availability.className = "chat-product-availability";
    availability.textContent = "Availability: Please confirm current stock with our workshop.";

    const actions = document.createElement("div");
    actions.className = "chat-product-actions";
    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.textContent = "Add to Cart";
    addButton.addEventListener("click", () => {
      addToCart(product.id);
      appendChatMessage(`${product.name} has been added to your order.`, "bot");
    });

    const message = [
      "Hello Stemash Woodworks, I am interested in this product:",
      `Product: ${product.name}`,
      `Price: ${formatPrice(product.price)}`,
      "Please confirm current stock and advise on delivery.",
      chatbotState.userName ? `Name: ${chatbotState.userName}` : "",
      chatbotState.userPhone ? `Phone / WhatsApp: ${chatbotState.userPhone}` : ""
    ].filter(Boolean).join("\n");
    const whatsappLink = document.createElement("a");
    whatsappLink.href = `https://wa.me/254725555655?text=${encodeURIComponent(message)}`;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener";
    whatsappLink.textContent = "Confirm on WhatsApp";

    actions.append(addButton, whatsappLink);
    card.append(name, price, availability, actions);
    response.appendChild(card);
  });

  container.appendChild(response);
  container.scrollTop = container.scrollHeight;
}

function appendChatActionLink(label, href) {
  const container = document.getElementById("chat-messages-container");
  if (!container) return;
  const wrapper = document.createElement("div");
  wrapper.className = "chat-action-link-wrap";
  const link = document.createElement("a");
  link.className = "chat-action-link";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = label;
  wrapper.appendChild(link);
  container.appendChild(wrapper);
  container.scrollTop = container.scrollHeight;
}

function searchCatalog(query) {
  const ignoredWords = new Set([
    "a", "an", "and", "are", "do", "for", "how", "i", "in", "is", "it",
    "me", "of", "on", "please", "price", "prices", "the", "what", "with",
    "available", "availability", "stock", "out"
  ]);
  const words = query.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter(word => word.length > 1 && !ignoredWords.has(word)) || [];
  if (words.length === 0) return [];
  return products
    .map(product => {
      const name = product.name.toLowerCase();
      const content = `${name} ${product.category.toLowerCase()} ${product.description.toLowerCase()}`;
      const score = words.reduce((total, word) => total + (content.includes(word) ? 1 : 0), 0)
        + (name.includes(words.join(" ")) ? 2 : 0);
      return { product, score };
    })
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(result => result.product);
}

function processChatResponse(text, skipLeadCapture = false) {
  const normalized = text.toLowerCase().trim();
  if (chatbotState.leadStep !== "idle") {
    handleChatLeadCapture(text);
    return;
  }

  if (chatbotState.awaitingCustomDetails) {
    chatbotState.awaitingCustomDetails = false;
    const message = [
      "CUSTOM WOODWORK REQUEST",
      `Name: ${chatbotState.userName}`,
      `Phone / WhatsApp: ${chatbotState.userPhone}`,
      `Project details: ${text}`
    ].join("\n");
    appendChatMessage("Thank you! I have prepared your project details. Send them to our workshop on WhatsApp to request a quotation.", "bot");
    appendChatActionLink("Send custom request on WhatsApp", `https://wa.me/254725555655?text=${encodeURIComponent(message)}`);
    return;
  }

  if (["call me", "speak to human", "talk to agent", "callback", "call back", "call-back"].some(term => normalized.includes(term))) {
    showChatCallbackForm();
    return;
  }

  const buyingIntent = /\b(buy|purchase|order|quote|quotation|price|cost|how much|custom|measurement|measurements|sizing|interested|need|want|looking for)\b/i.test(normalized);
  if (!skipLeadCapture && buyingIntent && (!chatbotState.userName || !chatbotState.userPhone)) {
    startChatLeadCapture("inquiry", text);
    return;
  }

  if (["custom", "measurement", "measurements", "sizing", "blueprint", "dimensions"].some(term => normalized.includes(term))) {
    chatbotState.awaitingCustomDetails = true;
    appendChatMessage("We can help with custom woodwork and measurements. Please tell me the product type and approximate dimensions, or use the custom request form on this page. 📐", "bot");
    return;
  }

  const matches = searchCatalog(text);
  if (matches.length > 0) {
    appendChatProductResults(matches);
    return;
  }

  if (["hi", "hello", "hey", "habari", "good morning", "good afternoon", "good evening"].some(term => normalized === term || normalized.startsWith(`${term} `))) {
    appendChatMessage("Karibu! Tell me what you are looking for, and I will check our products for you.", "bot");
    return;
  }

  if (["where", "location", "bypass", "visit", "shop"].some(term => normalized.includes(term))) {
    appendChatMessage("You can find us on Eastern Bypass, next to M Series Hotel. Call +254 725 555 655 or visit our contact page for directions. 📍", "bot");
    appendChatActionLink("Open contact details", "contact.html");
    return;
  }

  appendChatMessage("I can help find doors, timber, plywood, varnishes, hardware, furniture, and stairs. What product or project do you have in mind?", "bot");
}

function startChatLeadCapture(flow, question) {
  chatbotState.leadFlow = flow;
  chatbotState.pendingQuestion = question;
  if (!chatbotState.userName) {
    chatbotState.leadStep = "name";
    appendChatMessage("I would be happy to help. What name should I use for your request?", "bot");
  } else if (!chatbotState.userPhone) {
    chatbotState.leadStep = "phone";
    appendChatMessage(`Thanks, ${chatbotState.userName}. What phone number or WhatsApp contact can our workshop use to follow up?`, "bot");
  } else {
    continueChatLeadCapture();
  }
}

function handleChatLeadCapture(text) {
  if (chatbotState.leadStep === "name") {
    chatbotState.userName = text;
    chatbotState.leadStep = "phone";
    appendChatMessage(`Thanks, ${text}. What phone number or WhatsApp contact can our workshop use to follow up?`, "bot");
    return;
  }

  const phoneDigits = text.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    appendChatMessage("Please enter a valid phone or WhatsApp number, including the country code if possible.", "bot");
    return;
  }

  chatbotState.userPhone = text;
  continueChatLeadCapture();
}

function continueChatLeadCapture() {
  chatbotState.leadStep = "idle";
  const pendingQuestion = chatbotState.pendingQuestion;
  chatbotState.pendingQuestion = "";
  chatbotState.leadFlow = null;
  appendChatMessage(`Thanks, ${chatbotState.userName}. I have your contact for this chat. Let me check our products.`, "bot");
  if (pendingQuestion) processChatResponse(pendingQuestion, true);
}

// --- 8. PRODUCT QUICK VIEW MODAL FUNCTIONS ---

function openProductModal(productId) {
  activeModalProduct = products.find(p => p.id === productId);
  if (!activeModalProduct) return;

  document.getElementById("modal-img").src = activeModalProduct.image;
  document.getElementById("modal-title").innerText = activeModalProduct.name;
  document.getElementById("modal-category").innerText = activeModalProduct.category;
  document.getElementById("modal-description").innerText = activeModalProduct.description;
  document.getElementById("modal-price").innerText = `KSh ${activeModalProduct.price.toLocaleString()}`;
  document.getElementById("modal-qty").value = 1;
  
  // Clear any previous notes when opening a new modal
  const noteInput = document.getElementById("modal-user-notes");
  if (noteInput) noteInput.value = "";

  updateModalTotal();

  const modal = document.getElementById("product-modal");
  modal.style.display = "flex";
}

function closeProductModal() {
  document.getElementById("product-modal").style.display = "none";
}

function adjustModalQty(delta) {
  const qtyInput = document.getElementById("modal-qty");
  let currentVal = parseInt(qtyInput.value) || 1;
  currentVal += delta;
  if (currentVal < 1) currentVal = 1;
  qtyInput.value = currentVal;
  updateModalTotal();
}

function updateModalTotal() {
  if (!activeModalProduct) return;
  const qty = parseInt(document.getElementById("modal-qty").value) || 1;
  const total = activeModalProduct.price * qty;
  document.getElementById("modal-total-preview").innerText = `Total: KSh ${total.toLocaleString()}`;
}

// Add the selected product to the cart.
function confirmAddToCart() {
  if (!activeModalProduct) return;
  const qty = parseInt(document.getElementById("modal-qty").value) || 1;
  const userNotes = document.getElementById("modal-user-notes") ? document.getElementById("modal-user-notes").value.trim() : "";
  
  addToCart(activeModalProduct.id, qty);
  closeProductModal();
  toggleCartModal();
}

// Send the selected product details by WhatsApp.
function directModalWhatsApp() {
  if (!activeModalProduct) return;
  const qty = parseInt(document.getElementById("modal-qty").value) || 1;
  const userNotes = document.getElementById("modal-user-notes") ? document.getElementById("modal-user-notes").value.trim() : "";
  
  let msg = `Hello Stemash Woodworks!\n\nI am interested in:\n- *${activeModalProduct.name}*\n- Category: ${activeModalProduct.category}\n- Quantity: ${qty}\n- Total Price: KSh ${(activeModalProduct.price * qty).toLocaleString()}`;
  
  if (userNotes) {
    msg += `\n- *Notes / Delivery:* ${userNotes}`;
  }
  
  msg += `\n\nCould you please advise on availability and fitting/delivery details?`;

  window.open(`https://wa.me/254725555655?text=${encodeURIComponent(msg)}`, '_blank');
}
// --- 10. HERO SLIDESHOW AUTOMATION ---
// The hero gallery animation is defined by the scrollSlider keyframes in stylee.css.
// --- CATEGORY CARD AUTOMATIC SLIDESHOW ---
function initCategoryCardSlideshows() {
  const cards = document.querySelectorAll('.cat-card');
  
  cards.forEach(card => {
    const slides = card.querySelectorAll('.cat-slide');
    if (slides.length <= 1) return;
    
    let currentIndex = 0;
    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, 4000); // Swaps every 4 seconds
  });
}

// Trigger slideshow initialization after DOM loads
document.addEventListener('DOMContentLoaded', () => {
  initCategoryCardSlideshows();
  initCollectionSlideshow();
  document.getElementById("reviews-modal")?.addEventListener("click", event => {
    if (event.target === event.currentTarget) closeReviewsModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.getElementById("reviews-modal")?.classList.contains("is-open")) {
      closeReviewsModal();
    }
  });
});
