<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { useFavoritesStore } from '~/stores/favorites'

  interface Post {
    id: number
    title: string
    description: string
    category: string
    author: string
  }

  const { data: posts } = await useFetch<Post[]>('/api/posts')

  const fav = useFavoritesStore()
  onMounted(() => fav.hydrate())

  const onlyFav = ref(false)

  const list = computed<Post[]>(() => posts.value ?? [])

  const filtered = computed<Post[]>(() =>
    onlyFav.value ? list.value.filter(p => fav.isFav(p.id)) : list.value
  )
</script>

<template>
  <div>
    <h1 class="home-title">Home Page</h1>

    <div class="fav-toggle">
      <input type="checkbox" v-model="onlyFav"/>
      <div>Show only favorites</div>
    </div>

    <div class="post-grid">
      <div v-for="post in filtered" :key="post.id" class="post-card">
        <header class="post-header">
          <h2 class="post-title">{{ post.title }}</h2>
          <button
            :aria-pressed="fav.isFav(post.id)"
            :title="fav.isFav(post.id) ? 'Remove from favorites' : 'Add to favorites'"
            class="fav-button"
            @click="fav.toggle(post.id)"
          >
            <div class="fav-icon">
              {{ fav.isFav(post.id) ? '-' : '+' }}
            </div>
          </button>
        </header>
        <p class="post-desc">{{ post.description }}</p>
        <NuxtLink :to="`/posts/${post.id}`" class="post-link">Details</NuxtLink>
      </div>
    </div>
  </div>
</template>