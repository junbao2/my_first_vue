<template>
  <div class="container">
    <h2>Login</h2>
    <input v-model="email" placeholder="Email" type="email" />
    <input v-model="password" placeholder="Password" type="password" />
    <button @click="login">Login</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { email: "", password: "" };
  },
  methods: {
    async login() {
      try {
        const response = await axios.post("/users/login", {
          email: this.email,
          password: this.password
        });
        localStorage.setItem("token", response.data.access_token);
        this.$router.push("/dashboard");
      } catch (error) {
        console.error("API error:", error); // Use 'error' to avoid ESLint warning
        alert("Invalid credentials");
      }
    }
  }
};
</script>
