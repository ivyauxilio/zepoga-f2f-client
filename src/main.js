// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from "vue";
import App from "./App";
import router from "./router";
import axios from "axios";
import VueIziToast from "vue-izitoast";
import AxiosPlugin from "vue-axios-cors";
import "izitoast/dist/css/iziToast.min.css";
import VueSweetalert2 from "vue-sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

Vue.config.productionTip = false;
Vue.use(AxiosPlugin);
// Vue.use(require('vue-moment'))
Vue.use(VueSweetalert2);
Vue.use(VueIziToast);

//axios.defaults.baseURL = 'https://zepoga.somee.com'
// axios.defaults.baseURL = 'https://localhost:44358'
axios.defaults.baseURL = "https://localhost:5001";
//axios.defaults.baseURL = 'https://api.zepoga.com'
//axios.defaults.baseURL = 'https://staging.api.zepoga.com'

//axios.defaults.baseURL = 'https://uat.api.zepoga.com'
axios.defaults.headers.post["Access-Control-Allow-Origin"] = "*";
// axios.defaults.headers.post['Content-Type'] = 'application/json'
axios.defaults.headers.post["Content-Type"] = "multipart/form-data";
axios.defaults.headers.common["Authorization"] =
  "Bearer " + localStorage.getItem("jwt");
// axios.defaults.headers.common['Authorization'] = 'Bearer ' + token

/* eslint-disable no-new */
new Vue({
  el: "#app",
  router,
  components: { App },
  template: "<App/>"
});
