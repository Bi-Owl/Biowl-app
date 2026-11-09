<script setup>
import { ref } from 'vue';
import AdminSideMenu from '@/components/dashboard/AdminSideMenu.vue';
import UsersTable from '@/components/dashboard/UsersTable.vue';
import ExamsTable from '@/components/dashboard/ExamsTable.vue';
import QuestionManager from '@/components/dashboard/QuestionManager.vue';
import ReportCardTable from '@/components/dashboard/ReportCardTable.vue';
import ExamStatusOverview from '@/components/dashboard/ExamStatusOverview.vue';
import ExamAttemptList from '@/components/dashboard/ExamAttemptList.vue';

const currentView = ref('users'); // Default view
const selectedExamForQuestions = ref(null);
const selectedExamForStatus = ref(null);
const isMobileMenuOpen = ref(false);

const viewTitles = {
  users: 'مدیریت کاربران',
  exams: 'مدیریت آزمون‌ها',
  questions: 'مدیریت سوالات',
  'report-cards': 'کارنامه‌ها',
  'exam-status': 'وضعیت آزمون',
};

const handleNavigation = (view) => {
  currentView.value = view;
  // Reset selections when changing main view
  selectedExamForQuestions.value = null; 
  selectedExamForStatus.value = null;
  // Close drawer on mobile
  isMobileMenuOpen.value = false;
};

const handleManageQuestions = (exam) => {
  selectedExamForQuestions.value = exam;
};

const handleViewAttempts = (exam) => {
  selectedExamForStatus.value = exam;
};
</script>

<template>
  <div class="relative min-h-screen bg-gray-50 flex flex-col md:flex-row">
    <!-- Mobile Top Bar with Hamburger and Title -->
    <div class="md:hidden flex items-center bg-white px-4 py-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
      <div class="flex items-center space-x-2 space-x-reverse">
        <button
          @click="isMobileMenuOpen = true"
          class="p-2 -mr-1 rounded-lg text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-colors focus:outline-none"
          aria-label="باز کردن منو"
        >
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span class="text-base font-bold text-gray-800">
          {{ viewTitles[currentView] || 'پنل مدیریت' }}
        </span>
      </div>
    </div>

    <!-- Backdrop Overlay for Mobile -->
    <transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMobileMenuOpen"
        @click="isMobileMenuOpen = false"
        class="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
      ></div>
    </transition>

    <!-- Admin Side Menu Drawer -->
    <AdminSideMenu 
      class="fixed top-0 right-0 h-screen z-50 md:z-20 transition-transform duration-300 ease-in-out md:translate-x-0"
      :class="isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full md:shadow-md'"
      :current-view="currentView"
      @navigate="handleNavigation"
      @close="isMobileMenuOpen = false"
    />

    <!-- Main Content Area -->
    <div class="flex-grow flex flex-col p-4 sm:p-6 md:p-8 md:mr-64 transition-all w-full min-w-0">
      <div class="w-full bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-8 flex-grow">
        <UsersTable v-if="currentView === 'users'" />
        
        <div v-if="currentView === 'exams'">
          <ExamsTable />
        </div>

        <div v-if="currentView === 'questions'">
          <QuestionManager 
            v-if="selectedExamForQuestions"
            :exam="selectedExamForQuestions"
            @back="selectedExamForQuestions = null"
          />
          <ExamsTable 
            v-else 
            :is-selection-mode="true"
            @manage-questions="handleManageQuestions"
          />
        </div>

        <div v-if="currentView === 'exam-status'">
          <ExamAttemptList 
            v-if="selectedExamForStatus"
            :exam="selectedExamForStatus"
            @back="selectedExamForStatus = null"
          />
          <ExamStatusOverview 
            v-else 
            @view-attempts="handleViewAttempts"
          />
        </div>

        <ReportCardTable v-if="currentView === 'report-cards'" />
      </div>
    </div>
  </div>
</template>
