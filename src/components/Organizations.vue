<template>
    <CardCarousel id="organizations" title="Companies" :items="orgs" />
</template>

<script>
import orgs from '../../data/orgs.js';
import CardCarousel from './helpers/CardCarousel.vue';

export default {
    name: 'HomeOrganizations',
    components: {
        CardCarousel
    },
    data() {
        return {
            orgs: orgs
        };
    }
};
</script>
