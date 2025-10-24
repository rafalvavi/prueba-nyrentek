<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-4">
      <div class="card">
        <div class="card-header">
          <h4 class="mb-0">Registro</h4>
        </div>
        <div class="card-body">
          <div v-if="error" class="alert alert-danger">
            {{ error }}
          </div>

          <form @submit.prevent="register">
            <div class="mb-3">
              <label for="name" class="form-label">Nombre</label>
              <input
                type="text"
                class="form-control"
                id="name"
                v-model="form.name"
                :class="{ 'is-invalid': errors.name }"
                required
              />
              <div v-if="errors.name" class="invalid-feedback">
                {{ errors.name[0] }}
              </div>
            </div>

            <div class="mb-3">
              <label for="email" class="form-label">Correo Electrónico</label>
              <input
                type="email"
                class="form-control"
                id="email"
                v-model="form.email"
                :class="{ 'is-invalid': errors.email }"
                required
              />
              <div v-if="errors.email" class="invalid-feedback">
                {{ errors.email[0] }}
              </div>
            </div>

            <div class="mb-3">
              <label for="password" class="form-label">Contraseña</label>
              <input
                type="password"
                class="form-control"
                id="password"
                v-model="form.password"
                :class="{ 'is-invalid': errors.password }"
                required
                minlength="8"
              />
              <div v-if="errors.password" class="invalid-feedback">
                {{ errors.password[0] }}
              </div>
              <div class="form-text">La contraseña debe tener al menos 8 caracteres.</div>
            </div>

            <div class="mb-3">
              <label for="password_confirmation" class="form-label">Confirmar Contraseña</label>
              <input
                type="password"
                class="form-control"
                id="password_confirmation"
                v-model="form.password_confirmation"
                :class="{ 'is-invalid': errors.password_confirmation }"
                required
              />
              <div v-if="errors.password_confirmation" class="invalid-feedback">
                {{ errors.password_confirmation[0] }}
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-100" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              Registrarse
            </button>
          </form>

          <div class="text-center mt-3">
            <p class="mb-0">
              ¿Ya tienes una cuenta?
              <router-link to="/login" class="text-decoration-none">Inicia sesión aquí</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '../stores/auth.js';

export default {
  name: 'Register',
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
      },
      errors: {},
      error: '',
    };
  },
  computed: {
    loading() {
      return this.authStore.loading;
    }
  },
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  methods: {
    async register() {
      this.errors = {};
      this.error = '';

      try {
        await this.authStore.register(this.form);
        // Redirect to dashboard after successful registration
        this.$router.push('/dashboard');
      } catch (error) {
        if (error.response?.status === 422) {
          this.errors = error.response.data.errors || {};
        } else {
          this.error = error.response?.data?.message || 'Error en el registro. Por favor, inténtalo de nuevo.';
        }
      }
    },
  },
};
</script>
