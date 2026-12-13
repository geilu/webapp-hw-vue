<script setup>
import { useRouter } from "vue-router";
import { ref } from "vue";

defineProps({
  activeTab: String,
});

const router = useRouter();

const isLoggedIn = ref(!!localStorage.getItem("token"));

function logout() {
  localStorage.removeItem("token");
  router.push("/login");
}
</script>

<template>
  <div class="page-header">
    <nav>
      <router-link
        to="/"
        class="header-link"
        :class="{ active: activeTab === 'home' }"
        >Home</router-link
      >
      <router-link
        v-if="!isLoggedIn"
        to="/login"
        class="header-link"
        :class="{ active: activeTab === 'login' }"
        >Log in</router-link
      >
    </nav>
    <button v-if="isLoggedIn" class="logout-button" @click="logout">
      Log out
    </button>
  </div>
</template>

<style>
.page-header {
  background-color: #c8e5fa;
  display: flex;
  flex-direction: row;
  padding: 1.5em;
  justify-content: space-between;
}
.header-link {
  color: #092747;
  text-decoration: none;
  padding: 0.5em 1em;
  text-transform: uppercase;
  transition: background-color 0.1s ease-in-out, color 0.1s ease-in-out;
  border-radius: 8px;
  font-weight: 800;
}
.header-link:hover {
  background-color: #a2ccea;
  transition: background-color 0.1s ease-in-out, color 0.1s ease-in-out;
}
.active {
  text-decoration: underline;
}
.logout-button {
  background-color: transparent;
  border: none;
  color: var(--dark);
}
.logout-button:hover {
  background-color: transparent;
}
</style>
