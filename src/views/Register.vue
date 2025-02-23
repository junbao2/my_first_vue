<template>
  <div class="container">
    <h2>Register</h2>
    <input v-model="username" placeholder="Username" />
    <input v-model="email" placeholder="Email" type="email" />
    <input v-model="password" placeholder="Password" type="password" />
    <button @click="register">Register</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { username: "", email: "", password: "" };
  },
  methods: {
    async register() {
      try {
        await axios.post("/users/register", {
          username: this.username,
          email: this.email,
          password: this.password
        });
        alert("Registration successful!");
        this.$router.push("/login");
      } catch (error) {
        console.error("API error:", error); // Use 'error' to avoid ESLint warning
        alert("Registration failed.");
      }
    }
  }
};
</script>

<style>
.container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
  background: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

input {
  display: block;
  width: 100%;
  margin: 10px 0;
  padding: 8px;
}

button {
  background: #007bff;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
}
</style>
