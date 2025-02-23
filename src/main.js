import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:9000"; // FastAPI backend

const app = createApp(App);
app.use(router);
app.mount("#app");
