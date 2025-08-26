<template>
        <div class="f2f-wrapper attendees-panel">
            <Nav/>
        <div class="100vh">
            <div class="f2f-main">
                <Sidebar/>
                <div class="f2f-content-wrapper">
                    <div class="f2f-page-bar">
                        <ul class="breadcrumb">
                            <li class="breadcrumb-item"><a href="javascript:;">Dashboard </a></li>
                            <li class="breadcrumb-item">My Account</li>
                        </ul>
                    </div>
                    <div class="f2f-content-main">
                        <div class="my-account">
                            <div class="account-info">
                                <div class="user-img">
                                    <img v-if = ProfilePic class="img-fluid" :src="ProfilePic" alt="">
                                    <img v-else class="img-fluid" src="static/images/dummy-image.png" alt="">
                                </div>
                                <div class="user-content">
                                    <h4>{{Name}}</h4>
                                    <ul>
                                        <li>
                                            <p>Company</p>
                                            <span><a href="javascript:;">{{Company}}</a></span>
                                        </li>
                                        <li>
                                            <p>Networks</p>
                                            <span>{{Networks}} Contacts</span>
                                        </li>
                                        <li>
                                            <p>Specialization</p>
                                            <span>{{Specialization}}</span>
                                        </li>
                                        <li>
                                            <p>Department</p>
                                            <span>{{Department}}</span>
                                        </li>
                                        <li>
                                            <p>Location</p>
                                            <span>{{Location}}</span>
                                        </li>
                                        <li>
                                            <p>Status</p>
                                            <span class="green">{{Status}}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="account-form">
                                <form class="formBox">
                                    <div class="row">
                                        <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label>Gender</label>
                                                <input type="text" class="form-control" placeholder="Gender" :disabled="isUpdate" v-model="Gender">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label>Job Role</label>
                                                <input type="text" class="form-control" placeholder="Job Role" :disabled="isUpdate" v-model="JobRole">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label>Job Title</label>
                                                <input type="text" class="form-control" placeholder="Job Title" :disabled="isUpdate" v-model="JobTitle">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label>Email Address</label>
                                                <input type="text" class="form-control" placeholder="Email Address" :disabled="isUpdate" v-model="EmailAddress">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label>Mobile Phone</label>
                                                <input type="text" class="form-control" placeholder="Mobile Phone"  :disabled="isUpdate" v-model="MobilePhone">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-4 col-lg-4">
                                            <div class="form-group">
                                                <label>Work Phone (Direct)</label>
                                                <input type="text" class="form-control" placeholder="Work Phone" :disabled="isUpdate" v-model="WorkPhone">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-6 col-lg-6">
                                            <div class="form-group">
                                                <label>Whatsapp</label>
                                                <input type="text" class="form-control whatsapp" placeholder="Whatsapp" :disabled="isUpdate" v-model="Whatsapp">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-6 col-lg-6">
                                            <div class="form-group">
                                                <label>WeChat</label>
                                                <input type="text" class="form-control wechat" placeholder="WeChat" :disabled="isUpdate" v-model="WeChat">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-6 col-lg-6">
                                            <div class="form-group">
                                                <label>Microsoft Teams</label>
                                                <input type="text" class="form-control micr-team" placeholder="Microsoft Teams"  :disabled="isUpdate" v-model="MicrosoftTeams">
                                            </div>
                                        </div>
                                        <div class="col-sm-6 col-md-6 col-lg-6">
                                            <div class="form-group">
                                                <label>LinkedIn</label>
                                                <input type="text" class="form-control linkedin" placeholder="LinkedIn" :disabled="isUpdate" v-model="LinkedIn">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <label>Description</label>
                                                <textarea class="form-control" placeholder="Description"  :disabled="isUpdate" v-model="Description"></textarea>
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
export default{
  components: {Nav, Sidebar},
  name: 'MyAccount',
   data () {
    return {
    ProfilePic: '',
    Name: '',
    Company: '',
    Networks: '',
    Specialization: '',
    Department: '',
    Location: '',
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
    isUpdate: true
    }
  },
  created () {
    let app = this
    axios.get(axios.defaults.baseURL + '/attendee/get/usercurrentprofile/' + localStorage.getItem('UserId'))
      .then(function (response) {
        console.log(response)
        var data = response.data.data
        app.Name = data.firstName + ' ' + data.lastName
        app.ProfilePic = data.ProfileImage
        app.Company = data.companyName
        app.Networks = data.networks
        app.Specialization = data.specialization
        app.Department = data.category
        app.Location = data.location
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
      })
  },
  methods: {

  }
}
</script>
