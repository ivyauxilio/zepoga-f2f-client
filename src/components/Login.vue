<style>
  .account {
    background-image: url('/static/images/login-bg-img.jpg'); /* Replace 'your-image-url.jpg' with the actual path or URL of your image */

    background-size: cover;
  }
</style>
<template>

  <div class="account">
    <img class="img-fluid" style="visibility:hidden" src="static/images/login-bg-img.jpg" alt="">
    <div class="vertical-alignment-helper">
      <div class="vertical-align-center">
        <div class="container">
          <div class="account-box">
            <figure><img class="img-fluid" src="static/images/login-logo.png" alt="" style="width: 100px;"></figure>
            <form class="formBox">
              <div class="row">
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <label>Email Address</label>
                    <input v-model="email" type="text" class="form-control eamil-lnk" placeholder="Email Address">
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <label>Password</label>
                    <input v-model="password" type="password" class="password-input form-control pass-lnk" placeholder="Password">
                    <i style=" top: 50%;" class="far fa-eye show-password"></i>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button :disabled="IsDisabledButton" @click="login" class="btn btn-custom">Login</button>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group m-b-15">
                    <a href="/forgotpassword">Forgot Password?</a>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <p class="margin-0">New to Face2Face Scheduler? <a href="/register">Register Now</a></p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-bar"></div>
  </div>
</template>

<script>
  import axios from 'axios'
  import moment from 'moment'
  export default {
    name: 'Login',
    data() {
      return {
        email: '',
        password: '',
        IsDisabledButton: false,
        notificationSystem: {
          options: {
            success: {
              position: 'topRight',
              messageColor: 'white',
              titleColor: 'white',
              backgroundColor: 'green'
            },
            failure: {
              position: 'topRight',
              messageColor: 'white',
              titleColor: 'white',
              backgroundColor: '#DC143C'
            }
          }
        }
      }
    },
    methods: {
      login(e) {
        const app = this;
        if (this.email === '' || this.password === '') {
          e.preventDefault()
          this.$toast.show('Please Enter A Valid Email And Password.', 'Error', this.notificationSystem.options.failure)
          return false
        }
        e.preventDefault()
        app.IsDisabledButton = true;
        var params = {
          Email: app.email,
          Password: app.password
        }
        axios.post(axios.defaults.baseURL + '/Login', params)
          .then(function (response) {
            console.log(response.data.user.isActive)
            if (response.data.user.isActive === false) {
              app.$toast.show('Please Verify Your Account First', 'Error', app.notificationSystem.options.failure)
              app.$router.push({ name: 'AccountVerification' })
              localStorage.setItem('UserId', response.data.user.id)
              return false
            }
            if (response.data.user.role === 'Admin') {
              app.$toast.show('Please Login To The Admin Portal', 'Error', app.notificationSystem.options.failure)
              return false
            }


            localStorage.setItem('time', moment())
            app.$toast.show('User Logged In Successfully', 'Success', app.notificationSystem.options.success)
            localStorage.setItem('jwt', response.data.token)
            localStorage.setItem('LoggedInAccountLastName', response.data.user.lastName)
            localStorage.setItem('user', JSON.stringify(response.data.user))
            localStorage.setItem('UserId', JSON.stringify(response.data.user.id))
            localStorage.setItem('isProfiledCompleted', JSON.stringify(response.data.user.isProfiledCompleted))
            localStorage.setItem('profileImage', JSON.stringify(response.data.account.profileImage))
            localStorage.setItem('defaultPassword', response.data.defaultPassword)
            setTimeout(function (scope) {
              window.location.reload()
              if (response.data.user.isProfiledCompleted === false) {
                app.$router.push({ name: 'ProfileCompletion' })
              } else {
                if (response.data.defaultPassword == true) {
                  app.$router.push({ name: 'ChangePasswordLogin' })
                }
                else {
                  app.$router.push({ name: 'Dashboard' })
                }
              }
            }, 2500, this)
            return true
          })
          .catch(function (response) {
            app.$toast.show('Email Or Password Incorrect', 'Error', app.notificationSystem.options.failure)
            app.password = '';
            app.IsDisabledButton = false;
            return false
          })
      }
    }
  }
</script>
