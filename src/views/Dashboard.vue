<template>
  <div class="container">
    <h2>Welcome, {{ user.username }}</h2>
    <p>Email: {{ user.email }}</p>
    <p>Member since: {{ user.created_at }}</p>
    <router-link to="/portfolio">View Portfolio</router-link>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { user: {} };
  },
  async created() {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("/users/profile", {
        params: { token }
      });
      this.user = response.data;
    } catch (error) {
      console.error("API error:", error); // Use 'error' to avoid ESLint warning
      this.$router.push("/login");
    }
  }
};
</script>
