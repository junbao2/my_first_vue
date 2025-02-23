<template>
  <div class="container">
    <h2>My Portfolios</h2>
    <ul>
      <li v-for="portfolio in portfolios" :key="portfolio.id">
        {{ portfolio.name }} - Created: {{ portfolio.created_at }}
      </li>
    </ul>
    <input v-model="newPortfolioName" placeholder="New Portfolio Name" />
    <button @click="createPortfolio">Create Portfolio</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      portfolios: [],
      newPortfolioName: ""
    };
  },
  async created() {
    try {
      const response = await axios.get("/portfolios");
      this.portfolios = response.data;
    } catch (error) {
      console.error("Error fetching portfolios", error);
    }
  },
  methods: {
    async createPortfolio() {
      try {
        await axios.post("/portfolios", { name: this.newPortfolioName });
        this.newPortfolioName = "";
        this.created(); // Refresh the list
      } catch (error) {
        console.error("Error creating portfolio", error);
      }
    }
  }
};
</script>
