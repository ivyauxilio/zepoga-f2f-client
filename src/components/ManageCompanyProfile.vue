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
              <li class="breadcrumb-item">Manage Company Profile(s)</li>
            </ul>
          </div>
          <div class="f2f-content-main">
            <div class="companies-profile ">
              <div class="row">
                <div class="col-sm-12 col-md-9">
                  <div class="add-profile">
                  </div>
                  <div class="coverBox" style="display:none">
                    <div class="banner-img">
                      <img v-if="selectedCompanyCover == '' || selectedCompanyCover == null" class="img-fluid" src="static/images/banner-image-3.jpg" alt="">
                      <img v-else class="img-fluid" :src="selectedCompanyCover" style="width: 100%" alt="">
                    </div>
                    <div v-if="selectedCompanyLogo === ''|| selectedCompanyLogo == null" class="add-logo">
                      <figure><img class="img-fluid" src="assets/images/dummy-img.png" alt=""></figure>
                      <div class="custom-file">
                        <input type="file" class="custom-file-input" id="inputGroupFile01" v-on:change="onFileChangeLogo">
                        <label class="custom-file-label" for="inputGroupFile01">Add Logo</label>
                      </div>
                    </div>
                    <div v-else class="add-logo">
                      <figure><img class="img-fluid" :src="selectedCompanyLogo" alt=""></figure>
                      <div class="custom-file">
                        <input type="file" class="custom-file-input" id="inputGroupFile01" v-on:change="onFileChangeLogo">
                        <label class="custom-file-label" for="inputGroupFile01">Add Logo</label>
                      </div>
                    </div>
                    <div class="add-cover" style="display:none">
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
                        <div class="col-sm-6 col-md-6 col-lg-6">
                          <div class="form-group">
                            <label>Company Name</label>
                            <input type="text" class="form-control" placeholder="" v-model="companyName">
                            <span class="error" v-if="companyNameError">Please fill company name</span>
                          </div>
                        </div>
                        <!--<div class="col-sm-6 col-md-4 col-lg-4">
                            <div class="form-group">
                                <label>Category</label>
                                <input type="text" class="form-control" placeholder="" v-model="companyCategory">
                                <span class="error" v-if="companyCategoryError">Please fill company category</span>
                            </div>
                        </div>-->
                        <div class="col-sm-6 col-md-6 col-lg-6">
                          <div class="form-group">
                            <label>Website</label>
                            <input type="text" class="form-control" placeholder="" v-model="website">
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
                        <!-- <div class="col-sm-6 col-md-4 col-lg-3" v-for="service in services" :key="service.id">
                          <div class="form-group custom-control custom-checkbox">
                            <input type="checkbox" class="custom-control-input" v-model="selectedServices" v-bind:id="service.name + service.id" name="" v-bind:value="service.id">
                            <label class="custom-control-label" v-bind:for="service.name + service.id">{{service.name}}</label>
                          </div>
                        </div> -->
                        <span class="error" v-if="ServicesError">Please select services</span>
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

                       
                        <!-- <div v-bind:key="'specializations' + specializations" v-for="(specializations, index) in specializationCount">
                          <add-specializations :dataspe="listSpecializations[index]" ref="specializations" :method="deleteSpecialization" @changespecializations="OnChangeSpecializations" />
                        </div> -->
                      </div>
                    </form>
                  </div>
                  <div class="add-company">
                    <h5>Contact Details</h5>
                    <form class="formBox">
                      <div class="row">
                   
                        <div class="col-sm-6 col-md-6 col-lg-6">
                          <div class="form-group">
                            <label>LinkedIn</label>
                            <input type="text" class="form-control " placeholder="" v-model="linkedIn">
                            <span class="error" v-if="LinkedInError">Please fill LinkedIn details</span>
                          </div>
                        </div>
                        <div class="col-sm-6 col-md-6 col-lg-6">
                          <div class="form-group">
                            <label>Website</label>
                            <input type="text" class="form-control website" placeholder="" v-model="facebook">
                            <span class="error" v-if="FacebookError">Please fill Website details</span>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <!--<div class="clearfix m-b-15">
                    <button v-if="!isUpdate" class="btn btn-custom" @click="addCompany">Save</button>
                    <button v-else class="btn btn-custom" @click="updateCompany">Update</button>
                  </div>-->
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

  export default {
    components: { Nav, Sidebar},
    name: 'ManageCompanyProfile',
    data() {
      return {
        companyWebsite: '',
        currentCompanies: '',
        selectedCompanyLogo: '',
        selectedCompanyCover: '',
        selectedCompanyLogoSet: '',
        selectedCompanyCoverSet: '',
        categories: [],
        services: [],
        selectedServices: [],
        splist:[
        "Management",
        "Finance",
        "Human Resources",
        "Network Development",
        "Sales",
        "Marketing",
        "Procurement",
        "Tradelane Development",
        "Administrative",
        "Operations / Customer Service"
	    ],
        specializationText:'',
        companyName: '',
        companyCategory: '',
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
        website: '',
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
        specializationCount: 0,
        isSubmit: false,
        baseURL: axios.defaults.baseURL,
        selectedCompanyCoverSetUpdate: '',
        selectedCompanyLogoSetUpdate: ''
      }
    },
    beforeCreate() {
      let app = this
      var user = JSON.parse(localStorage.getItem('user'))
      axios.get(axios.defaults.baseURL + '/attendee/get/companydetail/' + user.companyId)
        .then(function (response) {
          console.log(response)
          var data = response.data.data
          app.website = data.website
          app.companyCategory = data.categoryId
          if (data.cover !== '') {
            app.selectedCompanyCover = app.baseURL + '/Images/Company/Cover/' + data.cover
            app.selectedCompanyCoverSet = app.baseURL + '/Images/Company/Cover/' + data.cover
            app.selectedCompanyCoverSetUpdate = app.baseURL + '/Images/Company/Cover/' + data.cover
          }
          app.companyDescription = data.description
          app.documentId = data.documentId
          app.headquartersEmailAddress = data.email
          app.facebook = data.facebook
          app.fax = data.fax
          app.freightManagementSystem = data.fms
          app.headquartersAddress = data.headQuarterAddress
          app.headquartersPhone = data.headQuarterPhone
          app.headquartersEmailAddress = data.headQuartersEmailAddress
          app.isActive = data.isActive
          app.linkedIn = data.linkedIn
          if (data.logo !== '') {
            app.selectedCompanyLogo = app.baseURL + '/Images/Company/Logo/' + data.logo
            app.selectedCompanyLogoSet = app.baseURL + '/Images/Company/Logo/' + data.logo
            app.selectedCompanyLogoSetUpdate = app.baseURL + '/Images/Company/Logo/' + data.logo
          }
          app.specializationText=data.specialization
          app.microsoftTeams = data.microsoftTeams
          app.companyName = data.name
          app.network = data.network
          app.HeadquartersPhone = data.phone
          app.regionalOfficeAddress = data.regionalOfficeAddress
          app.regionalOfficePhone = data.regionalOfficePhone
          app.serviceId = data.serviceId
          app.twitterLink = data.twitterLink
          app.users = data.users
          app.wechat = data.weChat
          app.website = data.website
          app.whatsapp = data.whatsapp
          app.selectedServices = data.services
      
          app.isUpdate = true
          // app.baseURL = axios.defaults.baseURL + '/'
        })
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


      selectedEvent (e) {


this.SelectedEvent = e

},
      getDetailForCompany(id) {
        let app = this
        axios.get(axios.defaults.baseURL + '/attendee/get/companydetail/' + id)
          .then(function (response) {
            console.log(response)
            var data = response.data.data
            app.companyCategory = data.categoryId
            if (data.cover != null) {
              app.selectedCompanyCover = app.baseURL + '/Images/Company/Cover/' + data.cover
            }
            
            app.companyDescription = data.description
            app.documentId = data.documentId
            app.headquartersEmailAddress = data.email
            app.facebook = data.facebook
            app.fax = data.fax
            app.freightManagementSystem = data.fms
            app.headquartersAddress = data.headQuarterAddress
            app.headQuarterPhone = data.headQuarterPhone
            app.headQuartersEmailAddress = data.headQuartersEmailAddress
            app.email = data.headQuartersEmailAddress
            app.isActive = data.isActive
            app.linkedIn = data.linkedIn
            app.selectedCompanyLogo = app.baseURL + '/Images/Company/Logo/' + data.logo
            app.microsoftTeams = data.microsoftTeams
            app.companyName = data.name
            app.network = data.network
            app.HeadquartersPhone = data.phone
            app.regionalOfficeAddress = data.regionalOfficeAddress
            app.regionalOfficePhone = data.regionalOfficePhone
            app.serviceId = data.serviceId
            app.twitterLink = data.twitterLink
            app.users = data.users
            app.wechat = data.weChat
            app.website = data.website
            app.whatsapp = data.whatsapp
            app.specializationText=data.specialization
            app.selectedServices = data.services
 
            app.isUpdate = true
          })
      },
      getCategories() {
        axios
          .get(axios.defaults.baseURL + '/attendee/get/category')
          .then(
            function (response) {
              this.categories = response.data.data
              return true
            }.bind(this)
          )
          .catch(function (e) {
            console.log(e)
            return false
          })
      },
      getServices() {
        axios
          .get(axios.defaults.baseURL + '/attendee/get/services')
          .then(
            function (response) {
              this.services = response.data.data
              return true
            }.bind(this)
          )
          .catch(function (e) {
            console.log(e)
            return false
          })
      },
     
    
   
      updateCompany() {
        var user = JSON.parse(localStorage.getItem('user'))
        let app = this
       
        let config = { headers: { 'Content-Type': 'multipart/form-data' } }
        let formData = new FormData()
        formData.append('Id', user.companyId)
        formData.append('Category', app.companyCategory)
        formData.append('CompanyCoverPrevious', app.selectedCompanyCoverSetUpdate)
        formData.append('CompanyCover', app.selectedCompanyCoverSet)
        formData.append('Description', app.companyDescription)
        formData.append('Description', app.companyDescription)
        formData.append('documentId', app.documentId)
        formData.append('Email', app.headquartersEmailAddress)
        formData.append('FacebookLink', app.Facebooklink)
        formData.append('Fax', app.fax)
        formData.append('FMS', app.freightManagementSystem)
        formData.append('HeadQuarterAddress', app.headquartersAddress)
        formData.append('HeadQuarterPhone', app.headquartersPhone)
        formData.append('HeadQuartersEmailAddress', app.headquartersEmailAddress)
        formData.append('isActive', app.isActive)
        formData.append('LinkedIn', app.linkedIn)
        formData.append('Facebook', app.facebook)
        formData.append('CompanyLogoPrevious', app.selectedCompanyLogoSetUpdate)
        formData.append('CompanyLogo', app.selectedCompanyLogoSet)
        formData.append('MicrosoftTeams', app.microsoftTeams)
        formData.append('Name', app.companyName)
        formData.append('Network', app.networks)
        formData.append('Phone', app.HeadquartersPhone)
        formData.append('RegionalOfficeAddress', app.regionalOfficeAddress)
        formData.append('RegionalOfficePhone', app.regionalOfficePhone)
        formData.append('serviceId', app.serviceId)
        formData.append('TwitterLink', app.twitterLink)
        formData.append('users', app.users)
        formData.append('WeChat', app.wechat)
        formData.append('Website', app.website)
        formData.append('Whatsapp', app.whatsapp)
        formData.append('specialization',app.specializationText)
        var a = 0
      

        var b = 0
        app.selectedServices.forEach(element3 => {
          formData.append('Servicies[' + b + ']', element3)
          b++
        })
        axios.post('/attendee/update/usercompany',
          formData, config
        ).then(response => {
          app.$router.push({ path: 'company-profile' })
        })
          .catch(error => {
            app.$toast.show(error.response.data.error, 'Error', app.notificationSystem.options.failure)
          })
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
        formData.append('TwitterLink', app.twitterLink)
        formData.append('users', app.users)
        formData.append('WeChat', app.wechat)
        formData.append('Website', app.website)
        formData.append('Whatsapp', app.whatsapp)
        var a = 0
        
        var b = 0
        app.selectedServices.forEach(element3 => {
          formData.append('Servicies[' + b + ']', element3)
          b++
        })
        axios.post('/attendee/add/company',
          formData, config
        ).then(response => {
          app.getDetailForCompany(response.data.data)
        })
          .catch(error => {
            app.$toast.show(error.response.data.error, 'Error', app.notificationSystem.options.failure)
          })
      }
    }
  }
</script>
