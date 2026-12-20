<template>
    <CardCarousel id="projects" title="Projects" :items="projects" />
</template>

<script>
import projects from '../../data/projects.js';
import CardCarousel from './helpers/CardCarousel.vue';

export default {
    name: 'HomeProjects',
    components: {
        CardCarousel
    },
    data() {
        return {
            projects: projects
        };
    }
};
</script>
