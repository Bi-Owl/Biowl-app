<template>
  <aside class="w-64 bg-white p-6 shadow-md flex-shrink-0 flex flex-col overflow-y-auto">
    <!-- Mobile Close Button -->
    <div class="flex md:hidden justify-end pb-2 mb-2">
      <button
        @click="$emit('close')"
        class="p-1.5 rounded-lg text-gray-500 hover:text-red-500 hover:bg-gray-100 transition-colors"
        aria-label="بستن منو"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <nav class="flex-grow mt-2 md:mt-8">
      <ul>
        <li @click="$emit('navigate', 'users')" 
            :class="[currentView === 'users' ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600']"
            class="flex items-center text-lg font-semibold py-3 px-4 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer">
          <i data-feather="users" class="ml-3"></i>
          <span>کاربر ها</span>
        </li>
        <li @click="$emit('navigate', 'exams')"
            :class="[currentView === 'exams' ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600']"
            class="flex items-center text-lg font-semibold py-3 px-4 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer mt-2">
          <i data-feather="book-open" class="ml-3"></i>
          <span>آزمون ها</span>
        </li>
        <li @click="$emit('navigate', 'questions')"
            :class="[currentView === 'questions' ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600']"
            class="flex items-center text-lg font-semibold py-3 px-4 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer mt-2">
          <i data-feather="help-circle" class="ml-3"></i>
          <span>سوالات</span>
        </li>
        <li @click="$emit('navigate', 'report-cards')"
            :class="[currentView === 'report-cards' ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600']"
            class="flex items-center text-lg font-semibold py-3 px-4 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer mt-2">
          <i data-feather="file-text" class="ml-3"></i>
          <span>کارنامه ها</span>
        </li>
        <li @click="$emit('navigate', 'exam-status')"
            :class="[currentView === 'exam-status' ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600']"
            class="flex items-center text-lg font-semibold py-3 px-4 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer mt-2">
          <i data-feather="activity" class="ml-3"></i>
          <span>وضعیت آزمون</span>
        </li>
      </ul>
    </nav>
    <!-- Logout Button -->
    <div class="mt-auto pt-6">
      <button @click="handleLogout" class="flex items-center w-full text-lg font-semibold text-red-500 py-3 px-4 rounded-lg hover:bg-red-50 transition-colors">
        <i data-feather="log-out" class="ml-3"></i>
        <span>خروج</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import feather from 'feather-icons';
import { adminAuth } from '@/adminAuth';

defineProps({
  currentView: {
    type: String,
    required: true,
  },
});

defineEmits(['navigate', 'close']);

const router = useRouter();

const handleLogout = () => {
  adminAuth.logout();
  router.push('/admin');
};

onMounted(() => {
  feather.replace();
});
</script>