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
                <h4>Company Profile</h4>
                <div class="profile-completion-process-box">
                    <div class="tab-content">
                        <div class="row">
                            <div class="">
                                <div class="add-profile">
                                </div>
                                <div class="coverBox">
                                    <div class="banner-img">
                                        <img v-if="selectedCompanyCover == '' || selectedCompanyCover == null" class="img-fluid" src="static/images/banner-image-3.jpg" alt="">
                                        <img v-else class="img-fluid" :src="selectedCompanyCover" style="width: 100%" alt="">
                                    </div>
                                    <div  v-if="selectedCompanyLogo === ''" class="add-logo" style="margin-top: -16%;">
                                        <figure><img class="img-fluid" src="assets/images/dummy-img.png" alt=""></figure>
                                        <div class="custom-file">
                                            <input type="file" class="custom-file-input" id="inputGroupFile01" v-on:change="onFileChangeLogo">
                                            <label class="custom-file-label" for="inputGroupFile01">Add Logo</label>
                                        </div>
                                    </div>
                                    <div v-else class="add-logo" style="margin-top: -16%;">
                                        <figure><img class="img-fluid" :src="selectedCompanyLogo" alt=""></figure>
                                        <div class="custom-file">
                                            <input type="file" class="custom-file-input" id="inputGroupFile01" v-on:change="onFileChangeLogo">
                                            <label class="custom-file-label" for="inputGroupFile01">Add Logo</label>
                                        </div>
                                    </div>
                                    <div class="add-cover">
                                        <div class="custom-file">
                                            <input type="file" class="custom-file-input" id="inputGroupFile0" v-on:change="onFileChangeCover">
                                            <label class="custom-file-label" for="inputGroupFile0">Add Cover</label>
                                        </div>
                                            <span class="error" v-if="selectedCompanyCoverError">Please select</span>
                                    </div>
                                </div>
                                <div class="add-company">
                                    <h5>Add Company Profile</h5>
                                    <form class="formBox">
                                        <div class="row">
                                            <div class="col-sm-6 col-md-4 col-lg-4">
                                                <div class="form-group">
                                                    <label>Company Name</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="companyName">
                                                    <span class="error" v-if="companyNameError">Please fill company name</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-4 col-lg-4">
                                                <div class="form-group">
                                                    <label>Category</label>
                                                    <input type="text" class="form-control" id="companyCategory" placeholder="" v-model="companyCategory">
                                                    <span class="error" v-if="companyCategoryError">Please fill company category</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-4 col-lg-4">
                                                <div class="form-group">
                                                    <label>Website</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="comapnyWebsite">
                                                    <span class="error" v-if="comapnyWebsiteError">Please fill company website</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-12 col-md-12 col-lg-12">
                                                <div class="form-group">
                                                    <label>Freight Management System</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="freightManagementSystem">
                                                    <span class="error" v-if="freightManagementSystemError">Please fill freight management system</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-12 col-md-12 col-lg-12">
                                                <div class="form-group">
                                                    <label>Company Description</label>
                                                    <textarea class="form-control" placeholder="" v-model="companyDescription"></textarea>
                                                    <span class="error" v-if="CompanyDescriptionError">Please fill company description</span>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div class="add-company">
                                    <h5>Headquarters Details</h5>
                                    <form class="formBox">
                                        <div class="row">
                                            <div class="col-sm-6 col-md-7 col-lg-8">
                                                <div class="form-group">
                                                    <label>Headquarters Address</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="headquartersAddress">
                                                    <span class="error" v-if="HeadquartersAddressError">Please fill company headquarters address</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-5 col-lg-4">
                                                <div class="form-group">
                                                    <label>Headquarters Phone</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="headquartersPhone">
                                                    <span class="error" v-if="HeadquartersPhoneError">Please fill company headquarters phone</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-7 col-lg-8">
                                                <div class="form-group">
                                                    <label>Regional Office Address</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="regionalOfficeAddress">
                                                    <span class="error" v-if="RegionalOfficeAddressError">Please fill company regional office address</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-5 col-lg-4">
                                                <div class="form-group">
                                                    <label>Regional Office Phone</label>
                                                    <input type="text" class="form-control" placeholder="" v-model="regionalOfficePhone">
                                                    <span class="error" v-if="RegionalOfficePhoneError">Please fill company regional office phone</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-7 col-lg-8">
                                                <div class="form-group">
                                                    <label>Email Address</label>
                                                    <input type="email" class="form-control" placeholder="" v-model="headquartersEmailAddress">
                                                    <span class="error" v-if="EmailAddressError">Please fill email address</span>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div class="add-company">
                                    <h5>Services</h5>
                                    <form class="formBox">
                                        <div class="row">
                          <div class="col-sm-6 col-md-6 col-lg-6">
                          <div class="form-group">
                            <label>Specializations</label>
                            <input type="text" class="form-control" placeholder="" v-model="specializationText" list="splist">

                            <datalist id="splist">
  <option value="Management"></option>
  <option value="Finance"></option>
  <option value="Human Resources"></option>
  <option value="Network Development"></option>
  <option value="Sales"></option>
  <option value="Marketing"></option>
  <option value="Procurement"></option>
  <option value="Tradelane Development"></option>
  <option value="Administrative"></option>
  <option value="Operations / Customer Service"></option>
</datalist>

                          </div>
                        </div>
                         
                   
                          <!-- <a class="col-sm-6 col-md-4 col-lg-3 delete" href="javascript:;" v-on:click="addSpecialization()">Add</a> -->
                        </div>
                                    </form>
                                </div>
                                <div class="add-company">
                                    <h5>Contact Details</h5>
                                    <form class="formBox">
                                        <div class="row">
                                            <div class="col-sm-6 col-md-6 col-lg-6">
                                                <div class="form-group">
                                                    <label>Whatsapp</label>
                                                    <input type="text" class="form-control whatsapp" placeholder="" v-model="whatsapp">
                                                    <span class="error" v-if="WhatsappNumberError">Please fill whatsapp number</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-6 col-lg-6">
                                                <div class="form-group">
                                                    <label>WeChat</label>
                                                    <input type="text" class="form-control wechat" placeholder="" v-model="wechat">
                                                    <span class="error" v-if="WechatNumberError">Please fill wechat number</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-6 col-lg-6">
                                                <div class="form-group">
                                                    <label>Microsoft Teams</label>
                                                    <input type="text" class="form-control micr-team" placeholder="" v-model="microsoftTeams">
                                                    <span class="error" v-if="MicrosoftTeamsError">Please fill Microsoft Teams details</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-6 col-lg-6">
                                                <div class="form-group">
                                                    <label>LinkedIn</label>
                                                    <input type="text" class="form-control linkedin" placeholder="" v-model="linkedIn">
                                                    <span class="error" v-if="LinkedInError">Please fill LinkedIn details</span>
                                                </div>
                                            </div>
                                            <div class="col-sm-6 col-md-6 col-lg-6">
                                                <div class="form-group">
                                                    <label>Facebook</label>
                                                    <input type="text" class="form-control facebook" placeholder="" v-model="facebook">
                                                    <span class="error" v-if="FacebookError">Please fill Facebook details</span>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div class="clearfix m-b-15">
                                    <button v-if="!isUpdate" class="btn btn-custom" @click="addCompany">Save</button>
                                    <button v-else class="btn btn-custom" @click="updateCompany">Update</button>
                                </div>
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
import Nav from '../components/Layouts/Nav'
import Sidebar from '../components/Layouts/Sidebar'
import axios from 'axios'

export default {
components: {Nav, Sidebar},
name: 'AddNewCompanyProfile',
data () {
return {
currentCompanies: '',
selectedCompanyLogo: '',
selectedCompanyCover: '',
selectedCompanyLogoSet: '',
selectedCompanyCoverSet: '',
categories: [],
services: [],
selectedServices: [],
companyName: '',
companyCategory: '',
comapnyWebsite: '',
specializationText:'',
freightManagementSystem: '',
networks: '',
credentials: '',
companyDescription: '',
headquartersAddress: '',
headquartersPhone: '',
headquartersEmailAddress: '',
regionalOfficeAddress: '',
regionalOfficePhone: '',
whatsapp: '',
wechat: '',
microsoftTeams: '',
linkedIn: '',
facebook: '',
companyNameError: false,
companyCategoryError: false,
comapnyWebsiteError: false,
freightManagementSystemError: false,
NetworksError: false,
CredentialsError: false,
CompanyDescriptionError: false,
HeadquartersAddressError: false,
HeadquartersPhoneError: false,
HeadquartersEmailAddressError: false,
RegionalOfficeAddressError: false,
RegionalOfficePhoneError: false,
WhatsappNumberError: false,
WechatNumberError: false,
MicrosoftTeamsError: false,
LinkedInError: false,
ServicesError: false,
isUpdate: false,
FacebookError: false,
EmailAddressError: false,
selectedCompanyCoverError: false,
selectedCompanyLogoError: false,
  isSubmit: false
}
},
methods: {
  onFileChangeLogo(e) {
  var files = e.target.files || e.dataTransfer.files
  if (!files.length) {
    return
  }
  this.createImage('logofile', files[0])
  this.selectedCompanyLogoSet = files[0]
},
onFileChangeCover(e) {
  var files = e.target.files || e.dataTransfer.files
  if (!files.length) {
    return
  }
  this.createImage('coverfile', files[0])
  this.selectedCompanyCoverSet = files[0]
},
createImage(item, file) {
    var app = this
  var reader = new FileReader()
  reader.onload = (e) => {
      if (item === 'coverfile') {
        app.selectedCompanyCover = e.target.result
      } else {
        app.selectedCompanyLogo = e.target.result
      }
  }
  reader.readAsDataURL(file)
},



addCompany() {
let app = this
this.isSubmit = true

 let config = { headers: { 'Content-Type': 'multipart/form-data' } }
  let formData = new FormData()
 formData.append('Category', app.companyCategory)
  formData.append('CompanyCover', app.selectedCompanyCoverSet)
  formData.append('Description', app.companyDescription)
  formData.append('documentId', app.documentId)
  formData.append('Email', app.headquartersEmailAddress)
  formData.append('Facebook', app.facebook)
  formData.append('Fax', app.fax)
  formData.append('FMS', app.freightManagementSystem)
  formData.append('HeadQuarterAddress', app.headquartersAddress)
  formData.append('HeadQuarterPhone', app.headquartersPhone)
  formData.append('HeadQuartersEmailAddress', app.headquartersEmailAddress)
  formData.append('isActive', app.isActive)
  formData.append('LinkedinLink', app.linkedIn)
  formData.append('CompanyLogo', app.selectedCompanyLogoSet)
  formData.append('MicrosoftTeams', app.microsoftTeams)
  formData.append('Name', app.companyName)
  formData.append('Network', app.networks)
  formData.append('Phone', app.HeadquartersPhone)
  formData.append('RegionalOfficeAddress', app.regionalOfficeAddress)
  formData.append('RegionalOfficePhone', app.regionalOfficePhone)
  formData.append('serviceId', app.serviceId)
  formData.append('FacebookLink', app.facebook)
  formData.append('UserId', parseInt(localStorage.getItem('UserId')))
  formData.append('users', app.users)
  formData.append('WeChat', app.wechat)
  formData.append('Website', app.comapnyWebsite)
  formData.append('Whatsapp', app.whatsapp)
  formData.append('specialization',app.specializationText)
  var a = 0
 
  var b = 0
  app.selectedServices.forEach(element => {
    formData.append('Servicies[' + b + ']', element)
    b++
  })
  axios.post('/attendee/add/company',
    formData, config
  ).then(response => {
    history.back()
    history.back()
    // this.$router.push({ path: '/profile-completion', name: 'profilecompletion' })
  })
    .catch(error => {
      app.$toast.show(error.response.data.error, 'Error', app.notificationSystem.options.failure)
    })
}
}
}
</script>
