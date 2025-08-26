<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-page-bar">
            <ul class="breadcrumb">
              <li class="breadcrumb-item"><a href="javascript:;">Dashboard </a></li>
              <li class="breadcrumb-item">Manage Profiles</li>
            </ul>
          </div>
          <div class="f2f-content-main">
            <div class="manage-profile">
              <ul class="add-profile">
                <!--<li>
                  <a @click="addnewprofile()" href="javascript:;">
                    <img class="img-fluid" src="static/images/plus-icon-2.png" alt="">
                    <p>Add Profile</p>
                  </a>
                </li>-->
                <!--<li v-for="profile in currentProfiles" v-bind:key="profile.id">
                  <figure :class="SelectedprofileId == profile.id ?  'active' : ''" v-if="profile.logo !== null" @click="getDetailForProfile(profile)">
                    <img class="img-fluid" :src="base +'/Images/AttendeeProfile/'+profile.profileImage" style="height: -webkit-fill-available; width: 100%" alt="">
                  </figure>
                  <figure v-else @click="getDetailForProfile(profile)">
                    <img class="img-fluid" src="static/images/dummy-img.png" style="width: 100%" alt="">
                  </figure>
                  <span>{{profile.jobTitle}}</span>
                </li>-->
              </ul>
            </div>
            <div class="my-account">
              <div class="account-form">
                <form class="formBox" :id="FormId">
                  <div class="row">
                    <!-- Profile -->
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <div class="user-img">
                          <img v-if=SelectedProfilePic class="img-fluid mb-2" :src="SelectedProfilePic" alt="">
                          <img v-else class="img-fluid mb-2" src="static/images/dummy-img-2.png" alt="">
                          <div class="custom-file">
                            <input type="file" v-on:change="onFileChangeProfile" class="custom-file-input" id="inputGroupFile01">
                            <label class="custom-file-label" for="inputGroupFile01">Upload Profile</label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- Action buttons -->
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <div class="edit d-flex flex-column">
                          <div v-if="IsEnabled" class="btn btn-success mb-2">
                            <a v-if="!IsAdd" href="#" @click="updateProfile()">
                              <em class="fas fa-save"></em> Update Profile
                            </a>
                            <a v-else href="#" @click="addProfile()">
                              <em class="fas fa-save"></em> Save Profile
                            </a>
                          </div>
                          <div class="btn btn-danger" style="display:none" v-if="IsEnabled">
                            <a class="delt" href="#" @click="deleteProfile">
                              <em class="fas fa-trash-alt"></em> Delete Profile
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="col-sm-4 col-md-4 col-lg-4">
                      <div class="form-group">
                        <label>First Name</label>
                        <input type="text" class="form-control validate" data-is-required="true" placeholder="First Name" v-model="FirstName" id="FirstName" name="FirstName">
                      </div>
                    </div>
                    <div class="col-sm-4 col-md-4 col-lg-4">
                      <div class="form-group">
                        <label>Middle Name</label>
                        <input type="text" class="form-control validate"  placeholder="MiddleName" v-model="MiddleName" id="MiddleName" name="MiddleName">
                      </div>
                    </div>
                    <div class="col-sm-4 col-md-4 col-lg-4">
                      <div class="form-group">
                        <label>Last Name</label>
                        <input type="text" class="form-control validate"  placeholder="Last Name" v-model="LastName" id="LastName" name="LastName">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>Job Title</label>
                        <input type="text" class="form-control validate" data-is-required="true" placeholder="Job Title" v-model="JobTitle" id="JobTitle" name="JobTitle">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" class="form-control validate" data-is-required="true" data-regex-sample="****@****.***" placeholder="****@****.***" v-model="EmailAddress" id="EmailAddress" name="EmailAddress">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-4 col-lg-4">
                      <div class="form-group">
                        <label>Mobile Phone</label>
                        <input type="text" class="form-control validate" placeholder="Mobile Phone" v-model="MobilePhone">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-4 col-lg-4">
                      <div class="form-group">
                        <label>Work Phone (Direct)</label>
                        <input type="text" class="form-control validate" placeholder="Work Phone" v-model="WorkPhone">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-4 col-lg-4">
                      <div class="form-group">
                        <label>Company</label>
                        <input type="text" class="form-control validate" placeholder="Company" v-model="CompanyName">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>Country</label>
                        <select class="form-control validate" v-model="CountryId" id="CountryId" name="CountryId" data-is-required="true" v-if="Countries != null">
                          <option v-for="c in Countries" :value="c.id">{{c.countryName}}</option>
                        </select>
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>City</label>
                        <input type="text" class="form-control validate" placeholder="City" v-model="City">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>Whatsapp</label>
                        <input type="text" class="form-control whatsapp validate" placeholder="Whatsapp" v-model="Whatsapp">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>WeChat</label>
                        <input type="text" class="form-control wechat validate" placeholder="WeChat" v-model="WeChat">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>Microsoft Teams</label>
                        <input type="text" class="form-control micr-team validate" placeholder="Microsoft Teams" v-model="MicrosoftTeams">
                      </div>
                    </div>
                    <div class="col-sm-6 col-md-6 col-lg-6">
                      <div class="form-group">
                        <label>LinkedIn</label>
                        <input type="text" class="form-control linkedin validate" placeholder="LinkedIn" v-model="LinkedIn">
                      </div>
                    </div>
                    <div class="col-sm-12 col-md-12 col-lg-12">
                      <div class="form-group">
                        <label>Description</label>
                        <textarea class="form-control" placeholder="Description validate" v-model="Description"></textarea>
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
</template>
<script>
  import Nav from '../components/Layouts/Nav'
  import Sidebar from '../components/Layouts/Sidebar'
  import axios from 'axios'
  export default {
    components: { Nav, Sidebar },
    name: 'ManageProfiles',
    data() {
      return {
        currentProfiles: '',
        SelectedProfilePic: '',
        ProfilePic: '',
        Name: '',
        FirstName: '',
        LastName: '',
        MiddleName: '',
        Company: '',
        Networks: '',
        Specialization: '',
        Department: '',
        City: '',
        Status: '',
        Gender: '',
        JobRole: '',
        JobTitle: '',
        EmailAddress: '',
        MobilePhone: '',
        WorkPhone: '',
        Whatsapp: '',
        WeChat: '',
        MicrosoftTeams: '',
        LinkedIn: '',
        Description: '',
        isUpdate: false,
        Edit: 'Edit',
        AccountId: 0,
        IsAdd: true,
        ServiceId: '',
        CountryId: '',
        CompanyName: '',
        companies: [],
        SelectedprofileId: 0,
        base: axios.defaults.baseURL,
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
        },
        Common: Common,
        FormId: Common.Random(),
        IsEnabled: true,
        Countries: []
      }
    },
    beforeCreate() {
      const app = this;

    },
    created() {
      const app = this;
      axios.get(axios.defaults.baseURL + '/attendee/get/userallprofile/' + localStorage.getItem('UserId'))
        .then(function (response) {
          app.currentProfiles = response.data.data
          app.getDetailForProfile(app.currentProfiles[0]);
        });
      app.GetCountry();
    },
    methods: {
      onFileChangeProfile(e) {
        var files = e.target.files || e.dataTransfer.files
        if (!files.length) {
          return
        }
        this.createImage(files[0])
        this.ProfilePic = files[0]
      },
      createImage(file) {
        var app = this
        var reader = new FileReader()
        reader.onload = (e) => {
          app.SelectedProfilePic = e.target.result
        }
        reader.readAsDataURL(file)
      },
      addnewprofile() {
        let app = this
        app.SelectedprofileId = 0
        app.IsAdd = true
        app.Name = ''
        app.SelectedProfilePic = ''
        app.ProfilePic = ''
        app.Networks = ''
        app.Specialization = ''
        app.Department = ''
        app.City = ''
        app.Status = ''
        app.Gender = ''
        app.JobRole = ''
        app.JobTitle = ''
        app.EmailAddress = ''
        app.MobilePhone = ''
        app.WorkPhone = ''
        app.Whatsapp = ''
        app.WeChat = ''
        app.MicrosoftTeams = ''
        app.LinkedIn = ''
        app.Description = ''
        app.AccountId = ''
      },
      getDetailForProfile(profiledata) {
        let app = this
        var data = profiledata
        app.SelectedprofileId = data.Id
        app.FirstName = data.firstName
        app.MiddleName = data.middleName
        app.LastName = data.lastName
        app.ProfilePic = data.profileImage
        app.SelectedProfilePic = axios.defaults.baseURL + '/Images/AttendeeProfile/' + data.profileImage
        app.CompanyName = data.companyName
        app.Company = data.companyId
        app.Specialization = data.specialization
        app.Department = data.category
        app.City = data.city
        app.Status = data.status ? 'Active' : 'false'
        app.Gender = data.gender
        app.JobRole = data.jobRole
        app.JobTitle = data.jobTitle
        app.EmailAddress = data.emailAddress
        app.MobilePhone = data.mobilePhone
        app.WorkPhone = data.workPhone
        app.Whatsapp = data.whatsapp
        app.WeChat = data.weChat
        app.MicrosoftTeams = data.microsoftTeams
        app.LinkedIn = data.linkedIn
        app.Description = data.description
        app.AccountId = data.accountId;
        app.CountryId = data.countryId;
        app.IsAdd = false
        app.isUpdate = false
      },
      updateProfile() {
        const app = this;
        app.IsEnabled = false;
        const form = $(`#${app.FormId}`);
        const result = Common.IsValid(form);
        if (!result.status) {
          app.$toast.show('Error', 'Error', app.notificationSystem.options.failure);
          app.IsEnabled = true;
          return false;
        }
        let config = { headers: { 'Content-Type': 'multipart/form-data' } }
        let formData = new FormData()
        formData.append('FirstName', app.FirstName)
        formData.append('MiddleName', app.MiddleName)
        formData.append('LastName', app.LastName)
        formData.append('CompanyId', app.Company)
        formData.append('Email', app.EmailAddress)
        formData.append('JobRole', app.JobRole)
        formData.append('JobTitle', app.JobTitle)
        formData.append('City', app.City)
        formData.append('MobilePhone', app.MobilePhone)
        formData.append('WorkPhone', app.WorkPhone)
        formData.append('WhatsApp', app.Whatsapp)
        formData.append('WeChat', app.WeChat)
        formData.append('MicrosoftTeamSkype', app.MicrosoftTeams)
        formData.append('Description', app.Description)
        formData.append('ProfileImage', app.ProfilePic)
        formData.append('CountryId', app.CountryId)
        formData.append('Id', app.AccountId)
        axios.post('/attendee/update/userprofile',
          formData, config
        ).then(response => {
          app.IsEnabled = true;
          app.$toast.show('Profile has been updated', 'Success', app.notificationSystem.options.success)
          location.reload();
        })
          .catch(error => {
            app.$toast.show(error.response.data.error, 'Error', app.notificationSystem.options.failure)
            app.IsEnabled = true;
          })
      },
      addProfile() {
        const app = this;
        this.isSubmit = true;
        const form = $(`#${app.FormId}`);
        const result = Common.IsValid(form);
        if (!result.status) {
          app.$toast.show('Error', 'Error', app.notificationSystem.options.failure);
          return false;
        }
        let config = { headers: { 'Content-Type': 'multipart/form-data' } }
        let formData = new FormData()
        formData.append('FirstName', app.FirstName)
        formData.append('MiddleName', app.MiddleName)
        formData.append('LastName', app.LastName)
        formData.append('Email', app.EmailAddress)
        formData.append('Department', app.Department)
        formData.append('City', app.City)
        formData.append('Gender', app.Gender)
        formData.append('JobRole', app.JobRole)
        formData.append('JobTitle', app.JobTitle)
        formData.append('MobilePhone', app.MobilePhone)
        formData.append('WorkPhone', app.WorkPhone)
        formData.append('WhatsApp', app.Whatsapp)
        formData.append('WeChat', app.WeChat)
        formData.append('MicrosoftTeamSkype', app.MicrosoftTeams)
        formData.append('Description', app.Description)
        formData.append('ProfileImage', app.ProfilePic)
        formData.append('CountryId', app.CountryId)
        /* formData.append('ProfileImage', app.ServiceId)*/
        axios.post('/attendee/add/profile',
          formData, config
        ).then(response => {
          app.$toast.show('Profile has been added', 'Success', app.notificationSystem.options.success)
          location.reload();
        })
          .catch(error => {
            app.$toast.show(error.response.data.message, 'Error', app.notificationSystem.options.failure)
          })
      },
      deleteProfile() {
        let app = this
        if (app.AccountId !== 0) {
          axios.get(axios.defaults.baseURL + '/attendee/delete/userprofile/' + app.AccountId)
            .then(function (response) {
              location.reload();
              //app.currentProfiles = response.data.data
            })
            .catch(error => {
              app.$toast.show(error.response.data.message, 'Error', app.notificationSystem.options.failure)
            })
        }
      },
      GetCountry() {
        const app = this;
        axios.get(axios.defaults.baseURL + '/attendee/get/countries')
          .then(function (response) {
            app.Countries = response.data.data;
          })
          .catch(error => {
            app.$toast.show('Country not found...', 'Error', app.notificationSystem.options.failure)
          })
      }
    }
  }
</script>
