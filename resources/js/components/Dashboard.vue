<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Mis Tareas</h2>
      <button @click="showCreateForm = true" class="btn btn-primary">
        <i class="bi bi-plus-circle"></i> Agregar Tarea
      </button>
    </div>

    <!-- Success/Error Messages -->
    <div v-if="successMessage" class="alert alert-success alert-dismissible fade show">
      {{ successMessage }}
      <button type="button" class="btn-close" @click="successMessage = ''"></button>
    </div>
    
    <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show">
      {{ errorMessage }}
      <button type="button" class="btn-close" @click="errorMessage = ''"></button>
    </div>

    <!-- Create/Edit Task Form -->
    <div v-if="showCreateForm || editingTask" class="card mb-4">
      <div class="card-header">
        <h5 class="mb-0">{{ editingTask ? 'Editar Tarea' : 'Crear Nueva Tarea' }}</h5>
      </div>
      <div class="card-body">
        <form @submit.prevent="saveTask">
          <div class="mb-3">
            <label for="title" class="form-label">Título *</label>
            <input
              type="text"
              class="form-control"
              id="title"
              v-model="taskForm.title"
              :class="{ 'is-invalid': formErrors.title }"
              required
              maxlength="255"
            />
            <div v-if="formErrors.title" class="invalid-feedback">
              {{ formErrors.title[0] }}
            </div>
          </div>

          <div class="mb-3">
            <label for="description" class="form-label">Descripción</label>
            <textarea
              class="form-control"
              id="description"
              v-model="taskForm.description"
              :class="{ 'is-invalid': formErrors.description }"
              rows="3"
              maxlength="1000"
            ></textarea>
            <div v-if="formErrors.description" class="invalid-feedback">
              {{ formErrors.description[0] }}
            </div>
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-success" :disabled="formLoading">
              <span v-if="formLoading" class="spinner-border spinner-border-sm me-2"></span>
              {{ editingTask ? 'Actualizar' : 'Crear' }}
            </button>
            <button type="button" @click="cancelForm" class="btn btn-secondary">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Task Filters -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="row align-items-center">
          <div class="col-md-6">
            <div class="btn-group" role="group">
              <button
                type="button"
                class="btn"
                :class="filter === 'all' ? 'btn-primary' : 'btn-outline-primary'"
                @click="filter = 'all'"
              >
                Todas ({{ tasks.length }})
              </button>
              <button
                type="button"
                class="btn"
                :class="filter === 'pending' ? 'btn-primary' : 'btn-outline-primary'"
                @click="filter = 'pending'"
              >
                Pendientes ({{ pendingTasks.length }})
              </button>
              <button
                type="button"
                class="btn"
                :class="filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'"
                @click="filter = 'completed'"
              >
                Completadas ({{ completedTasks.length }})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tasks List -->
    <div v-if="loading" class="text-center py-4">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
    </div>

    <div v-else-if="filteredTasks.length === 0" class="text-center py-4">
      <p class="text-muted">{{ getEmptyMessage() }}</p>
    </div>

    <div v-else class="row">
      <div v-for="task in filteredTasks" :key="task.id" class="col-md-6 col-lg-4 mb-3">
        <div class="card task-item" :class="{ 'task-completed': task.completed }">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <h6 class="card-title mb-0" :class="{ 'text-decoration-line-through': task.completed }">
                {{ task.title }}
              </h6>
              <div class="dropdown position-relative">
                <button
                  class="btn btn-sm btn-outline-secondary dropdown-toggle"
                  type="button"
                  :id="'dropdown-' + task.id"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  ⋮
                </button>
                <ul class="dropdown-menu dropdown-menu-end" style="z-index: 1050;">
                  <li>
                    <button @click="toggleTask(task)" class="dropdown-item">
                      {{ task.completed ? 'Marcar como Pendiente' : 'Marcar como Completada' }}
                    </button>
                  </li>
                  <li>
                    <button @click="editTask(task)" class="dropdown-item">
                      Editar
                    </button>
                  </li>
                  <li><hr class="dropdown-divider"></li>
                  <li>
                    <button @click="deleteTask(task)" class="dropdown-item text-danger">
                      Eliminar
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            
            <p v-if="task.description" class="card-text small text-muted">
              {{ task.description }}
            </p>
            
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted">
                Creada: {{ formatDate(task.created_at) }}
              </small>
              <span v-if="task.completed" class="badge bg-success">Completada</span>
              <span v-else class="badge bg-warning">Pendiente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      tasks: [],
      loading: false,
      showCreateForm: false,
      editingTask: null,
      taskForm: {
        title: '',
        description: '',
      },
      formErrors: {},
      formLoading: false,
      successMessage: '',
      errorMessage: '',
      filter: 'all',
    };
  },
  computed: {
    pendingTasks() {
      return this.tasks.filter(task => !task.completed);
    },
    completedTasks() {
      return this.tasks.filter(task => task.completed);
    },
    filteredTasks() {
      switch (this.filter) {
        case 'pending':
          return this.pendingTasks;
        case 'completed':
          return this.completedTasks;
        default:
          return this.tasks;
      }
    },
  },
  async created() {
    await this.fetchTasks();
  },
  methods: {
    async fetchTasks() {
      this.loading = true;
      try {
        const response = await axios.get('/tasks');
        this.tasks = response.data.tasks;
      } catch (error) {
        this.errorMessage = 'Error al cargar las tareas. Por favor, actualiza la página.';
        console.error('Fetch tasks error:', error);
      } finally {
        this.loading = false;
      }
    },
    async saveTask() {
      this.formLoading = true;
      this.formErrors = {};

      try {
        let response;
        if (this.editingTask) {
          response = await axios.put(`/tasks/${this.editingTask.id}`, this.taskForm);
          this.successMessage = '¡Tarea actualizada exitosamente!';
        } else {
          response = await axios.post('/tasks', this.taskForm);
          this.successMessage = '¡Tarea creada exitosamente!';
        }

        await this.fetchTasks();
        this.cancelForm();
      } catch (error) {
        if (error.response?.status === 422) {
          this.formErrors = error.response.data.errors || {};
        } else {
          this.errorMessage = error.response?.data?.message || 'Error al guardar la tarea.';
        }
      } finally {
        this.formLoading = false;
      }
    },
    async toggleTask(task) {
      try {
        await axios.post(`/tasks/${task.id}/toggle`);
        await this.fetchTasks();
        this.successMessage = `¡Tarea marcada como ${task.completed ? 'pendiente' : 'completada'}!`;
      } catch (error) {
        this.errorMessage = 'Error al actualizar el estado de la tarea.';
        console.error('Toggle task error:', error);
      }
    },
    async deleteTask(task) {
      if (!confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
        return;
      }

      try {
        await axios.delete(`/tasks/${task.id}`);
        await this.fetchTasks();
        this.successMessage = '¡Tarea eliminada exitosamente!';
      } catch (error) {
        this.errorMessage = 'Error al eliminar la tarea.';
        console.error('Delete task error:', error);
      }
    },
    editTask(task) {
      this.editingTask = task;
      this.taskForm = {
        title: task.title,
        description: task.description || '',
      };
      this.showCreateForm = false;
    },
    cancelForm() {
      this.showCreateForm = false;
      this.editingTask = null;
      this.taskForm = {
        title: '',
        description: '',
      };
      this.formErrors = {};
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString();
    },
    getEmptyMessage() {
      switch (this.filter) {
        case 'pending':
          return 'No hay tareas pendientes. ¡Buen trabajo!';
        case 'completed':
          return 'Aún no hay tareas completadas.';
        default:
          return 'Aún no hay tareas. ¡Crea tu primera tarea!';
      }
    },
  },
};
</script>

<style scoped>
.task-completed {
  opacity: 0.7;
}

.task-item {
  transition: transform 0.2s ease;
  position: relative;
}

.task-item:hover {
  transform: translateY(-2px);
}

.dropdown-toggle::after {
  display: none;
}

.dropdown-toggle {
  border: none !important;
  background: transparent !important;
  font-size: 18px;
  font-weight: bold;
  color: #6c757d;
  padding: 4px 8px;
  line-height: 1;
}

.dropdown-toggle:hover {
  color: #495057 !important;
  background-color: #f8f9fa !important;
}

.dropdown-toggle:focus {
  box-shadow: none !important;
}

.dropdown-menu {
  border: 1px solid #dee2e6;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
  min-width: 160px;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}
</style>
