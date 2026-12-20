<template>
    <div id="about" class="container-sm container">
        <div class="row">
            <div class="col-12 description">
                <h2>{{ about.title }}</h2>
                <p>{{ about.first_paragraph }}</p>
                <p>{{ about.second_paragraph }}</p>
                <p>{{ about.third_paragraph }}</p>
            </div>
        </div>
    </div>
</template>

<script>
import about from '../../data/about.js';

export default {
    name: 'HomeAbout',
    data() {
        return {
            about: about
        };
    }
}
</script>

<style scoped>

@media screen and (min-width: 768px){
    .container {
        width: 70%;
        padding-top: 4%;
    }
}

.container {
    margin: 0 auto;
}

.row {
    margin-top: clamp(40px, 4vw, 60px);
}

.description {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

/* Text styles */
h2 {
    color: var(--accent);
    font-weight:600;
    text-align: center;
}

p {
    font-size: 18px;
    color: #ffffff;
}

@media screen and (max-width: 768px){
    .container {
        width: 90%;
        padding-top: 10%;
        text-align: center;
    }

    .description {
        align-items: center;
    }

    .description p {
        text-align: center;
    }
}
</style>
