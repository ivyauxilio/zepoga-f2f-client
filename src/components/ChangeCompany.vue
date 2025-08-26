<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-content-main">
            <div class="title">
              <h4>Change Company</h4>
            </div>
            <form class="formBox">
              <div class="row">
                <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label style="float: left;margin-right: 30px;text-align: right;">Company</label>
                                                <span style="float: right;"><a href="#" @click="companyroute()" class="fa fa-plus">Add New Company</a></span>
                                                    <select class="select-search" v-model="Company" >
                                                        <option value="" disabled>Company</option>
                                                        <option v-bind:value='com.id' v-for='com in companies' v-bind:key='com.id'>{{com.name}}</option>
                                                </select>
                                            </div>
                                        </div>
                <div class="col-sm-6 col-md-4 col-lg-4">
                  <div class="form-group">
                    <button @click="ChangeComapny" type="button" class="btn btn-custom">Update</button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <footer>
        <ul class="footer-menu">
          <li><a href="javascript:;">Terms of use</a></li>
          <li><a href="javascript:;">Privacy policy </a></li>
          <li><a href="javascript:;">Cookie policy</a></li>
        </ul>
      </footer>
    </div>
  </div>
</template>
<script>
  import Nav from '../components/Layouts/Nav'
  import Sidebar from '../components/Layouts/Sidebar'
  import axios from 'axios'
  export default {
    components: { Nav, Sidebar },
    name: 'ChangePassword',
    data: function () {
      return {
        Company: 0,
      companies: [],
        notificationSystem: {
          options: {
            success: {
              position: 'bottomRight',
              messageColor: 'white',
              titleColor: 'white',
              backgroundColor: 'green'
            },
            failure: {
              position: 'bottomRight',
              messageColor: 'white',
              titleColor: 'white',
              backgroundColor: '#DC143C'
            }
          }
        }
      }
    },
  created () {
    this.GetAllCompanines()
    let user = JSON.parse(localStorage.getItem('user'))
    this.Company = user.companyId
  },
  methods: {
    companyroute () {
        this.$router.push({ path: '/addcompany', name: 'AddNewCompanyProfile' })
    },
    GetAllCompanines () {
    let app = this
    axios.get(axios.defaults.baseURL + '/attendee/get/companies/')
      .then(function (response) {
        app.companies = response.data.data
      })
    },
      ChangeComapny() {
        var app = this
        if (app.Company === '' || app.Company === null) {
          app.$toast.show('All fields are required.', 'Error', app.notificationSystem.options.failure)
        }
        axios.get(axios.defaults.baseURL + '/attendee/change/company?CompanyId=' + app.Company)
          .then(response => {
            app.Company = response.data.data
            let user = JSON.parse(localStorage.getItem('user'))
            user.companyId = app.Company
            localStorage.setItem('user', JSON.stringify(user))
            app.$toast.show(response.data.message, 'Success', app.notificationSystem.options.success)
          })
          .catch(error => {
            app.$toast.show(error.response.data.message, 'Error', app.notificationSystem.options.failure)
          })
      }
    }
  }
</script>
