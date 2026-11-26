const WHATSAPP_NUMBER = "923001234567";

const services = [
  { name:"Bridal Makeup", category:"Makeup", desc:"Traditional Pakistani bridal makeup with full coverage, gold-toned eyes and a rich lip.", price:"PKR 65,000", img:"https://images.pexels.com/photos/8701889/pexels-photo-8701889.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Party Makeup", category:"Makeup", desc:"Elegant evening makeup with a flawless base, shimmering eyes and a soft glam finish.", price:"PKR 18,500", img:"https://images.pexels.com/photos/35485407/pexels-photo-35485407.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Engagement Makeup", category:"Makeup", desc:"A romantic engagement look with dewy skin, rose-gold eyes and a luminous blush.", price:"PKR 35,000", img:"https://images.pexels.com/photos/29460546/pexels-photo-29460546.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Walima Makeup", category:"Makeup", desc:"Soft glam bridal makeup with a luminous base, champagne eyes and a nude-pink lip.", price:"PKR 45,000", img:"https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Nikkah Makeup", category:"Makeup", desc:"Elegant natural bridal makeup with soft-focus glow, peach tones and a timeless finish.", price:"PKR 35,000", img:"https://images.pexels.com/photos/3373746/pexels-photo-3373746.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"HD Makeup", category:"Makeup", desc:"High-definition makeup engineered for photography and film: poreless, radiant and long-wearing.", price:"PKR 25,000", img:"https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Airbrush Makeup", category:"Makeup", desc:"A weightless, second-skin airbrush finish designed to remain flawless for up to 16 hours.", price:"PKR 30,000", img:"https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Mehndi", category:"Mehndi", desc:"Traditional bridal mehndi with intricate motifs, rich detail and deep, lasting stains.", price:"PKR 15,000", img:"https://images.pexels.com/photos/5912570/pexels-photo-5912570.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Arabic Mehndi", category:"Mehndi", desc:"Bold florals and flowing vines created with an elegant, modern Arabic henna style.", price:"PKR 8,000", img:"https://images.pexels.com/photos/30868058/pexels-photo-30868058.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Bridal Full Hand Mehndi", category:"Mehndi", desc:"Detailed front and back hand coverage with refined Pakistani motifs for the bride.", price:"PKR 25,000", img:"https://images.pexels.com/photos/6135615/pexels-photo-6135615.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Hair Styling", category:"Hair", desc:"Professional event hairstyling including blowouts, polished curls, updos and sleek finishes.", price:"PKR 5,000", img:"https://images.pexels.com/photos/10479671/pexels-photo-10479671.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Bridal Hairstyle", category:"Hair", desc:"Luxury bridal hair with fresh flowers, veils and traditional jewellery accessories.", price:"PKR 15,000", img:"https://images.pexels.com/photos/8468125/pexels-photo-8468125.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Hair Cutting", category:"Hair", desc:"Modern, precise haircuts tailored to your face shape and personal lifestyle.", price:"PKR 4,000", img:"https://images.pexels.com/photos/3993310/pexels-photo-3993310.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Hair Coloring", category:"Hair", desc:"Balayage, highlights, global colour and bespoke tones with a professionally polished finish.", price:"PKR 8,000", img:"https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Hair Treatments", category:"Hair", desc:"Hair spa, keratin smoothing and deep-conditioning rituals for silky, healthy hair.", price:"PKR 10,000", img:"https://images.pexels.com/photos/3985331/pexels-photo-3985331.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Facial", category:"Skin & Beauty", desc:"Professional cleansing, exfoliation, massage and hydration tailored to your skin.", price:"PKR 6,000", img:"https://images.pexels.com/photos/5069612/pexels-photo-5069612.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Hydra Facial", category:"Skin & Beauty", desc:"Deep cleansing and hydration using vortex technology for clear, luminous skin.", price:"PKR 12,000", img:"https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Manicure & Pedicure", category:"Skin & Beauty", desc:"Luxury nail and foot care with scrubs, moisturising rituals and premium polish.", price:"PKR 5,000", img:"https://images.pexels.com/photos/29877720/pexels-photo-29877720.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Eyebrow & Threading", category:"Skin & Beauty", desc:"Precise eyebrow shaping and threading for beautifully defined, balanced arches.", price:"PKR 1,500", img:"https://images.pexels.com/photos/6135615/pexels-photo-6135615.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { name:"Waxing", category:"Skin & Beauty", desc:"Professional waxing for smooth, radiant skin across selected full-body areas.", price:"PKR 3,000", img:"https://images.pexels.com/photos/3985331/pexels-photo-3985331.jpeg?auto=compress&cs=tinysrgb&w=900" }
];

const galleryItems = [
  ["Pakistani Bridal Portrait","https://images.pexels.com/photos/8701889/pexels-photo-8701889.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Bridal Mehndi Hands","https://images.pexels.com/photos/5912570/pexels-photo-5912570.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Intricate Bridal Henna","https://images.pexels.com/photos/30868058/pexels-photo-30868058.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Nikkah Beauty Look","https://images.pexels.com/photos/3373746/pexels-photo-3373746.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Red Bridal Atelier","https://images.pexels.com/photos/29460546/pexels-photo-29460546.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Walima Glamour","https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Wedding Hair Styling","https://images.pexels.com/photos/10479671/pexels-photo-10479671.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Bridal Hairstyle","https://images.pexels.com/photos/8468125/pexels-photo-8468125.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Party Makeup","https://images.pexels.com/photos/35485407/pexels-photo-35485407.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["HD Makeup Portrait","https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Soft Glam Look","https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Rose Gold Makeup","https://images.pexels.com/photos/3764014/pexels-photo-3764014.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Mehndi Celebration","https://images.pexels.com/photos/6135615/pexels-photo-6135615.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Engagement Radiance","https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Hair Colour & Finish","https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Bridal Skin Glow","https://images.pexels.com/photos/5069612/pexels-photo-5069612.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Hydration Facial","https://images.pexels.com/photos/3985360/pexels-photo-3985360.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Luxury Nails","https://images.pexels.com/photos/29877720/pexels-photo-29877720.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Eyebrow Definition","https://images.pexels.com/photos/3993310/pexels-photo-3993310.jpeg?auto=compress&cs=tinysrgb&w=1000"],
  ["Pre-Wedding Preparation","https://images.pexels.com/photos/3985331/pexels-photo-3985331.jpeg?auto=compress&cs=tinysrgb&w=1000"]
];

const testimonialData = [
  { quote:"The makeup felt refined, radiant and completely personal. Every detail came together beautifully.", name:"Ayesha R.", occasion:"Illustrative Nikkah bride copy" },
  { quote:"From the first consultation to the final touch, the experience felt calm, polished and luxurious.", name:"Fatima S.", occasion:"Illustrative bridal mehndi copy" },
  { quote:"The finish lasted beautifully and still felt light. The whole look was graceful, modern and effortless.", name:"Hina M.", occasion:"Illustrative event client copy" }
];

function renderServices(filter="All") {
  const grid = document.getElementById("servicesGrid");
  const visible = filter === "All" ? services : services.filter(service => service.category === filter);
  grid.innerHTML = visible.map((service) => {
    const index = services.indexOf(service);
    return `<article class="service-card reveal">
      <div class="service-image"><img src="${service.img}" alt="${service.name} at ZARINA LUXE" loading="lazy"><span class="service-category">${service.category}</span></div>
      <div class="service-content"><h3>${service.name}</h3><p>${service.desc}</p><span class="service-price">${service.price}</span><div class="service-actions"><button type="button" class="view-details" data-index="${index}">View details</button><a href="#booking" class="book-service" data-service="${service.name}">Book now</a></div></div>
    </article>`;
  }).join("");
  observeReveal();
  bindServiceActions();
}

function bindServiceActions() {
  document.querySelectorAll(".view-details").forEach(button => {
    button.addEventListener("click", () => openServiceModal(Number(button.dataset.index)));
  });
  document.querySelectorAll(".book-service").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("service").value = link.dataset.service;
    });
  });
}

function openServiceModal(index) {
  const service = services[index];
  document.getElementById("modalImage").src = service.img;
  document.getElementById("modalImage").alt = service.name;
  document.getElementById("modalTitle").textContent = service.name;
  document.getElementById("modalPrice").textContent = service.price;
  document.getElementById("modalDescription").textContent = service.desc;
  document.getElementById("modalBook").dataset.service = service.name;
  document.getElementById("serviceModal").classList.add("open");
  document.body.classList.add("modal-open");
}

function closeServiceModal() {
  document.getElementById("serviceModal").classList.remove("open");
  document.body.classList.remove("modal-open");
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = galleryItems.map(([title, src], index) =>
    `<button class="gallery-item" type="button" data-index="${index}" aria-label="Open ${title}">
      <img src="${src}" alt="${title}" loading="lazy"><span class="gallery-caption">${title}</span>
    </button>`).join("");
  document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => openLightbox(Number(item.dataset.index))));
}

let lightboxIndex = 0;
function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  document.getElementById("lightbox").classList.add("open");
  document.body.classList.add("modal-open");
}
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.classList.remove("modal-open");
}
function updateLightbox() {
  const [title, src] = galleryItems[lightboxIndex];
  document.getElementById("lightboxImage").src = src;
  document.getElementById("lightboxImage").alt = title;
  document.getElementById("lightboxCaption").textContent = title;
}

function renderInstagram() {
  const grid = document.getElementById("instagramGrid");
  const picks = [0,2,6,8,15,18];
  grid.innerHTML = picks.map(index => `<a class="instagram-item" href="#gallery" aria-label="View ${galleryItems[index][0]}"><img src="${galleryItems[index][1]}" alt="${galleryItems[index][0]}" loading="lazy"></a>`).join("");
}

let testimonialIndex = 0;
function renderTestimonial() {
  const item = testimonialData[testimonialIndex];
  document.getElementById("testimonialStage").innerHTML =
    `<article class="testimonial-card"><div class="testimonial-stars">★★★★★</div><blockquote>“${item.quote}”</blockquote><div class="testimonial-author"><strong>${item.name}</strong><span>${item.occasion}</span></div></article>`;
}

function validateBooking(data) {
  let valid = true;
  const checks = [
    ["name", data.name.length >= 2, "Please enter your name."],
    ["phone", /^[+\d][\d\s()-]{7,15}$/.test(data.phone), "Please enter a valid phone number."],
    ["service", Boolean(data.service), "Please select a service."],
    ["date", Boolean(data.date), "Please select a date."],
    ["time", Boolean(data.time), "Please select a time."]
  ];
  checks.forEach(([id, pass, message]) => {
    const field = document.getElementById(id).closest(".field");
    field.classList.toggle("invalid", !pass);
    field.querySelector(".field-error").textContent = pass ? "" : message;
    if (!pass) valid = false;
  });
  return valid;
}

function getBookingData() {
  return {
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    service: document.getElementById("service").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    message: document.getElementById("message").value.trim()
  };
}

function createWhatsAppUrl(data) {
  const message = [
    "Hello ZARINA LUXE!",
    "",
    "I would like to request an appointment.",
    `Name: ${data.name || "-"}`,
    `Phone: ${data.phone || "-"}`,
    `Service: ${data.service || "-"}`,
    `Date: ${data.date || "-"}`,
    `Time: ${data.time || "-"}`,
    `Message: ${data.message || "No additional message"}`
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function observeReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:.12, rootMargin:"0px 0px -30px" });
  elements.forEach(element => observer.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderGallery();
  renderInstagram();
  renderTestimonial();
  observeReveal();

  const serviceSelect = document.getElementById("service");
  services.forEach(service => {
    const option = document.createElement("option");
    option.value = service.name;
    option.textContent = `${service.name} — ${service.price}`;
    serviceSelect.appendChild(option);
  });

  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderServices(button.dataset.filter);
    });
  });

  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventEvent?.();
      event.preventDefault();
      window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank", "noopener");
    });
  });

  document.querySelectorAll(".package-book").forEach(link => {
    link.addEventListener("click", () => {
      const matching = services.find(service => service.name === "Bridal Makeup");
      if (matching) serviceSelect.value = "Bridal Makeup";
      sessionStorage.setItem("selectedPackage", link.dataset.package);
    });
  });

  document.getElementById("modalClose").addEventListener("click", closeServiceModal);
  document.getElementById("serviceModal").addEventListener("click", event => {
    if (event.target.id === "serviceModal") closeServiceModal();
  });
  document.getElementById("modalBook").addEventListener("click", event => {
    const name = event.currentTarget.dataset.service;
    serviceSelect.value = name;
    closeServiceModal();
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightbox();
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % galleryItems.length;
    updateLightbox();
  });
  document.getElementById("lightbox").addEventListener("click", event => {
    if (event.target.id === "lightbox") closeLightbox();
  });

  document.getElementById("testimonialPrev").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonialData.length) % testimonialData.length;
    renderTestimonial();
  });
  document.getElementById("testimonialNext").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonialData.length;
    renderTestimonial();
  });

  document.querySelectorAll(".faq-item button").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  const dateInput = document.getElementById("date");
  dateInput.min = new Date().toISOString().split("T")[0];

  document.getElementById("bookingForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = getBookingData();
    if (!validateBooking(data)) return;
    const success = document.getElementById("formSuccess");
    success.textContent = `Opening WhatsApp for ${data.name}'s ${data.service} request.`;
    success.classList.add("visible");
    window.open(createWhatsAppUrl(data), "_blank", "noopener");
  });

  document.querySelectorAll(".field input, .field select").forEach(input => {
    input.addEventListener("input", () => {
      const field = input.closest(".field");
      field.classList.remove("invalid");
      const error = field.querySelector(".field-error");
      if (error) error.textContent = "";
    });
  });

  document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventEvent?.();
    event.preventDefault();
    const input = document.getElementById("newsletterEmail");
    if (!input.checkValidity()) {
      document.getElementById("newsletterStatus").textContent = "Please enter a valid email.";
      return;
    }
    document.getElementById("newsletterStatus").textContent = "Thank you. You are on the atelier list.";
    input.value = "";
  });

  const header = document.querySelector(".site-header");
  const backToTop = document.getElementById("backToTop");
  const navLinks = [...document.querySelectorAll(".main-nav a")];
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("visible", window.scrollY > 700);
    const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    let current = "";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 180) current = `#${section.id}`;
    });
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === current));
  }, { passive:true });
  backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block:"start" });
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeServiceModal();
      closeLightbox();
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
