<template>
  <div class="dashboard">
    <div class="container mt-4">
      <!-- Заголовок -->
      <h1 class="smeshariki-title text-center mb-4">
        <i class="fas fa-hard-hat smesharik-icon bounce"></i>
        Смешарики CRM - Строительная компания
      </h1>

      <!-- Общая статистика -->
      <div class="row mb-4">
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card card-smesharik krosh pulse">
            <div class="card-body text-center">
              <i class="fas fa-building fa-2x mb-2"></i>
              <h5 class="card-title">Объекты</h5>
              <p class="card-text display-6">{{ statistics?.total_sites || 0 }}</p>
              <small class="opacity-75">Крош строит!</small>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card card-smesharik nyusha pulse">
            <div class="card-body text-center">
              <i class="fas fa-clipboard-list fa-2x mb-2"></i>
              <h5 class="card-title">Отчеты</h5>
              <p class="card-text display-6">{{ statistics?.total_reports || 0 }}</p>
              <small class="opacity-75">Нюша считает!</small>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card card-smesharik barash pulse">
            <div class="card-body text-center">
              <i class="fas fa-users fa-2x mb-2"></i>
              <h5 class="card-title">Сотрудники</h5>
              <p class="card-text display-6">{{ statistics?.total_employees || 0 }}</p>
              <small class="opacity-75">Бараш работает!</small>
            </div>
          </div>
        </div>
        <div class="col-md-3 col-sm-6 mb-3">
          <div class="card card-smesharik losyash pulse">
            <div class="card-body text-center">
              <i class="fas fa-ruble-sign fa-2x mb-2"></i>
              <h5 class="card-title">Общая стоимость</h5>
              <p class="card-text fs-4">{{ formatCurrency(statistics?.total_cost || 0) }}</p>
              <small class="opacity-75">Лосяш считает!</small>
            </div>
          </div>
        </div>
      </div>

      <!-- Строительные объекты -->
      <div class="card card-smesharik mb-4">
        <div class="card-header bg-transparent border-0">
          <h5 class="mb-0 text-center">
            <i class="fas fa-hard-hat me-2"></i>
            Строительные объекты Кроша
          </h5>
        </div>
        <div class="card-body">
          <div v-if="loading.sites" class="text-center py-4">
            <div class="spinner-smesharik mx-auto"></div>
            <p class="mt-3 text-muted">Крош ищет объекты...</p>
          </div>
          
          <div v-else-if="sitesError" class="alert alert-danger text-center">
            <i class="fas fa-exclamation-triangle me-2"></i>
            Ошибка загрузки объектов: {{ sitesError }}
          </div>
          
          <div v-else>
            <table class="table table-smeshariki">
              <thead>
                <tr>
                  <th>Название</th>
                  <th>Адрес</th>
                  <th>Статус</th>
                  <th>Прораб</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="site in sites" :key="site.id">
                  <td class="fw-bold">{{ site.name }}</td>
                  <td>{{ site.address }}</td>
                  <td>
                    <span :class="`badge badge-smesharik ${getStatusBadge(site.status)}`">
                      {{ getStatusText(site.status) }}
                    </span>
                  </td>
                  <td>
                    <i class="fas fa-user-hard-hat me-1"></i>
                    {{ site.supervisor_name }}
                  </td>
                </tr>
                <tr v-if="sites.length === 0">
                  <td colspan="4" class="text-center text-muted py-4">
                    <i class="fas fa-inbox fa-2x mb-2"></i>
                    <p>Нет строительных объектов</p>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <Pagination
              v-if="sitesPagination && sitesPagination.total > 1"
              :current-page="sitesPagination.current"
              :total-pages="sitesPagination.total"
              @page-change="loadSites"
              class="mt-4"
            />
          </div>
        </div>
      </div>

      <!-- Последние отчеты -->
      <div class="card card-smesharik mb-4">
        <div class="card-header bg-transparent border-0">
          <h5 class="mb-0 text-center">
            <i class="fas fa-clipboard-check me-2"></i>
            Отчеты Нюши
          </h5>
        </div>
        <div class="card-body">
          <div v-if="loading.reports" class="text-center py-4">
            <div class="spinner-smesharik mx-auto"></div>
            <p class="mt-3 text-muted">Нюша проверяет отчеты...</p>
          </div>
          
          <div v-else-if="reportsError" class="alert alert-danger text-center">
            <i class="fas fa-exclamation-triangle me-2"></i>
            Ошибка загрузки отчетов: {{ reportsError }}
          </div>
          
          <div v-else>
            <table class="table table-smeshariki">
              <thead>
                <tr>
                  <th>Объект</th>
                  <th>Дата</th>
                  <th>Вид работы</th>
                  <th>Объем</th>
                  <th>Стоимость</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="report in reports" :key="report.id">
                  <td class="fw-bold">{{ report.construction_site_name }}</td>
                  <td>{{ formatDate(report.date) }}</td>
                  <td>
                    <i class="fas fa-tools me-1"></i>
                    {{ report.work_type_name }}
                  </td>
                  <td>
                    <span class="badge bg-info text-dark">
                      {{ report.volume_completed }}
                    </span>
                  </td>
                  <td class="fw-bold text-success">
                    {{ formatCurrency(report.total_cost) }}
                  </td>
                </tr>
                <tr v-if="reports.length === 0">
                  <td colspan="5" class="text-center text-muted py-4">
                    <i class="fas fa-file-alt fa-2x mb-2"></i>
                    <p>Нет отчетов</p>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <Pagination
              v-if="reportsPagination && reportsPagination.total > 1"
              :current-page="reportsPagination.current"
              :total-pages="reportsPagination.total"
              @page-change="loadReports"
              class="mt-4"
            />
          </div>
        </div>
      </div>

      <!-- Сотрудники -->
      <div class="card card-smesharik">
        <div class="card-header bg-transparent border-0">
          <h5 class="mb-0 text-center">
            <i class="fas fa-user-friends me-2"></i>
            Команда Бараша
          </h5>
        </div>
        <div class="card-body">
          <div v-if="loading.employees" class="text-center py-4">
            <div class="spinner-smesharik mx-auto"></div>
            <p class="mt-3 text-muted">Бараш собирает команду...</p>
          </div>
          
          <div v-else-if="employeesError" class="alert alert-danger text-center">
            <i class="fas fa-exclamation-triangle me-2"></i>
            Ошибка загрузки сотрудников: {{ employeesError }}
          </div>
          
          <div v-else>
            <table class="table table-smeshariki">
              <thead>
                <tr>
                  <th>Имя</th>
                  <th>Фамилия</th>
                  <th>Должность</th>
                  <th>Телефон</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="employee in employees" :key="employee.id">
                  <td class="fw-bold">
                    <i class="fas fa-user me-1"></i>
                    {{ employee.first_name }}
                  </td>
                  <td>{{ employee.last_name }}</td>
                  <td>
                    <span class="badge bg-secondary">
                      {{ employee.position }}
                    </span>
                  </td>
                  <td>
                    <i class="fas fa-phone me-1"></i>
                    {{ employee.phone_number }}
                  </td>
                </tr>
                <tr v-if="employees.length === 0">
                  <td colspan="4" class="text-center text-muted py-4">
                    <i class="fas fa-users-slash fa-2x mb-2"></i>
                    <p>Нет сотрудников</p>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <Pagination
              v-if="employeesPagination && employeesPagination.total > 1"
              :current-page="employeesPagination.current"
              :total-pages="employeesPagination.total"
              @page-change="loadEmployees"
              class="mt-4"
            />
          </div>
        </div>
      </div>

      <!-- Кнопка обновления -->
      <div class="text-center mt-4">
        <button @click="loadAllData" class="btn btn-smesharik btn-nyusha" :disabled="isLoading">
          <i class="fas fa-sync me-2" :class="{ 'fa-spin': isLoading }"></i>
          Обновить данные
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from '@/api';
import Pagination from '@/components/Pagination.vue';

export default {
  name: 'Dashboard',
  components: {
    Pagination
  },
  data() {
    return {
      statistics: null,
      sites: [],
      reports: [],
      employees: [],
      loading: {
        statistics: false,
        sites: false,
        reports: false,
        employees: false
      },
      errors: {
        statistics: null,
        sites: null,
        reports: null,
        employees: null
      },
      sitesPagination: null,
      reportsPagination: null,
      employeesPagination: null
    };
  },
  computed: {
    sitesError() { return this.errors.sites; },
    reportsError() { return this.errors.reports; },
    employeesError() { return this.errors.employees; },
    isLoading() {
      return this.loading.statistics || this.loading.sites || 
             this.loading.reports || this.loading.employees;
    }
  },
  async mounted() {
    await this.loadAllData();
  },
  methods: {
    async loadAllData() {
      await Promise.all([
        this.loadStatistics(),
        this.loadSites(1),
        this.loadReports(1),
        this.loadEmployees(1)
      ]);
    },

    async loadStatistics() {
      this.loading.statistics = true;
      this.errors.statistics = null;
      
      try {
        const response = await api.getOverallStatistics();
        this.statistics = response.data;
      } catch (error) {
        console.error('Ошибка загрузки статистики:', error);
        this.errors.statistics = error.response?.data?.message || error.message;
      } finally {
        this.loading.statistics = false;
      }
    },

    async loadSites(page = 1) {
      this.loading.sites = true;
      this.errors.sites = null;
      
      try {
        const response = await api.getSites(page);
        this.sites = response.data.results.slice(0, 5);
        this.sitesPagination = {
          current: page,
          total: Math.ceil(response.data.count / 5)
        };
      } catch (error) {
        console.error('Ошибка загрузки объектов:', error);
        this.errors.sites = error.response?.data?.message || error.message;
      } finally {
        this.loading.sites = false;
      }
    },

    async loadReports(page = 1) {
      this.loading.reports = true;
      this.errors.reports = null;
      
      try {
        const response = await api.getReports(page);
        this.reports = response.data.results.slice(0, 5);
        this.reportsPagination = {
          current: page,
          total: Math.ceil(response.data.count / 5)
        };
      } catch (error) {
        console.error('Ошибка загрузки отчетов:', error);
        this.errors.reports = error.response?.data?.message || error.message;
      } finally {
        this.loading.reports = false;
      }
    },

    async loadEmployees(page = 1) {
      this.loading.employees = true;
      this.errors.employees = null;
      
      try {
        const response = await api.getEmployees(page);
        this.employees = response.data.results.slice(0, 5);
        this.employeesPagination = {
          current: page,
          total: Math.ceil(response.data.count / 5)
        };
      } catch (error) {
        console.error('Ошибка загрузки сотрудников:', error);
        this.errors.employees = error.response?.data?.message || error.message;
      } finally {
        this.loading.employees = false;
      }
    },

    formatCurrency(amount) {
      if (!amount) return '0 ₽';
      return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0
      }).format(amount);
    },

    formatDate(dateString) {
      if (!dateString) return '';
      return new Date(dateString).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    },

    getStatusText(status) {
      const statusMap = {
        planning: 'Планирует (Лосяш)',
        in_progress: 'В работе (Крош)',
        on_hold: 'Приостановлен (Пин)',
        completed: 'Завершен (Совунья)'
      };
      return statusMap[status] || status;
    },

    getStatusBadge(status) {
      const badgeMap = {
        planning: 'badge-planning',
        in_progress: 'badge-in_progress',
        on_hold: 'badge-on_hold',
        completed: 'badge-completed'
      };
      return badgeMap[status] || 'badge-planning';
    }
  }
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%);
  padding-bottom: 2rem;
}

.card-smesharik {
  border-radius: 20px;
  border: none;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.card-smesharik:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}

.card-smesharik.krosh {
  background: linear-gradient(135deg, #4FC3F7 0%, #29B6F6 100%);
  color: white;
}

.card-smesharik.nyusha {
  background: linear-gradient(135deg, #F48FB1 0%, #F06292 100%);
  color: white;
}

.card-smesharik.barash {
  background: linear-gradient(135deg, #BA68C8 0%, #AB47BC 100%);
  color: white;
}

.card-smesharik.losyash {
  background: linear-gradient(135deg, #FFB74D 0%, #FFA726 100%);
  color: white;
}

.table-smeshariki {
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.table-smeshariki thead th {
  background: linear-gradient(90deg, #4FC3F7 0%, #F48FB1 100%);
  color: white;
  border: none;
  font-weight: bold;
  text-align: center;
  padding: 1rem;
}

.table-smeshariki tbody tr {
  transition: background-color 0.3s ease;
}

.table-smeshariki tbody tr:hover {
  background-color: rgba(79, 195, 247, 0.1);
}

.table-smeshariki tbody td {
  padding: 1rem;
  vertical-align: middle;
}

.badge-smesharik {
  border-radius: 15px;
  padding: 0.5rem 1rem;
  font-weight: bold;
  font-size: 0.8rem;
}

.badge-planning {
  background: #FFB74D;
  color: white;
}

.badge-in_progress {
  background: #4FC3F7;
  color: white;
}

.badge-on_hold {
  background: #A1887F;
  color: white;
}

.badge-completed {
  background: #4DB6AC;
  color: white;
}

.smeshariki-title {
  color: #BA68C8;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  font-weight: bold;
  margin-bottom: 2rem;
  position: relative;
  font-size: 2.2rem;
}

.smeshariki-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background: linear-gradient(90deg, #4FC3F7 0%, #F48FB1 100%);
  border-radius: 2px;
}

.spinner-smesharik {
  width: 3rem;
  height: 3rem;
  border: 4px solid rgba(79, 195, 247, 0.3);
  border-radius: 50%;
  border-top: 4px solid #4FC3F7;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.btn-smesharik {
  border-radius: 25px;
  border: none;
  font-weight: bold;
  padding: 12px 30px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  font-size: 1.1rem;
}

.btn-nyusha {
  background: #F48FB1;
  color: white;
}

.btn-smesharik:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.btn-smesharik:disabled {
  opacity: 0.6;
  transform: none;
}

@media (max-width: 768px) {
  .smeshariki-title {
    font-size: 1.8rem;
  }
  
  .card-smesharik {
    margin-bottom: 1rem;
  }
  
  .table-smeshariki {
    font-size: 0.9rem;
  }
  
  .btn-smesharik {
    padding: 10px 20px;
    font-size: 1rem;
  }
}
</style>