<template>
   
      <div class="100vh">
        <header>
            <nav>
                <button class="navbar-toggler" id="hamburger" >
                    <img src="static/images/hamburger-icon.png" alt="">
                </button>

                <a class="navbar-brand" href="/dashboard"><img src="static/images/logo.png" alt="" style="width: 100px;"></a>
            </nav>
            <ul class="top-menu float-right">
                <li>
                    <div class="dropdown">
                        <a class="dropdown-toggle" data-toggle="dropdown" href="javascript:;">
                            <img v-if="pic != ''" :src="baseURL+'/Images/AttendeeProfile/'+pic" alt="" style="height: 51px;">
                            <img v-else src="static/images/admin-img-1.png" alt="">
                            <p>{{name}}</p>
                        </a>
                        <ul class="dropdown-menu">
                            <!-- <li><a href="/my-account">My Account</a></li> -->
                          
                            <li><a href="#"  v-on:click="logout">Logout</a></li>
                        </ul>
                    </div>
                </li>
            </ul>
        </header>


        <div class="f2f-main">
    
        <div class="f2f-content-wrapper">
          <div class="f2f-content-main">
        <div class="f2f-wrapper attendees-panel">
        <div class="vertical-alignment-helper">
      <div class="vertical-align-center">
        <div class="container">
          <div class="account-box register-box">
           
          
            <form class="formBox">
              <div class="row">
                <div class="col-sm-12 col-md-6 col-lg-6">
                  <div class="form-group">
                    <label>Current Password</label>
                      <input type="password" class="form-control password-input" v-model="oldPassword" placeholder="Current Password">
                      <i class="far fa-eye show-password"></i>
                  </div>
                </div>
                <div class="col-sm-12 col-md-6 col-lg-6">
                  <div class="form-group">
                    <label>New Password</label>
                      <input type="password" class="form-control password-input" v-model="newPassword" placeholder="New Password">
                      <i class="far fa-eye show-password"></i>
                  </div>
                </div>
                <div class="col-sm-12 col-md-6 col-lg-6">
                  <div class="form-group">
                    <label>Confirm New Password</label>
                      <input type="password" class="form-control password-input" v-model="confirmNewPassword" placeholder="Confirm New Password">
                      <i  class="far fa-eye show-password"></i>
                  </div>
                </div>
          
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button @click="ChangePassword" type="button" class="btn btn-custom width-auto mt-2">Update</button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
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
      created () {
    this.name = localStorage.getItem('LoggedInAccountLastName')

    this.$swal.fire({
        title: 'Default Password Error',
        text: 'You are using default password, which you need to change before moving forward.',
        icon: 'warning',
        showCancelButton: false,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ok'
      })
   
  },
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

        logout () {
      this.$swal.fire({
        title: 'Are you sure?',
        text: 'You Want To Logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes'
      }).then((result) => {
        if (result.value) {
          localStorage.clear()
          window.location.href = '/'
        }
      })
    },
        ChangePassword() {
          if (CheckIsNull(this.oldPassword) || CheckIsNull(this.newPassword) || CheckIsNull(this.confirmNewPassword)) {
            this.$toast.show('All fields are required.', 'Error', this.notificationSystem.options.failure)
          }
          if (this.newPassword !== this.confirmNewPassword) {
            this.$toast.show('Both the password and the confirm password must match.', 'Error', this.notificationSystem.options.failure)
            return false;
          }
          let app = this
          var formData = new FormData()
          formData.append('oldPassword', app.oldPassword)
          formData.append('newPassword', app.newPassword)
          axios.post(axios.defaults.baseURL + '/attendee/change/password', formData)
            .then(response => {
              //app.$toast.show(response.data.message, 'Success', this.notificationSystem.options.success)
              app.oldPassword = ''
              app.newPassword = ''
              app.confirmNewPassword = ''
              this.$swal.fire({
        title: 'Success',
        text: 'Password update successfull login again to continue.',
        icon: 'success',
    
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ok'
      }).then((result) => {
        if (result.value) {
          localStorage.clear()
          window.location.href = '/'
        }
      })
         
            })
            .catch(error => {
              app.$toast.show(error.response.data.message, 'Error', this.notificationSystem.options.failure)
            })
        }
      }
    }
  </script>
  