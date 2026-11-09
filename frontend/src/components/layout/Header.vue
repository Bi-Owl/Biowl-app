<template>
  <nav
    class="shadow-sm z-50 glassmorphism dynamic-island transition-all duration-300"
    :class="{ 'menu-open': isMobileMenuOpen }"
  >
    <div class="max-w-7xl mx-auto px-1 sm:px-2 lg:px-4">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
          <router-link to="/" class="flex-shrink-0 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="text-emerald-600 w-8 h-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
            </svg>
            <span class="text-xl font-bold text-emerald-600 mr-2">بیول | Biowl</span>
          </router-link>
        </div>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center space-x-2 space-x-reverse">
          <a
            href="#"
            class="text-emerald-600 px-3 py-2 rounded-md text-sm font-medium hover:scale-105 transition-transform"
          >
            خانه
          </a>
          <a
            href="#about-us"
            class="text-gray-600 hover:text-emerald-600 px-2 py-1 rounded-md text-sm font-medium hover:scale-105 transition-transform"
          >
            درباره ما
          </a>
          <a
            href="#programs"
            class="text-gray-600 hover:text-emerald-600 px-2 py-1 rounded-md text-sm font-medium hover:scale-105 transition-transform"
          >
            برنامه‌ها
          </a>
          <a
            href="#mentors"
            class="text-gray-600 hover:text-emerald-600 px-2 py-1 rounded-md text-sm font-medium hover:scale-105 transition-transform"
          >
            مربیان
          </a>
          <a
            href="#contact"
            class="text-gray-600 hover:text-emerald-600 px-2 py-1 rounded-md text-sm font-medium hover:scale-105 transition-transform"
          >
            تماس با ما
          </a>
        </div>

        <!-- Desktop Action Button -->
        <div class="hidden md:flex items-center">
          <router-link
            :to="auth.state.token ? '/dashboard' : '/auth'"
            class="bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-600 transition-colors"
          >
            {{ auth.state.token ? 'داشبورد' : 'ورود' }}
          </router-link>
        </div>

        <!-- Mobile Hamburger Button -->
        <div class="md:hidden flex items-center">
          <button
            type="button"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="inline-flex items-center justify-center p-2 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50/70 focus:outline-none transition-colors"
            aria-label="منو"
          >
            <!-- Hamburger Icon (when closed) -->
            <svg
              v-if="!isMobileMenuOpen"
              class="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <!-- Close Icon (when open) -->
            <svg
              v-else
              class="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu Dropdown -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform -translate-y-2 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-2 opacity-0"
      >
        <div
          v-if="isMobileMenuOpen"
          class="md:hidden pt-3 pb-3 border-t border-emerald-100/60 mt-1 flex flex-col space-y-1 text-right"
        >
          <a
            href="#"
            @click="closeMenu"
            class="text-emerald-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-emerald-50/60 transition-colors"
          >
            خانه
          </a>
          <a
            href="#about-us"
            @click="closeMenu"
            class="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-emerald-50/60 transition-colors"
          >
            درباره ما
          </a>
          <a
            href="#programs"
            @click="closeMenu"
            class="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-emerald-50/60 transition-colors"
          >
            برنامه‌ها
          </a>
          <a
            href="#mentors"
            @click="closeMenu"
            class="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-emerald-50/60 transition-colors"
          >
            مربیان
          </a>
          <a
            href="#contact"
            @click="closeMenu"
            class="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-emerald-50/60 transition-colors"
          >
            تماس با ما
          </a>

          <div class="pt-2 border-t border-gray-100/80">
            <router-link
              :to="auth.state.token ? '/dashboard' : '/auth'"
              @click="closeMenu"
              class="block text-center bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
            >
              {{ auth.state.token ? 'ورود به داشبورد' : 'ورود / ثبت‌نام' }}
            </router-link>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { auth } from '@/auth';

const isMobileMenuOpen = ref(false);
const route = useRoute();

const closeMenu = () => {
  isMobileMenuOpen.value = false;
};

watch(
  () => route.path,
  () => {
    closeMenu();
  }
);
</script>

<style scoped>
.glassmorphism {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 50px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.dynamic-island {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  max-width: 800px;
  border-radius: 50px;
  padding: 10px 20px;
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.dynamic-island.menu-open {
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}
</style>
