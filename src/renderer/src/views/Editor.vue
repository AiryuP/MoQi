<script setup lang="ts">
const props = defineProps<{
  bookTitle: string
}>()

const emit = defineEmits<{
  (event: 'go-home'): void
}>()

const backToBookshelf = (): void => {
  emit('go-home')
}
</script>

<template>
  <div class="flex flex-col h-full w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200">
    <!-- Top Menu -->
    <header class="h-12 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 shrink-0 bg-gray-50 dark:bg-gray-900">
      <div class="flex items-center space-x-4">
        <button @click="backToBookshelf" class="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
          <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
          返回书架
        </button>
        <div class="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
        <div class="flex space-x-3 text-sm">
          <button class="hover:text-blue-500">字体</button>
          <button class="hover:text-blue-500">背景</button>
          <button class="hover:text-blue-500">一键排版</button>
          <button class="hover:text-blue-500">插入</button>
          <button class="hover:text-blue-500">输入</button>
        </div>
      </div>
      
      <div class="flex items-center space-x-3 text-sm">
        <button class="hover:text-blue-500">全屏</button>
        <button class="hover:text-blue-500">闭关</button>
        <button class="hover:text-blue-500">查找替换</button>
        <button class="hover:text-blue-500">取名</button>
        <button class="hover:text-blue-500">画师</button>
        <button class="hover:text-blue-500">历史</button>
        <button class="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded hover:bg-gray-300 dark:hover:bg-gray-700">发布</button>
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="flex flex-1 overflow-hidden">
      <!-- Left Sidebar: Book Management -->
      <aside class="w-64 border-r border-gray-200 dark:border-gray-800 flex flex-col bg-gray-50 dark:bg-gray-900/50 shrink-0">
        <div class="p-3 border-b border-gray-200 dark:border-gray-800">
          <input type="text" placeholder="全书搜索..." class="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" />
        </div>
        <div class="p-3 flex space-x-2">
          <button class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-1.5 rounded text-sm transition-colors">新建章</button>
          <button class="flex-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 py-1.5 rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">新建卷</button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-2">
          <!-- Volumes & Chapters List -->
          <div class="space-y-1">
            <div class="flex items-center px-2 py-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded cursor-pointer">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
              第一卷
              <span class="ml-auto text-xs">3章</span>
            </div>
            <div class="pl-6 space-y-0.5">
              <div class="px-2 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 rounded cursor-pointer">第1章</div>
              <div class="px-2 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 rounded cursor-pointer">第2章</div>
              <div class="px-2 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded cursor-pointer">第3章</div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Center: Text Editor -->
      <main class="flex-1 bg-white dark:bg-gray-950 flex flex-col overflow-hidden relative shadow-inner">
        <!-- Editor Content Placeholder -->
        <div class="flex-1 overflow-y-auto p-12 max-w-3xl mx-auto w-full">
          <h1 class="text-3xl font-bold mb-8 outline-none" contenteditable="true">{{ props.bookTitle || '未命名作品' }}</h1>
          <div class="text-lg leading-loose outline-none min-h-[50vh] text-gray-700 dark:text-gray-300" contenteditable="true" placeholder="开始写作...">
            <p class="text-gray-400 italic">在这里输入正文内容...</p>
          </div>
        </div>
      </main>

      <!-- Right Sidebar: Feature Content Panel -->
      <aside class="w-72 border-l border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex flex-col shrink-0 hidden lg:flex">
        <div class="p-4 border-b border-gray-200 dark:border-gray-800 font-medium">
          大纲面板 (AI接入)
        </div>
        <div class="flex-1 p-4 flex items-center justify-center text-gray-400 text-sm">
          右侧菜单内容区
        </div>
      </aside>

      <!-- Far Right Sidebar: Menu Icons -->
      <aside class="w-14 border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex flex-col items-center py-4 space-y-6 shrink-0 text-gray-500">
        <button class="hover:text-blue-500 flex flex-col items-center group">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
          <span class="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">校对</span>
        </button>
        <button class="hover:text-blue-500 flex flex-col items-center group text-blue-500">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>
          <span class="text-[10px]">大纲</span>
        </button>
        <button class="hover:text-blue-500 flex flex-col items-center group">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          <span class="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">角色</span>
        </button>
        <button class="hover:text-blue-500 flex flex-col items-center group">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span class="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">设定</span>
        </button>
        <div class="flex-1"></div>
        <button class="hover:text-blue-500 flex flex-col items-center group">
          <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path></svg>
          <span class="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">妙笔</span>
        </button>
      </aside>
    </div>

    <!-- Bottom Status Bar -->
    <footer class="h-8 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 text-xs text-gray-500 shrink-0 bg-gray-50 dark:bg-gray-900">
      <div class="flex items-center space-x-4">
        <button class="hover:text-gray-700 dark:hover:text-gray-300">+ 新建章节</button>
      </div>
      <div class="flex items-center space-x-4">
        <span>〇 计划: 剩 4,600</span>
        <span>本章: 0</span>
      </div>
    </footer>
  </div>
</template>
