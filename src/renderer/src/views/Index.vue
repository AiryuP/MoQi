<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Bookshelf from './Bookshelf.vue'
import Editor from './Editor.vue'

const activeTab = ref<'moqi' | 'editor'>('moqi')
const editorTitle = ref('')

const hasEditorTab = computed(() => editorTitle.value.length > 0)
const isMaximized = ref(false)

const openBook = (title: string): void => {
  editorTitle.value = title
  activeTab.value = 'editor'
}

const openMoqiTab = (): void => {
  activeTab.value = 'moqi'
}

const openEditorTab = (): void => {
  if (hasEditorTab.value) {
    activeTab.value = 'editor'
  }
}

const closeEditorTab = (): void => {
  editorTitle.value = ''
  activeTab.value = 'moqi'
}

const refreshMaximizeState = async (): Promise<void> => {
  isMaximized.value = await window.api.windowControls.isMaximized()
}

const minimizeWindow = async (): Promise<void> => {
  await window.api.windowControls.minimize()
}

const toggleMaximizeWindow = async (): Promise<void> => {
  isMaximized.value = await window.api.windowControls.toggleMaximize()
}

const closeWindow = async (): Promise<void> => {
  await window.api.windowControls.close()
}

onMounted(() => {
  void refreshMaximizeState()
})
</script>

<template>
  <div class="h-full w-full flex flex-col overflow-hidden bg-white dark:bg-gray-950">
    <div
      class="h-10 border-b border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 flex items-center justify-between pl-2 shrink-0"
      style="-webkit-app-region: drag"
    >
      <div class="flex items-end gap-1 h-full">
      <button
        @click="openMoqiTab"
        style="-webkit-app-region: no-drag"
        class="h-8 mb-0.5 px-4 rounded-t-md text-sm border border-b-0 transition-colors"
        :class="activeTab === 'moqi'
          ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-blue-600 dark:text-blue-400'
          : 'bg-transparent border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'"
      >
        <span class="inline-flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          墨契
        </span>
      </button>
      <div
        v-if="hasEditorTab"
        @click="openEditorTab"
        style="-webkit-app-region: no-drag"
        class="group h-8 mb-0.5 pl-3 pr-1 rounded-t-md text-sm border border-b-0 transition-colors max-w-80 flex items-center gap-2 cursor-pointer"
        :class="activeTab === 'editor'
          ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-blue-600 dark:text-blue-400'
          : 'bg-transparent border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'"
      >
        <span class="w-4 h-4 rounded-sm bg-blue-100 dark:bg-blue-900/50 text-[10px] font-semibold text-blue-600 dark:text-blue-300 inline-flex items-center justify-center shrink-0">
          书
        </span>
        <span class="truncate">{{ editorTitle }}</span>
        <button
          @click.stop="closeEditorTab"
          class="w-5 h-5 rounded flex items-center justify-center text-xs hover:bg-gray-200 dark:hover:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"
          :class="activeTab === 'editor' ? 'opacity-100' : ''"
        >
          ×
        </button>
      </div>
      </div>
      <div class="flex items-center">
        <button
          @click="minimizeWindow"
          style="-webkit-app-region: no-drag"
          class="w-11 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
        >
          <span class="text-base leading-none">—</span>
        </button>
        <button
          @click="toggleMaximizeWindow"
          style="-webkit-app-region: no-drag"
          class="w-11 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
        >
          <span class="text-sm leading-none">{{ isMaximized ? '❐' : '□' }}</span>
        </button>
        <button
          @click="closeWindow"
          style="-webkit-app-region: no-drag"
          class="w-11 h-10 flex items-center justify-center text-gray-600 hover:bg-red-500 hover:text-white dark:text-gray-300 transition-colors"
        >
          <span class="text-sm leading-none">✕</span>
        </button>
      </div>
    </div>
    <div class="flex-1 min-h-0">
      <Bookshelf v-if="activeTab === 'moqi'" @open-book="openBook" />
      <Editor v-else :book-title="editorTitle" @go-home="openMoqiTab" />
    </div>
  </div>
</template>
