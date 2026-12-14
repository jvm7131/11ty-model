---
title: Real vs AI
layout: base.njk
permalink: gallery.html
---
<main>
<is-land on:visible>
<div id="gallery" v-scope="{ active: 'all' }">
<div class="filters">
<button @click="active = 'all'" :class="{ on: active === 'all' }" :aria-pressed="active === 'all'">All</button>
<button @click="active = 'real'" :class="{ on: active === 'real' }" :aria-pressed="active === 'real'">Real</button>
<button @click="active = 'ai'" :class="{ on: active === 'ai' }" :aria-pressed="active === 'ai'">AI</button>
</div>
<section class="topic" v-show="active === 'all' || active === 'real'">
<h3>Real</h3>
<img src="img/painting.jpg" alt="My painting">

</section>
<section class="topic" v-show="active === 'all' || active === 'ai'">
<h3>AI</h3>
<img src="img/ai-v.png" alt="AI-edited version of my painting">
<img src="img/aidolphin.png" alt="AI image of a dolphin">
</section>
</div>
<template data-island>
<script type="module">
import { createApp } from './js/petite-vue.js'
createApp().mount('#gallery')
</script>
</template>
</is-land>
</main>