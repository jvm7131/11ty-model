---
title: Home
layout: base.njk
---



## Understanding AI Slop

Explore what AI slop is, why it is spreading across the internet, how it affects viewers and creators, and how to recognize it.

[View My AI Slop Guide](guide.html)

<is-land on:visible>

  <div id="counter" v-scope="{ count: 0 }">
    <p>Count: <span v-text="count"></span></p>
    <button @click="count++">Add one</button>
  </div>

  <template data-island>
    <script type="module">
      import { createApp } from './js/petite-vue.js'
      createApp().mount('#counter')
    </script>
  </template>

</is-land>
