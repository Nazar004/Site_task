<template>
  <div class="layout">
    <header class="app-header">
      <nav class="app-nav">
        <ul class="nav-list">
          <li>
            <NuxtLink to="/" class="nav-link" active-class="nav-link-active">Main</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/dashboard" class="nav-link" active-class="nav-link-active">Dashboard</NuxtLink>
          </li>
          <li>
            <button @click="toggleDark" class="btn-mode">
              {{ isDark ? 'Dark' : 'Light' }}
            </button>
          </li>
        </ul>
      </nav>
    </header>

    <div class="app-container">
      <slot />
    </div>
  </div>
</template>


<script setup lang="ts">
  import { onMounted, ref } from 'vue'

  const isDark = ref(false)

  onMounted(() => {
    const saved = localStorage.getItem('color-scheme')
    isDark.value = saved === 'dark'
    document.documentElement.classList.toggle('dark', isDark.value)
  })

  function toggleDark() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
    localStorage.setItem('color-scheme', isDark.value ? 'dark' : 'light')
  }
</script>
