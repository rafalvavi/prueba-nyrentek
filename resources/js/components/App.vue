<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <router-link class="navbar-brand" to="/dashboard">
          To Do List - Nyrentek
        </router-link>
        
        <div class="navbar-nav ms-auto" v-if="authStore.isAuthenticated">
          <span class="navbar-text me-3">
            ¡Bienvenido, {{ authStore.currentUser?.name }}!
          </span>
          <button @click="logout" class="btn btn-outline-light btn-sm">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>

    <main class="container mt-4">
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
import { useAuthStore } from '../stores/auth.js';

export default {
  name: 'App',
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  methods: {
    async logout() {
      await this.authStore.logout();
      // Redirect to login after logout
      this.$router.push('/login');
    },
  },
};
</script>

<style scoped>
.navbar-brand {
  font-weight: bold;
}
</style>
