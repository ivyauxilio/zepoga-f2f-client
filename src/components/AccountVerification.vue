<style>
  .account.account-verification .account-box .formBox .form-group ul {
    display: inline-block;
    text-align: center;
    list-style: none;
    padding: 0;
    margin: 0;
    width: 100%;
  }

    .account.account-verification .account-box .formBox .form-group ul li {
      padding: 0 4px;
      display: inline-block;
    }
</style>
<template>
  <div class="account account-verification">
    <img class="img-fluid" src="static/images/login-bg-img.jpg" alt="">
    <div class="vertical-alignment-helper">
      <div class="vertical-align-center">
        <div class="container">
          <div class="account-box">
            <figure><img class="img-fluid" src="static/images/login-logo.png" alt=""></figure>
            <h4>Account Verification</h4>
            <p>We have sent you a verification code</p>
            <form class="formBox">
              <div class="row">
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <ul>
                      <li>
                        <input required v-model="first" type="text" maxlength="1" oninput="this.value=this.value.replace(/[^0-9]/g,'');" class="form-control" placeholder=".">
                      </li>
                      <li>
                        <input required v-model="second" type="text" class="form-control" placeholder=".">
                      </li>
                      <li>
                        <input required v-model="third" type="text" class="form-control" placeholder=".">
                      </li>
                      <li>
                        <input required v-model="four" type="text" class="form-control" placeholder=".">
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button class="btn btn-custom width-auto" v-on:click="verify">Submit</button>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group m-b-15">
                    <a href="javascript:;" v-on:click="resend">Reset Code</a>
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
    name: 'AccountVerification',
    data() {
      return {
        first: '',
        second: '',
        third: '',
        four: '',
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
    beforeCreate() {
      if (localStorage.getItem('UserId') === null) {
        this.$router.push({ name: 'ProfileCompletion' })
      }
    },
    methods: {
      resend(e) {
        let app = this
        e.preventDefault()
        let formdata = new FormData()
        formdata.append('id', parseInt(localStorage.getItem('UserId')))
        axios.post(axios.defaults.baseURL + '/attendee/resendcode/user', formdata)
          .then(function (response) {
            app.$toast.show('Code Resent Successfully', 'Success', app.notificationSystem.options.success)
          })
          .catch(error => {
            console.log(error)
          })
      },
      verify(e) {
        let app = this
        e.preventDefault()
        let code = this.first + this.second + this.third + this.four
        let formdata = new FormData()
        formdata.append('id', parseInt(localStorage.getItem('UserId')))
        formdata.append('verificationcode', code)
        axios.post(axios.defaults.baseURL + '/attendee/verification/user', formdata)
          .then(function (response) {
            app.$toast.show('Account Verified Successfully', 'Success', app.notificationSystem.options.success)
            location.href = "/login";
          })
          .catch(error => {
            app.$toast.show(error.response.data.message, 'Error', app.notificationSystem.options.failure)
          })
      }
    }
  }
</script>
