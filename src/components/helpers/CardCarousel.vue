<template>
    <div class="container-sm container">
        <h2>{{ title }}</h2>
        <Swiper :pagination="{ dynamicBullets: true }" :modules="modules" :breakpoints="config.breakpoints" class="swiper-container">
            <SwiperSlide v-for="(item, index) in items" :key="index">
                <div class="slideCard">
                    <a :href="item.link">
                        <!-- Images hidden for now: <img class="img-fluid" :src="item.img" :alt="item.title"> -->
                        <h3>{{ item.title }}</h3>
                    </a>
                    <div class="description">
                        <p>{{ item.description }}</p>
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>
    </div>
</template>

<script>
import config from '../../../data/carousel.js';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export default {
    name: 'CardCarousel',
    components: {
        Swiper,
        SwiperSlide
    },
    props: {
        title: { type: String, required: true },
        // [{ title, description, link (optional) }]
        items: { type: Array, required: true }
    },
    setup() {
        return {
            modules: [Pagination],
            config
        };
    }
};
</script>

<style scoped>
.container {
    width: v-bind('config.sectionWidth.desktop');
    margin: 0 auto;
    padding-top: 5%;
    padding-bottom: 50px;
    text-align: center;
}

.swiper-container {
    padding-bottom: 40px; /* Space for pagination */
}

.swiper-slide {
    display: flex;
    justify-content: center;
    height: auto;
}

.slideCard {
    color: #f4f4f4; /* inherited by titles without a link */
    width: 100%;
    height: v-bind('config.cardHeight.desktop');
    padding: 20px 16px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(36, 36, 36, 0.95), rgba(18, 18, 18, 0.95));
    border: 1px solid var(--accent-border);
    backdrop-filter: blur(8px);
    transition: transform 0.3s ease, border-color 0.3s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    position: relative;
    overflow: hidden;
}

.slideCard::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 16px;
    background: radial-gradient(circle at top, var(--accent-glow), transparent 60%);
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 0;
}

.slideCard:hover {
    transform: translateY(-4px);
    border-color: var(--accent-border-hover);
}

.slideCard:hover::before {
    opacity: 1;
}

.slideCard > * {
    position: relative;
    z-index: 1;
}

.description {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
}

/* Text styles */
h2 {
    margin-bottom: 30px;
    color: var(--accent);
    font-weight: 600;
}

h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

a {
    width: 100%;
    flex-shrink: 0;
    text-decoration: none;
    color: #f4f4f4;
    letter-spacing: 0.4px;
}

a[href]:hover {
    color: var(--accent);
    transition: 300ms;
}

p {
    width: 100%;
    margin: 0;
    color: #d7d7d7;
    font-size: 0.9rem;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

@media screen and (max-width: 768px) {
    .container {
        width: v-bind('config.sectionWidth.mobile');
        padding-top: 10%;
    }

    .slideCard {
        height: v-bind('config.cardHeight.mobile');
        padding: 16px 14px;
        border-radius: 14px;
        gap: 10px;
    }
}
</style>
