export default defineEventHandler(async () => {

  interface Post {
    id: number
    title: string
    body: string
    tags: string
    userId: string
  }

  const resp = await $fetch<{ posts: Post[] }>('https://dummyjson.com/posts?limit=30')

  return (resp.posts ?? []).map(p => ({
    id: p.id,
    title: p.title,
    description: p.body,
    category: Array.isArray(p.tags) && p.tags.length ? p.tags.join(', ') : '—',
    author: p.userId ? `User #${p.userId}` : '—',
  }))
})
