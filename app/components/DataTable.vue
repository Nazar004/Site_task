<template>
  <div class="toolbar">
      <input v-model="search" type="search" placeholder="Search..." class="search-input" />
      <div class="text-sm">
        Page size:
        <select v-model.number="pageSize" class="page-size">
          <option v-for="s in pageSizeOptions" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>
    </div>

  <div class="table-wrap">
    <table class="tbl">
      <thead class="thead">
        <tr>
          <th v-for="col in cols" :key="col.key" class="th" @click="col.sortable !== false && toggleSort(col.key)">
            <div class="inline-flex items-center gap-1">
              {{ col.label }}
              <div v-if="sortKey === col.key">{{ sortDir === 1 ? 'asc' : 'desc' }}</div>
            </div>
          </th>
        </tr>
      </thead>
      <tbody class="tbody">
        <tr v-for="row in pagedRows" :key="rowKey(row)">
          <td v-for="col in cols" :key="col.key" class="td">{{ row[col.key] }}</td>
        </tr>
        <tr v-if="pagedRows.length === 0">
          <td :colspan="cols.length" class="no-results">No results</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="flex items-center justify-between">
    <div class="status-text">
      Page {{ page }} / {{ totalPages }} • {{ filteredRows.length }} rows
    </div>
    <div class="pager">
      <button @click="page = Math.max(1, page-1)" :disabled="page===1" class="btn">Prev</button>
      <button @click="page = Math.min(totalPages, page+1)" :disabled="page===totalPages" class="btn">Next</button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from 'vue'

  type Column = { key: string; label?: string; sortable?: boolean }

  const props = defineProps<{
    rows: Record<string, any>[]
    columns?: Column[]
    pageSizeOptions?: number[]
    initialPageSize?: number
    rowKeyField?: string
  }>()

  const search = ref('')
  const page = ref(1)
  const pageSize = ref(props.initialPageSize ?? 5)
  const pageSizeOptions = props.pageSizeOptions ?? [5, 10, 20]
  const sortKey = ref<string>('')
  const sortDir = ref<1 | -1>(1)

  const cols = computed<Column[]>(() => {
    if (props.columns?.length) {
      return props.columns.map(c => ({
        key: c.key,
        label: c.label ?? c.key,
        sortable: c.sortable ?? true,
      }))
    }
    const first = props.rows?.[0] ?? {}
    return Object.keys(first).map(k => ({ key: k, label: k, sortable: true }))
  })

  function rowKey(row: Record<string, any>) {
    return props.rowKeyField ? row[props.rowKeyField] : row.id ?? JSON.stringify(row)
  }

  function toggleSort(key: string) {
    if (sortKey.value === key) sortDir.value = sortDir.value === 1 ? -1 : 1
    else { sortKey.value = key; sortDir.value = 1 }
    page.value = 1
  }

  const filteredRows = computed(() => {
    if (!search.value) return props.rows ?? []
    const q = search.value.toLowerCase()
    const keys = cols.value.map(c => c.key)
    return (props.rows ?? []).filter(row =>
      keys.some(k => String(row[k] ?? '').toLowerCase().includes(q))
    )
  })

  function numFrom(v: unknown): number | null {
    if (typeof v === 'number' && !Number.isNaN(v)) return v
    if (typeof v === 'string') {
      const m = v.match(/-?\d+(\.\d+)?/)
      if (m) return Number(m[0])
    }
    return null
  }

  const sortedRows = computed(() => {
    if (!sortKey.value) return filteredRows.value
    const key = sortKey.value
    return [...filteredRows.value].sort((a, b) => {
      const av = a[key], bv = b[key]
      const an = numFrom(av), bn = numFrom(bv)
      if (an !== null && bn !== null) return (an - bn) * sortDir.value
     return String(av ?? '').localeCompare(String(bv ?? ''), undefined, {
        numeric: true,
        sensitivity: 'base',
      }) * sortDir.value 
    })
  })

  const totalPages = computed(() => Math.max(1, Math.ceil(sortedRows.value.length / pageSize.value)))
  watch([pageSize, sortedRows], () => { page.value = 1 })

  const pagedRows = computed(() => {
    const start = (page.value - 1) * pageSize.value
    return sortedRows.value.slice(start, start + pageSize.value)
  })
</script>