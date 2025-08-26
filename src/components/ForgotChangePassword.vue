<template>
  <div class="account">
    <img class="img-fluid" src="static/images/login-bg-img.jpg" alt="">
    <div class="vertical-alignment-helper">
      <div class="vertical-align-center">
        <div class="container">
          <div class="account-box">
            <figure><img class="img-fluid" src="static/images/login-logo.png" alt=""></figure>
            <h4>Password reset request</h4>
            <form class="formBox" id="MyForm">
              <div class="row">
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <input data-min-length="6" data-max-length="6" type="text" class="form-control validate" id="Code" data-is-required="true" placeholder="Code" v-model="Code">
                  </div>
                  <div class="form-group">
                    <input type="password" class="form-control password-input validate" data-min-length="6" data-confirm-password="#ConfirmPassword" data-is-required="true" id="Passsword" placeholder="Password" v-model="Password">
                    <i style="top:44%" class="far fa-eye show-password"></i>
                  </div>
                  <div class="form-group">
                    <input type="password" data-is-required="true" data-name="Confirm Password" data-min-length="6" class="form-control password-input validate" id="ConfirmPassword" placeholder="Confirm Password" v-model="ConfirmPassword">
                    <i style="top:75%" class="far fa-eye show-password"></i>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button class="btn btn-custom" id="BtnSubmit" type="button" @click="ForgotChangePassword">Submit</button>
                    <button style="margin-top:10px" class="btn btn-danger btn-block" id="BtnBack" type="button" @click="Back">Back</button>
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
    name: 'ForgotChangePassword',
    data() {
      return {
        Code: '',
        Password: '',
        ConfirmPassword: '',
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
    created() {
      this.ReadQueryString()
    },
    methods: {
      Back: function () {
        window.history.back()
      },
      ReadQueryString: function () {
        const urlParams = new URLSearchParams(window.location.search)
        this.Code = urlParams.get('Code')
      },
      ForgotChangePassword: function () {
        let BtnSubmit = $('#BtnSubmit')
        let app = this
        let MyForm = $('#MyForm')
        let CheckValdiation = IsValid(MyForm)
        if (!CheckValdiation.status) {
          app.$toast.show(`${CheckIsNullAndReplace(CheckValdiation.message, 'Something went wrong.')}`, 'Error', app.notificationSystem.options.failure)
          return false
        }
        BtnSubmit.attr('disabled', 'disabled')
        let formdata = new FormData()
        formdata.append('Code', this.Code)
        formdata.append('Password', this.Password)
        axios.post(axios.defaults.baseURL + '/ForgotChangePassword', formdata)
          .then(function (response) {
            BtnSubmit.removeAttr('disabled')
            app.$toast.show('Please note that the new password you chose has been successfully implemented. Sign In Now To Continue Using This Service.', 'Success', app.notificationSystem.options.success)
            setTimeout(function () {
              window.location.href = '/'
            }, 3000)

          })
          .catch(function (response) {
            BtnSubmit.removeAttr('disabled');
            app.$toast.show(JSON.parse(response.request.response).message, 'Error', app.notificationSystem.options.failure);
          })
      }
    }
  }
</script>
