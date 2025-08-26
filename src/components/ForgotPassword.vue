<template>
  <div class="account">
    <img class="img-fluid" src="static/images/login-bg-img.jpg" alt="">
    <div class="vertical-alignment-helper">
      <div class="vertical-align-center">
        <div class="container">
          <div class="account-box">
            <figure><img class="img-fluid" src="static/images/login-logo.png" alt=""></figure>
            <h4>Enter your email address</h4>
            <p>We’ll send you a link in order to verify your account</p>
            <form class="formBox">
              <div class="row">
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <input type="text" class="form-control eamil-lnk" placeholder="Email Address" v-model="email">
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button class="btn btn-custom" id="BtnSubmit" type="button" @click="ForgotPassword">Submit</button>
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
  export default {
    name: 'ForgotPassword',
    data() {
      return {
        email: '',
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
      ForgotPassword: function () {
        let BtnSubmit = $('#BtnSubmit')
        let app = this
        if (!this.email.IsValidEmail()) {
          app.$toast.show('Enter Correct email', 'Error', app.notificationSystem.options.failure)
          return false
        }
        BtnSubmit.attr('disabled', 'disabled');
        let formdata = new FormData()
        formdata.append('email', this.email);
        axios.post(axios.defaults.baseURL + '/ForgotPassword', formdata)
          .then(function (response) {
            app.$toast.show('Please check your mailbox for the forgotten code and additional instructions.', 'Success', app.notificationSystem.options.success)
          })
          .catch(function (response) {
            BtnSubmit.removeAttr('disabled')
            app.$toast.show(JSON.parse(response.request.response).message, 'Error', app.notificationSystem.options.failure)
          })
      }
    }
  }
</script>
