<script setup lang="ts">
interface ShelfBook {
  title: string
  status: string
  genre: string
  wordCountWan: number
  privateTag: string
  coverClass: string
}

const emit = defineEmits<{
  (event: 'open-book', title: string): void
}>()

const books: ShelfBook[] = [
  {
    title: '星际流浪指南',
    status: '连载中',
    genre: '科幻',
    wordCountWan: 12.5,
    privateTag: '私密',
    coverClass: 'cover-starry'
  },
  {
    title: '私密作品使用指南',
    status: '连载中',
    genre: '创作工具',
    wordCountWan: 3.28,
    privateTag: '私密',
    coverClass: 'cover-guide'
  }
]

const openBook = (title: string): void => {
  emit('open-book', title)
}

const formatWordCount = (countWan: number): string => `${countWan.toFixed(2)}万字`
</script>

<template>
  <div class="flex h-full w-full bg-gray-50 dark:bg-gray-900">
    <!-- Left Sidebar -->
    <aside class="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex flex-col">
      <!-- Profile Area -->
      <div class="p-6 flex flex-col items-center border-b border-gray-100 dark:border-gray-800">
        <div class="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-4">
          <svg class="w-10 h-10 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
          </svg>
        </div>
        <button class="px-4 py-1.5 border border-gray-200 dark:border-gray-700 rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          个人中心
        </button>
      </div>
      
      <!-- Navigation -->
      <nav class="flex-1 p-4 space-y-2">
        <button class="w-full flex items-center px-4 py-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          书架
        </button>
        <button class="w-full flex items-center px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          码字统计
        </button>
      </nav>

      <!-- Bottom Tools -->
      <div class="p-4 border-t border-gray-100 dark:border-gray-800 flex justify-around text-gray-400">
        <button class="hover:text-gray-600 dark:hover:text-gray-300">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
        </button>
      </div>
    </aside>

    <main class="flex-1 bg-white dark:bg-gray-900 p-5 overflow-y-auto">
      <div class="space-y-5">
        <div class="top-strip">
          <button class="new-book-menu">
            <div class="new-book-head">
              <span class="new-book-icon">+</span>
              <span class="font-semibold text-gray-800 dark:text-gray-100">新建</span>
            </div>
            <div class="new-book-sub">私密作品、码字作品、分组</div>
          </button>
        </div>

        <div class="all-books-wrap">
          <h2 class="text-base font-semibold text-gray-900 dark:text-gray-100">全部作品</h2>
          <div class="all-books-grid">
            <div
              v-for="book in books"
              :key="book.title"
              class="w-[150px] select-none"
            >
              <div
                class="book-card group"
                @click="openBook(book.title)"
              >
                <div class="book-spine"></div>
                <div class="book-page-shadow"></div>
                <div class="book-cover" :class="book.coverClass">
                  <span class="absolute top-1 left-1 px-1.5 py-0.5 bg-gray-800/80 text-white text-[10px] rounded">{{ book.privateTag }}</span>
                  <div class="h-full w-full flex items-end p-2">
                    <span class="text-white text-sm font-semibold leading-tight drop-shadow-sm">{{ book.title }}</span>
                  </div>
                </div>
                <div class="book-back">
                  <div class="text-xs space-y-2">
                    <div class="flex justify-between text-gray-600">
                      <span class="font-medium text-blue-600">{{ book.status }}</span>
                    </div>
                    <div class="flex justify-between text-gray-600">
                      <span class="font-medium text-gray-800">{{ book.genre }}</span>
                    </div>
                    <div class="flex justify-between text-gray-600">
                      <span class="font-semibold text-gray-800">{{ formatWordCount(book.wordCountWan) }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-3 flex items-start justify-between gap-2">
                <h3 class="text-[15px] leading-[1.25] font-semibold text-gray-900 dark:text-gray-100 tracking-tight truncate">{{ book.title }}</h3>
                <button class="text-gray-400 hover:text-gray-600 shrink-0">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z"></path></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.top-strip {
  width: 100%;
  min-height: 88px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  gap: 14px;
  align-items: center;
  overflow-x: auto;
}

.new-book-menu {
  width: 230px;
  min-width: 230px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 10px 12px;
  text-align: left;
  background: #ffffff;
}

.new-book-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.new-book-icon {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: #3b82f6;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 1;
}

.new-book-sub {
  margin-top: 5px;
  color: #64748b;
  font-size: 13px;
}

.all-books-wrap {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px 14px 18px;
  min-height: calc(100vh - 230px);
}

.all-books-grid {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, max-content));
  gap: 24px 38px;
  align-items: start;
}

.book-card {
  position: relative;
  width: 120px;
  height: 160px;
  margin-inline: auto;
  perspective: 1000px;
  cursor: pointer;
}

.book-spine {
  position: absolute;
  left: -8px;
  top: 2px;
  width: 12px;
  height: 156px;
  border-radius: 3px 0 0 3px;
  background: linear-gradient(180deg, #78b4ff 0%, #4e94ff 100%);
  box-shadow: inset -2px 0 0 rgba(255, 255, 255, 0.35), 0 8px 16px rgba(15, 23, 42, 0.2);
}

.book-page-shadow {
  position: absolute;
  right: -4px;
  top: 4px;
  width: 6px;
  height: 152px;
  border-radius: 0 4px 4px 0;
  background: linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
}

.book-cover {
  position: absolute;
  inset: 0;
  border-radius: 4px;
  overflow: hidden;
  transform-origin: left center;
  transition: transform 0.55s ease;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.22);
  z-index: 2;
}

.book-back {
  position: absolute;
  inset: 0;
  border-radius: 4px;
  background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  padding: 12px 10px;
  display: flex;
  align-items: end;
  z-index: 1;
}

.book-card:hover .book-cover {
  transform: rotateY(-122deg);
}

.cover-starry {
  background: linear-gradient(160deg, #0f2d56 0%, #143f7a 62%, #1f5da8 100%);
}

.cover-guide {
  background: linear-gradient(160deg, #82bfff 0%, #9fd0ff 55%, #c6e2ff 100%);
}
</style>
