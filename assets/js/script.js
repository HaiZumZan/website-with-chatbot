import Destination from "./destination.js";
import DestinationText from "./destiText.js";
import DestinationBg from "./destiBg.js";
import DestinationDetail from "./destiDetail.js";
import Blog from "./blog.js";
import Testimonial from "./testimonial.js";
import { initChatbot } from "./chatWidget.js";

const navBar = document.querySelector(".header"),
    menuBtn = document.querySelector(".header__menu-icon"),
    closeMenuBtn = document.querySelector(".close-icon"),
    sections = document.querySelectorAll("section[id]"),
    destiSliderWrapper = document.querySelector(".destinations__slider-wrapper"),
    destinationsText = document.querySelector(".destinations__text"),
    destinationsBg = document.querySelector(".destinations__bg"),
    blogContent = document.querySelector(".blogs__content"),
    testiSliderWrapper = document.querySelector(".testimonials__wrapper"),
    scrollUpBtn = document.querySelector(".scroll-up");

const treeDetailsContent = document.getElementById("tree-details-content");
const exploreDestiBtn = document.getElementById("exploreDestiBtn");    
const DESTINATIOS_API = "../assets/apis/destinations.json";
const BLOG_API = "../assets/apis/blogs.json";
const TESTIMONIALS_API = "../assets/apis/testimonials.json";

// initialize Scroll Reveal
const sr = ScrollReveal({ origin: "top", distance: "100px", duration: 2000, delay: 200 });

/* ============== Header ============== */

menuBtn.addEventListener("click", () => document.body.classList.add("menu-toggled"));

closeMenuBtn.addEventListener("click", () => document.body.classList.remove("menu-toggled"));

/* Tìm hàm changeHeaderBg trong script.js và thay thế bằng nội dung này */

function changeHeaderBg() {
    // const scrollY = window.scrollY;
    // if (scrollY > 100) {
    //     // Khi lướt xuống > 100px
        
    //     // 1. Đổi nền sang màu trắng nhạt (rgba 255,255,255 với độ trong suốt 0.9)
    //     navBar.style.backgroundColor = "rgba(255, 255, 255, 0.95)"; 
        
    //     // 2. Thêm hiệu ứng mờ và bóng đổ nhẹ cho đẹp
    //     navBar.style.backdropFilter = "blur(10px)";
    //     navBar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    // } else {
    //     // Khi ở trên cùng (trạng thái mặc định)
    //     navBar.style.backgroundColor = "transparent";
    //     navBar.style.backdropFilter = "none";
    //     navBar.style.boxShadow = "none";
    // }
}

/* ============== Home Section ============== */

const thumbnailsSwiper = new Swiper(".home__thumbnails", {
    slidesPerView: 3.5,
    spaceBetween: 20,
    loop: true,
    watchSlidesProgress: true,
    effect: "carousel",
    allowTouchMove: false,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: { slidesPerView: 1.5 },
        800: { slidesPerView: 1.8 },
        940: { slidesPerView: 2.2 },
        1000: { slidesPerView: 2.4 },
        1100: { slidesPerView: 2.5 },
        1200: { slidesPerView: 2.8 },
        1300: { slidesPerView: 3.1 },
        1380: { slidesPerView: 3.5 },
    },
});

thumbnailsSwiper.on("slideChange", () => {
    let realIndex = thumbnailsSwiper.realIndex,
        prevRealIndex = thumbnailsSwiper.previousRealIndex;
    document.querySelectorAll(".home__slide")[prevRealIndex].classList.remove("active");
    document.querySelectorAll(".home__slide")[realIndex].classList.add("active");
});

/* ============== About Section ============== */
/* ScrollReveal JS */
sr.reveal(".details__header", { delay: 100 });
sr.reveal(".detail__card", { interval: 200, origin: "bottom" });
sr.reveal(".about__text", { origin: "left" });
sr.reveal(".about__image", { origin: "right" });
/* ============== Destinations Section ============== */

async function renderDestinations() {
    if (!destiSliderWrapper) return;
    
    const response = await fetch(DESTINATIOS_API);
    const data = await response.json();
    
    // Render Slider, Text, Background VÀ Detail
    data.map((desti, index) => {
        // Gán ID ảo theo index (0, 1, 2...) để dễ map với slider
        const destiWithIndex = { ...desti, id: index }; 
        
        destiSliderWrapper.innerHTML += Destination(destiWithIndex);
        destinationsText.innerHTML += DestinationText(destiWithIndex);
        destinationsBg.innerHTML += DestinationBg(destiWithIndex);
        
        // Render phần chi tiết (tất cả đều hiển thị)
        if (treeDetailsContent) {
            treeDetailsContent.innerHTML += DestinationDetail(destiWithIndex);
        }
    });

    const destiSwiper = new Swiper(".destinations__slider", {
        effect: "cards",
        grabCursor: true,
        centeredSlides: true,
        // Thêm hashNavigation để dễ theo dõi nếu cần
        hashNavigation: { watchState: true },
        speed: 500,
    });

    // Kích hoạt slide đầu tiên
    const texts = document.querySelectorAll(".destination-text");
    const bgs = document.querySelectorAll(".destination-bg");
    // const details = document.querySelectorAll(".tree-detail-section"); // Lấy tất cả các section chi tiết

    if(texts.length > 0) texts[0].classList.add("active");
    if(bgs.length > 0) bgs[0].classList.add("active");
    //if(details.length > 0) details[0].style.display = "block"; // Hiện chi tiết cây đầu tiên

    // Xử lý khi lướt Slider
    destiSwiper.on("slideChange", () => {
        let realIndex = destiSwiper.realIndex;
        let prevRealIndex = destiSwiper.previousRealIndex;

        // Xử lý Text và BG (giữ nguyên logic cũ)
        if(texts[prevRealIndex]) texts[prevRealIndex].classList.remove("active");
        if(bgs[prevRealIndex]) bgs[prevRealIndex].classList.remove("active");
        if(texts[realIndex]) texts[realIndex].classList.add("active");
        if(bgs[realIndex]) bgs[realIndex].classList.add("active");

        // Xử lý phần Chi tiết (Logic Mới)
        // Ẩn chi tiết cũ
        if(details[prevRealIndex]) {
            details[prevRealIndex].style.display = "none";
            details[prevRealIndex].classList.remove("animate-fade-in");
        }
        // Hiện chi tiết mới tương ứng với slide đang chọn
        if(details[realIndex]) {
            details[realIndex].style.display = "block";
            details[realIndex].classList.add("animate-fade-in");
        }
    });

    sr.reveal(".destinations__slider");
    sr.reveal(".destinations__text");
    sr.reveal("#exploreDestiBtn", { delay: 400 }); // Hiệu ứng cho nút bấm

    /* --- LOGIC CHO NÚT KHÁM PHÁ (EXPLORE) --- */
    if (exploreDestiBtn) {
        exploreDestiBtn.addEventListener("click", () => {
            // Lấy index hiện tại của slider
            const activeIndex = destiSwiper.realIndex;
            
            // Tìm đến phần tử chi tiết tương ứng (đã được render và hiển thị ở trên)
            const targetSection = document.getElementById(`detail-${activeIndex}`);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }
}

/* ============== Blog Section ============== */
async function renderBlogs() {
    const respone = await fetch(BLOG_API);
    const data = await respone.json();
    data.map((blog) => {
        blogContent.innerHTML += Blog(blog);
    });
    sr.reveal(".blog", { interval: 100 });
}

/* ============== Testimonials Section ============== */
async function renderTestmonials() {
    const respone = await fetch(TESTIMONIALS_API);
    const data = await respone.json();
    data.map((testi) => {
        testiSliderWrapper.innerHTML += Testimonial(testi);
    });
    const testiSwiper = new Swiper(".testimonials__content", {
        slidesPerView: 1,
        effect: "fade",
        loop: true,
        grabCursor: true,
        autoplay: {
            delay: 7000,
            disableOnInteraction: false,
        },
    });
    sr.reveal(".testimonials__content");
}

/* ============== Footer ============== */
/* ScrollReveal JS */
sr.reveal(".footer__col", { interval: 100 });

/* ============== Active Scroll ============== */

function activeScroll() {
    const scrollY = window.scrollY;
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 16,
            sectionHeight = section.offsetHeight,
            link = document.querySelector(`.header__link a[href='#${section.id}'`);
        if (scrollY >= sectionTop && scrollY <= sectionHeight + sectionTop) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

/* ============== Scroll Up ============== */

function showScrollUpBtn() {
    if (window.scrollY > 300) {
        scrollUpBtn.classList.add("show");
    } else {
        scrollUpBtn.classList.remove("show");
    }
}

scrollUpBtn.addEventListener("click", () => window.scrollTo({ behavior: "smooth", top: 0, left: 0 }));

window.addEventListener("scroll", () => {
    changeHeaderBg();
    showScrollUpBtn();
    activeScroll();
});

window.addEventListener("load", () => {
     initChatbot();
    renderDestinations();
    renderBlogs();
    renderTestmonials();
    activeScroll();
    const homeThumbnails = document.querySelector(".home__thumbnails");
    if (homeThumbnails) {
        homeThumbnails.classList.add("reveal");
    }
    
   
});

/* ============== Ma Nhai Detail Scroll ============== */
const exploreBtn = document.getElementById("exploreBtn");
const detailSection = document.getElementById("ma-nhai-details");

if (exploreBtn && detailSection) {
    exploreBtn.addEventListener("click", () => {
        // Lướt xuống mượt mà
        detailSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}


/* ============== Smart Map Direction Logic ============== */
const directionBtn = document.getElementById("smartDirectionBtn");
const errorMsg = document.getElementById("locationError");

if (directionBtn) {
    directionBtn.addEventListener("click", () => {
        // 1. Tọa độ đích: Ngũ Hành Sơn (Lấy từ iframe của bạn)
        const destLat = 16.003863; 
        const destLng = 108.262443;

        // Đổi nội dung nút để người dùng biết đang xử lý
        const originalText = directionBtn.innerHTML;
        directionBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Đang tìm vị trí...';
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Thành công: Lấy tọa độ người dùng
                    const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;

                    // Tạo link Google Maps chỉ đường
                    // api=1: Dùng version mới
                    // origin: Điểm đi
                    // destination: Điểm đến
                    // travelmode=driving: Mặc định đi xe (có thể bỏ để Google tự chọn)
                    const mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${destLat},${destLng}&travelmode=driving`;

                    // Mở tab mới
                    window.open(mapUrl, '_blank');

                    // Trả lại nút như cũ
                    directionBtn.innerHTML = originalText;
                    if(errorMsg) errorMsg.style.display = 'none';
                },
                (error) => {
                    // Thất bại (Người dùng từ chối hoặc lỗi trình duyệt)
                    console.error("Lỗi định vị:", error);
                    directionBtn.innerHTML = originalText;
                    
                    // Fallback: Mở Google Maps chỉ với điểm đến (để người dùng tự nhập điểm đi)
                    const fallbackUrl = `https://www.google.com/maps/search/?api=1&query=${destLat},${destLng}`;
                    window.open(fallbackUrl, '_blank');

                    if(errorMsg) {
                        errorMsg.innerText = "Không thể lấy vị trí tự động. Đã mở bản đồ vị trí đến.";
                        errorMsg.style.display = 'block';
                    }
                }
            );
        } else {
            alert("Trình duyệt của bạn không hỗ trợ định vị.");
            directionBtn.innerHTML = originalText;
        }
    });
}
