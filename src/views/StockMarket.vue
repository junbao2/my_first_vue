<template>
  <div class="container">
    <h2>Stock Market</h2>
    <input v-model="symbol" placeholder="Enter Stock Symbol" />
    <button @click="fetchStock">Get Stock Price</button>
    <div v-if="stock">
      <h3>{{ stock.name }} ({{ stock.symbol }})</h3>
      <p>Price: ${{ stock.price }}</p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      symbol: "",
      stock: null
    };
  },
  methods: {
    async fetchStock() {
      try {
        const response = await axios.get(`/stocks/${this.symbol}`);
        this.stock = response.data;
      } catch (error) {
        console.error("Error fetching stock", error);
      }
    }
  }
};
</script>
