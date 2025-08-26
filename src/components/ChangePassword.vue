<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-content-main">
            <div class="title">
              <h4>Change Password</h4>
            </div>
            <form class="formBox">
              <div class="row">
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Current Password</label>
                    <input type="password" class="form-control password-input" v-model="oldPassword" placeholder="Current Password">
                    <i class="far fa-eye show-password"></i>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>New Password</label>
                    <input type="password" class="form-control password-input" v-model="newPassword" placeholder="New Password">
                    <i class="far fa-eye show-password"></i>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Confirm New Password</label>
                    <input type="password" class="form-control password-input" v-model="confirmNewPassword" placeholder="Confirm New Password">
                    <i  class="far fa-eye show-password"></i>
                  </div>
                </div>
              </div>
              <div class="row">
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button @click="ChangePassword" type="button" class="btn btn-custom">Update</button>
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
        admins: {},
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: '',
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
    methods: {
      ChangePassword() {
        if (CheckIsNull(this.oldPassword) || CheckIsNull(this.newPassword) || CheckIsNull(this.confirmNewPassword)) {
          this.$toast.show('All fields are required.', 'Error', this.notificationSystem.options.failure)
        }
        if (this.newPassword !== this.confirmNewPassword) {
          this.$toast.show('Both the password and the confirm password must match.', 'Error', this.notificationSystem.options.failure)
        }
        let app = this
        var formData = new FormData()
        formData.append('oldPassword', app.oldPassword)
        formData.append('newPassword', app.newPassword)
        axios.post(axios.defaults.baseURL + '/attendee/change/password', formData)
          .then(response => {
            app.$toast.show(response.data.message, 'Success', this.notificationSystem.options.success)
            app.oldPassword = ''
            app.newPassword = ''
            app.confirmNewPassword = ''
          })
          .catch(error => {
            app.$toast.show(error.response.data.message, 'Error', this.notificationSystem.options.failure)
          })
      }
    }
  }
</script>
