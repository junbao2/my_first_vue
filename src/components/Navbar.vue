<template>
  <nav class="navbar">
    <router-link to="/register">Register</router-link>
    <router-link to="/dashboard">Dashboard</router-link>
    <router-link to="/portfolio">Portfolios</router-link>
    <router-link to="/stocks">Stock Market</router-link>
    <button @click="logout">Logout</button>
  </nav>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.removeItem("token");
      this.$router.push("/login");
    },
  },
};
</script>

<style>
.navbar {
  background: #007bff;
  padding: 10px;
  display: flex;
  gap: 15px;
}
.navbar a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}
.navbar button {
  background: red;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
