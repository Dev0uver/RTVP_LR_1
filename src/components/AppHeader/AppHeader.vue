<template>
  <div class="header">
    <h1 class="title">Каталог предметов</h1>
    <nav class="nav">
      <router-link to="/" class="nav-link">Главная</router-link>
      <router-link to="/update-item" class="nav-link">Добавить предмет</router-link>
    </nav>
  </div>
</template>

<script lang="ts">
export default {
  name: "AppHeader",
};
</script>

<style scoped>
.header {
  background: #4a90e2;
  color: white;
  padding: 1rem;
  text-align: center;
}

.title {
  margin: 0;
}

.nav {
  margin-top: 0.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  margin: 0 0.5rem;
  font-weight: bold;
}

.nav-link:hover {
  text-decoration: underline;
}

@media (max-width: 600px) {
  .nav {
    margin-top: 1rem;
  }

  .nav-link {
    display: inline-block;
    margin: 0.3rem;
  }
}
</style>
