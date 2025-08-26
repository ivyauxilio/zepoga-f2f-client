<template>
  <div>
    <header class="header-two">
      <div class="container">
        <div class="logo">
          <a href="javascript:;"><img src="static/images/logo.png" alt=""></a>
        </div>
      </div>
    </header>
    <section class="profile-completion">
      <div class="container">
        <div class="profile-completion-process">
          <h4>Profile Completion Process</h4>
          <div class="profile-completion-process-box">
            <div class="tab-content">
              <div id="process1" class="tab-pane" v-bind:class="{active:ProcessOneisActive}">
                <div class="progress-box">
                  <div class="progress">
                    <div class="progress-bar" style="width:100%"></div>
                  </div>
                </div>
                <div class="row">
                  <div class="col-sm-12 col-md-12">
                    <div class="add-logo">
                      <figure>
                        <img v-if="SelectedProfilePic != ''" class="img-fluid" :src="SelectedProfilePic" alt="">
                        <img v-else class="img-fluid" src="static/images/dummy-img-2.png" alt="">
                      </figure>
                      <div class="custom-file">
                        <input type="file" v-on:change="onProfilePictureChange" class="custom-file-input" id="inputGroupFile01">
                        <label class="custom-file-label" for="inputGroupFile01">Upload Profile</label>
                      </div>
                    </div>
                  </div>
                  <form class="formBox">
                    <div class="row">
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>First Name</label>
                          <input type="text" v-model="FirstName" class="form-control" @change="InputUpdate('FirstName')" placeholder="First Name">
                          <span v-if="FirstNameError != ''" class="error">{{FirstNameError}}</span>
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Middle Name</label>
                          <input type="text" v-model="MiddleName" class="form-control" placeholder="Middle Name">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Last Name</label>
                          <input type="text" v-model="LastName" class="form-control" @change="InputUpdate('LastName')" placeholder="Last Name">
                          <span v-if="LastNameError != ''" class="error">{{LastNameError}}</span>
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Gender</label>
                          <select class="select-search" @change="InputUpdate('Gender')" v-model="Gender">
                            <option value="">Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                          <span v-if="GenderError != ''" class="error">{{GenderError}}</span>
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Job Role</label>
                          <input v-model="JobRole" type="text" class="form-control" placeholder="Job Role">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Job Title</label>
                          <input v-model="JobTitle" type="text" class="form-control" placeholder="Job Title">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Email Address</label>
                          <input v-model="EmailAddress" type="text" class="form-control" placeholder="Email Address">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Mobile Phone</label>
                          <input v-model="MobilePhone" type="text" class="form-control" placeholder="Mobile Phone">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Work Phone (Direct)</label>
                          <input v-model="WorkPhone" type="text" class="form-control" placeholder="Work Phone (Direct)">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label style="float: left;margin-right: 30px;text-align: right;">Company</label>
                          <span style="float: right;"><a href="#" @click="companyroute()" class="fa fa-plus">Add New Company</a></span>
                          <select class="select-search" v-model="Company">
                            <option value="" disabled>Company</option>
                            <option v-bind:value='com.id' v-for="com in companies" v-bind:key="com.id">{{com.name}}</option>
                          </select>
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-8">
                        <div class="form-group">
                          <label>Location</label>
                          <input type="text" class="form-control" placeholder="Location" v-model="Location">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-6 col-lg-6">
                        <div class="form-group">
                          <label>Whatsapp</label>
                          <input v-model="Whatsapp" type="text" class="form-control whatsapp" placeholder="Whatsapp">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-6 col-lg-6">
                        <div class="form-group">
                          <label>WeChat</label>
                          <input v-model="WeChat" type="text" class="form-control wechat" placeholder="WeChat">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-6 col-lg-6">
                        <div class="form-group">
                          <label>Microsoft Teams</label>
                          <input v-model="MicrosoftTeams" type="text" class="form-control micr-team" placeholder="Microsoft Teams">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-6 col-lg-6">
                        <div class="form-group">
                          <label>LinkedIn</label>
                          <input v-model="Linkedin" type="text" class="form-control linkedin" placeholder="LinkedIn">
                        </div>
                      </div>
                      <div class="col-sm-12 col-md-12 col-lg-12">
                        <div class="form-group">
                          <label>Description</label>
                          <textarea v-model="Description" class="form-control" placeholder="Description"></textarea>
                        </div>
                      </div>
                      <div class="col-sm-12 col-md-12 col-lg-12">
                        <div class="form-group margin-0">
                          <button class="btn btn-custom" v-on:click="profileCompletionSubmit">Done</button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div id="process2" class="tab-pane" v-bind:class="{active:ProcessTwoisActive,fade:ProcessTwoisFade}">
                <div class="progress-box">
                  <div class="progress">
                    <div class="progress-bar" style="width:0%"></div>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" style="width:100%"></div>
                  </div>
                </div>
                <div class="row">
                  <form class="formBox">
                    <div class="row">
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Company Name</label>
                          <input v-model="CompanyName" type="text" class="form-control" placeholder="Company Name" disabled>
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Website</label>
                          <input v-model="Website" type="text" class="form-control" placeholder="Website">
                        </div>
                      </div>
                      <div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="form-group">
                          <label>Freight Management System</label>
                          <input v-model="FMS" type="text" class="form-control" placeholder="Freight Management System">
                        </div>
                      </div>
                      <div class="col-sm-12 col-md-12 col-lg-12">
                        <div class="form-group margin-0">
                          <a class="btn-custom" data-toggle="pill" href="#" v-on:click="changeIsActiveBack">Back</a>
                          <button class="btn btn-custom" v-on:click="profileCompletionSubmit">Done</button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <footer class="footer-two">
      <ul class="footer-menu">
        <li><a href="javascript:;">Terms of use</a></li>
        <li><a href="javascript:;">Privacy policy </a></li>
        <li><a href="javascript:;">Cookie policy</a></li>
      </ul>
    </footer>
  </div>
</template>
<script>
  import axios from 'axios'
  export default {
    name: 'ProfileCompletion',
    data() {
      return {
        Location: '',
        Company: 0,
        companies: [],
        ProcessOneisActive: true,
        ProcessTwoisActive: false,
        ProcessTwoisFade: true,
        profilePicture: '',
        FirstName: '',
        MiddleName: '',
        LastName: '',
        Gender: '',
        JobRole: '',
        JobTitle: '',
        EmailAddress: '',
        MobilePhone: '',
        WorkPhone: '',
        Whatsapp: '',
        WeChat: '',
        MicrosoftTeams: '',
        Linkedin: '',
        Description: '',
        CompanyName: '',
        Category: '',
        Website: '',
        FMS: '',
        Network: '',
        Credentials: '',
        FirstNameError: '',
        LastNameError: '',
        EmailAddressError: '',
        GenderError: '',
        SelectedProfilePic: '',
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
    beforeCreate() {
      this.ProcessOneisActive = true
      this.ProcessTwoisFade = true
      let app = this
      let user = parseInt(localStorage.getItem('UserId'))
      axios.get(axios.defaults.baseURL + '/attendee/get/userprofile/' + user)
        .then(function (response) {
          console.log(response)
          app.FirstName = response.data.data.firstName
          app.MiddleName = response.data.data.middleName
          app.LastName = response.data.data.lastName
          app.EmailAddress = response.data.data.emailAddress
          app.MobilePhone = response.data.data.mobilePhone
        })
    },
    created() {
      this.GetAllCompanines()
    },
    methods: {
      companyroute() {
        this.$router.push({ path: '/addcompany', name: 'AddNewCompanyProfile' })
      },
      InputUpdate(Type) {
        if (Type === 'FirstName') {
          this.FirstNameError = ''
        } else if (Type === 'LastName') {
          this.LastNameError = ''
        } else if (Type === 'Gender') {
          this.GenderError = ''
        }
      },
      GetAllCompanines() {
        let app = this
        axios.get(axios.defaults.baseURL + '/attendee/get/companies/')
          .then(function (response) {
            app.companies = response.data.data
          })
      },
      changeActive() {
        let app = this
        var letters = /^[A-Za-z]+$/
        var result = true
        if (app.FirstName.length < 3) {
          app.FirstNameError = 'First Name Should Contain More Than 5 Characters.'
          result = false
        }
        else if (app.FirstName.length > 30) {
          app.FirstNameError = 'First Name Should Not Contain More Than 30 Characters.'
          result = false
        }
        if (app.LastName.length < 3) {
          app.LastNameError = 'Last Name Should Contain More Than 5 Characters.'
          result = false
        }
        if (app.LastName.length > 30) {
          app.LastNameError = 'Last Name Should Not Contain More Than 30 Characters.'
          result = false
        }
        if (app.Gender === '') {
          app.GenderError = 'Please Select A Gender'
          result = false
        }
        if (result) {
          app.ProcessOneisActive = false
          app.ProcessTwoisActive = true
          app.ProcessTwoisFade = false
        }
      },
      changeIsActiveBack() {
        this.ProcessOneisActive = true
        this.ProcessTwoisActive = false
        this.ProcessTwoisFade = true
      },
      onProfilePictureChange(e) {
        this.profilePicture = e.target.files[0]
        this.createImage(e.target.files[0])
      },
      createImage(file) {
        var app = this
        var reader = new FileReader()
        reader.onload = (e) => {
          app.SelectedProfilePic = e.target.result
        }
        reader.readAsDataURL(file)
      },
      profileCompletionSubmit(e) {
        e.preventDefault()
        var letters = /^[A-Za-z]+$/
        var emailreg = /^[\w.%+-]+@[\w.-]+\.[\w]{2,6}$/
        let app = this
        if (app.FirstName.length < 3) {
          app.$toast.show('First Name Should Contain More Than 5 Characters.', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (!app.FirstName.match(letters)) {
          app.$toast.show('First Name Should Contain Not Contain Numbers Or Special Characters.', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (app.FirstName.length > 30) {
          app.$toast.show('First Name Should Not Contain More Than 30 Characters.', 'Error', app.notificationSystem.options.failure)
          return false
        }
        //if (!app.LastName.match(letters)) {
        //  app.$toast.show('Last Name Should Contain Not Contain Numbers Or Special Characters.', 'Error', app.notificationSystem.options.failure)
        //  return false
        //}
        if (app.LastName.length < 3) {
          app.$toast.show('Last Name Should Contain More Than 5 Characters.', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (app.LastName.length > 30) {
          app.$toast.show('Last Name Should Not Contain More Than 30 Characters.', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (app.EmailAddress.length > 25 || !app.EmailAddress.match(emailreg)) {
          app.$toast.show('Please Enter A Valid Email', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (app.Gender === '') {
          app.$toast.show('Please Select A Gender', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (Common.IsNumber(app.Company) == 0) {
          app.$toast.show('Please Select A Company', 'Error', app.notificationSystem.options.failure)
          return false
        }
        let formdata = new FormData()
        formdata.append('UserId', parseInt(localStorage.getItem('UserId')))
        formdata.append('FirstName', app.FirstName)
        formdata.append('MiddleName', app.MiddleName)
        formdata.append('LastName', app.LastName)
        formdata.append('Gender', app.Gender)
        formdata.append('JobRole', app.JobRole)
        formdata.append('JobTitle', app.JobTitle)
        formdata.append('Email', app.EmailAddress)
        formdata.append('MobilePhone', app.MobilePhone)
        formdata.append('WorkPhone', app.WorkPhone)
        formdata.append('WhatsApp', app.Whatsapp)
        formdata.append('WeChat', app.WeChat)
        formdata.append('MicrosoftTeamSkype', app.MicrosoftTeams)
        formdata.append('Twitter', app.Linkedin)
        formdata.append('Description', app.Description)
        formdata.append('ProfileImage', app.profilePicture)
        formdata.append('CompanyId', app.Company)
        axios.post('/attendee/update/userprofile', formdata)
          .then(function (response) {
            localStorage.setItem('isProfiledCompleted', JSON.stringify(true))
            app.$toast.show('Profile Completed Successfully', 'Success', app.notificationSystem.options.success)
            app.$router.push({ name: 'Login' })
          })
          .catch()
      }
    }
  }
</script>
