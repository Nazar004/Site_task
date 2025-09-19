<template>
  <section>
    <h1 class="dash-title">Dashboard</h1>
    <DataTable :rows="rows"
               :columns="columns"
               :initialPageSize="5"
               :pageSizeOptions="[5,10,20]"
               rowKeyField="id" />
  </section>
</template>

<script setup lang="ts">
  import DataTable from '~/components/DataTable.vue'

  const { data } = await useFetch('/api/posts')

  const rows = computed(() => data.value ?? [])

  const columns = [
    { key: 'id',        label: 'ID',     sortable: true},
    { key: 'title',     label: 'Title',  sortable: true},
    { key: 'category',  label: 'Category' },
    { key: 'author',    label: 'Author' },

  ]
</script>
