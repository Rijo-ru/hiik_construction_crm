<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark smeshariki-navbar">
      <div class="container">
        <a class="navbar-brand" href="#">
          <i class="fas fa-hard-hat me-2 bounce"></i>
          Смешарики CRM
        </a>
        <div class="navbar-text ms-auto">
          <small>Строим с улыбкой! 😊</small>
        </div>
      </div>
    </nav>
    
    <Dashboard />
    
    <footer class="bg-dark text-white text-center py-3 mt-5">
      <div class="container">
        <p class="mb-0">© 2024 Смешарики Construction CRM. Все права защищены.</p>
        <small>Крош, Нюша, Бараш и вся команда!</small>
      </div>
    </footer>
  </div>
</template>

<script>
import Dashboard from './views/Dashboard.vue';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/assets/smeshariki.css';

export default {
  name: 'App',
  components: {
    Dashboard
  }
}
</script>

<style>
#app {
  font-family: 'Comic Sans MS', 'Marker Felt', cursive;
  background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%);
  min-height: 100vh;
}
</style>