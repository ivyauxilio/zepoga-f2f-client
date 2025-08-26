<template>
        <div class="f2f-wrapper attendees-panel">
            <Nav/>
        <div class="100vh">
            <div class="f2f-main">
                <Sidebar/>
                <div class="f2f-content-wrapper">
                    <div class="account account-verification">
                    <div class="account-box register-box" style="width:100%; border-radius:0px; border:0px; !important">
                    <form class="formBox">
                            <div class="row">
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>First Name*</label>
                                        <input type="text" class="form-control user-lnk" placeholder="First Name" v-model="firstName" required>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Last Name*</label>
                                        <input type="text" class="form-control user-lnk" v-model="lastName" placeholder="Last Name" required>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Email Address*</label>
                                        <input type="text" class="form-control eamil-lnk" v-model="email" placeholder="Email Address" required>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Mobile Number*</label>
                                        <input type="text" class="form-control phone-lnk" v-model="mobileNumber" placeholder="Mobile Number" required>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Country*</label>
                                        <select class="select-search" v-model="countryId">
                                            <option disabled value="0">Country</option>
                                            <option
                                            v-for="country in countries"
                                            :key="country.id"
                                            v-bind:value="country.id"
                                            >
                                            {{ country.countryName }}
                                            </option>
                                        </select>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Role*</label>
                                        <select class="select-search" v-model="role">
                                            <option disabled value="02">Role</option>
                                            <option value="0"> Viewer</option>
                                            <option value="1"> Editor</option>
                                            <option value="2"> Contributor</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Password*</label>
                                        <input type="password" class="form-control pass-lnk" v-model="password" placeholder="Password" required>
                                    </div>
                                </div>
                                <div class="col-sm-12 col-md-6 col-lg-6">
                                    <div class="form-group">
                                        <label>Confirm Password*</label>
                                        <input type="password" class="form-control pass-lnk" v-model="confirmPassword" placeholder="Confirm Password" required>
                                    </div>
                                </div>
                            </div>
                        </form>
                        <div class="col-sm-12 col-md-12 col-lg-12">
                                    <div class="form-group">
                                        <button @click="Register" class="btn btn-custom width-auto">Register</button>
                                        <button @click="Cancle" class="btn btn-custom width-auto">Cancle</button>
                                    </div>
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
</template>
<script>
import Nav from '../components/Layouts/Nav'
import Sidebar from '../components/Layouts/Sidebar'
import axios from 'axios'
export default{
  components: {Nav, Sidebar},
  name: 'AddTeamMember',
data () {
    return {
      firstName: '',
      lastName: '',
      email: '',
      companyName: '',
      mobileNumber: '',
      password: '',
      confirmPassword: '',
      countries: {},
      countryId: '0',
      role: '02',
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
  beforeCreate () {
    let app = this
    axios.get(axios.defaults.baseURL + '/attendee/get/countries')
      .then(function (response) {
        app.countries = response.data.data
        console.table(app.countries)
      })
      .catch()
  },
  methods: {
    Cancle () {
          this.$router.push({ name: 'Team' })
    },
    Register (e) {
      let app = this
      var letters = /^[A-Za-z]+$/
      var emailreg = /^[\w.%+-]+@[\w.-]+\.[\w]{2,6}$/
      var numbers = /^[0-9]+$/
      var passwordregex = new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})')
      e.preventDefault()
      if (app.firstName.length < 5) {
        app.$toast.show('First Name Should Contain More Than 5 Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (!app.firstName.match(letters)) {
        app.$toast.show('First Name Should Contain Not Contain Numbers Or Special Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.firstName.length > 30) {
        app.$toast.show('First Name Should Not Contain More Than 30 Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (!app.lastName.match(letters)) {
        app.$toast.show('Last Name Should Contain Not Contain Numbers Or Special Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.lastName.length < 5) {
        app.$toast.show('Last Name Should Contain More Than 5 Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.lastName.length > 30) {
        app.$toast.show('Last Name Should Not Contain More Than 30 Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.email.length > 25 || !app.email.match(emailreg)) {
        app.$toast.show('Please Enter A Valid Email', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.password.length < 5) {
        app.$toast.show('Password Should Be More Than 5 Characters.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (!app.password.match(passwordregex)) {
        app.$toast.show('Password Should Contain One Uppercase, One Lowercase, One Number And A Special Character.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.password !== app.confirmPassword) {
        app.$toast.show('Password And Confirm Password Should Match.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.mobileNumber.length < 5) {
        app.$toast.show('Mobile Number Should Contain More Than 5 Numbers.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (!app.mobileNumber.match(numbers)) {
        app.$toast.show('Please Enter A Valid Mobile Number.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.mobileNumber.length > 30) {
        app.$toast.show('Mobile Number Should Not Contain More Than 30 Numbers.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (app.countryId === '0') {
        app.$toast.show('Please Select A Country.', 'Error', app.notificationSystem.options.failure)
        return false
      }
      let formData = new FormData()
      formData.append('FirstName', app.firstName)
      formData.append('LastName', app.lastName)
      formData.append('Email', app.email)
      formData.append('Password', app.password)
      formData.append('MobilePhone', app.mobileNumber)
      formData.append('CountryId', parseInt(app.countryId))
      formData.append('ConfirmPassword', app.confirmPassword)
      formData.append('Role', app.role)

      axios.post(axios.defaults.baseURL + '/attendee/add/team_member', formData)
        .then(function (response) {
          console.log(response)
          app.$router.push({ name: 'Team' })
          app.$toast.show(response.data.message, 'Success', app.notificationSystem.options.success)
        })
        .catch(error => {
          app.$toast.show(error.response.data.message, 'Error', app.notificationSystem.options.failure)
          return false
        })
    }
  }
}
</script>
