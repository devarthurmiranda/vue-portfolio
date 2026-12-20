// Shared settings for every card carousel (Projects, Companies, ...).
let carousel = {
    sectionWidth: { desktop: '85%', mobile: '95%' },
    cardHeight: { desktop: '220px', mobile: '200px' },
    // Cards visible at once, by minimum window width
    breakpoints: {
        320: { slidesPerView: 1.2, spaceBetween: 15 },
        640: { slidesPerView: 2.2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 25 }
    }
};

export default carousel;
