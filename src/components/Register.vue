<style>
  body {
    background-image: url('/static/images/login-bg-img.jpg'); /* Replace 'your-image-url.jpg' with the actual path or URL of your image */

    background-size: cover;
  }
</style>
<style>
  .account .account-box .formBox .form-group label {
    color: #1f82d3;
    font-weight: 600;
    margin: 0 0 12px;
    display: block;
    text-align: left;
  }

  .account .account-box .formBox .form-group .form-control, .account.account-verification .account-box.register-box .formBox .form-group select.select-search {
    border: 1px solid #d4dee6;
    border-radius: 4px;
    outline: none;
    padding: 18px 20px 18px 48px;
    height: auto;
    width: 100%;
    color: #0000008f;
    font-weight: 800;
    outline: none;
    box-shadow: none;
    letter-spacing: 1px;
  }
</style>
<template>
  <div class="account account-verification">
    <img class="img-fluid" style="visibility:hidden" src="static/images/login-bg-img.jpg" alt="">
    <div class="vertical-alignment-helper">
      <div class="vertical-align-center">
        <div class="container">
          <div class="account-box register-box">
            <figure><img class="img-fluid" src="static/images/login-logo.png" alt="" style="width: 100px;"></figure>
            <h4>User Registration</h4>
            <p>Already have an acount? <a href="/login">Sign In Now</a></p>
            <form class="formBox" :id="formId">
              <div class="row">
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Event*</label>
                    <select class="select-search" v-model="eventId" id="eventId" data-name="Event" name="eventId" @change="getEventPackages" data-is-required="true">
                      <option disabled value="0">Event</option>
                      <option v-for="event in events"
                              :key="event.id"
                              v-bind:value="event.id">
                        {{ event.name }}
                      </option>
                    </select>
                  </div>
                </div>

                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Event Packages*</label>
                    <select class="select-search validate" v-model="eventPackageId" data-name="Packages" id="eventPackageId" name="eventPackageId" data-is-required="true">
                      <option value="" selected>Select Event Package</option>
                      <option v-if="eventPackages != null && eventPackages.length >0 " v-for="eventpackage in eventPackages"
                              :key="eventpackage.id"
                              v-bind:value="eventpackage.id">
                        {{ eventpackage.name }}
                      </option>
                    </select>
                  </div>
                </div>

                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>First Name*</label>
                    <input type="text" class="form-control validate user-lnk" data-is-required="true" data-name="First name" placeholder="First Name" v-model="firstName" id="firstName" name="firstName">
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Middle Name*</label>
                    <input type="text" class="form-control validate user-lnk" data-is-required="true" v-model="middleName" data-name="Middle name" id="middleName" name="middleName" placeholder="Middle Name">
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Last Name*</label>
                    <input type="text" id="lastName" name="lastName" class="form-control validate user-lnk" data-is-required="true" data-name="Last name" v-model="lastName" placeholder="Last Name">
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Email Address*</label>
                    <input type="text" class="form-control validate eamil-lnk" data-is-required="true" v-model="email" id="email" name="email" data-name="Email" placeholder="Email Address" required>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="">
                    <label style="color: #1f82d3">Mobile Number*</label>
                    <input type="tel" style=" border: 1px solid #d4dee6; border-radius: 4px; outline: none; padding: 18px 20px 18px 48px; height: auto; width: 100%; color: #0000008f; font-weight: 800; outline: none; -webkit-box-shadow: none; box-shadow: none; letter-spacing: 1px;" class="form-control validate user-lnk" data-is-required="true" v-model="mobileNumber" id="mobileNumber" data-name="Mobile" name="mobileNumber" required>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Country*</label>
                    <select class="select-search validate user-lnk" v-model="countryId" id="countryId" name="countryId" data-name="Country" data-is-required="true">
                      <option disabled value="0">Country</option>
                      <option v-for="country in countries"
                              :key="country.id"
                              v-bind:value="country.id">
                        {{ country.countryName }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>City*</label>
                    <input type="text" class="form-control validate user-lnk" data-is-required="true" v-model="city" data-name="City" id="city" name="city" placeholder="City">
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Address</label>
                    <input type="text" class="form-control user-lnk" v-model="address" id="address" name="address" data-name="Address" placeholder="Address">
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Postal Code</label>
                    <input type="text" class="form-control user-lnk" v-model="postalCode" id="postalCode" name="postalCode" data-name="Postal code" placeholder="Postal Code" required>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Company*</label>
                    <select class="form-control select-search validate user-lnk" data-is-required="true" v-model="companyId" data-name="Company" id="companyId" name="companyId">
                      <option selected>Select Company</option>
                      <option v-for="companyName in CompanyList"
                              :key="companyName.id"
                              v-bind:value="companyName.id">
                        {{ companyName.name }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Department*</label>
                    <input type="text" class="form-control validate user-lnk" data-is-required="true" v-model="department" data-name="Department" id="department" name="department" placeholder="Department" required>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Job Title*</label>
                    <input type="text" class="form-control validate user-lnk" data-is-required="true" v-model="jobTitle" data-name="Job title" placeholder="JobTitle" id="jobTitle" name="jobTitle" required>
                  </div>
                </div>

                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Password*</label>
                    <input type="password" class="form-control validate pass-lnk pass-lnk" data-min-length="6" data-is-required="true" data-name="Password" data-confirm-password="#confirmPassword" id="password" v-model="password" placeholder="Password" required>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-4">
                  <div class="form-group">
                    <label>Confirm Password*</label>
                    <input type="password" class="form-control validate pass-lnk" data-min-length="6" id="confirmPassword" data-name="Confirm Password" data-is-required="true" name="confirmPassword" v-model="confirmPassword" placeholder="Confirm Password" required>
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button @click="Register" :disabled="IsDisabledButton" class="btn btn-custom width-auto">Signup</button>
                    <button @click="FillForm" v-if="IsFakeDataAllow" type="button" class="btn btn-custom width-auto">GenerateForm</button>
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
    name: 'Register',
    data() {
      return {
        companyId: 0,
        Common: Common,
        IsFakeDataAllow: SiteConstant.IsFakeDataAllow,
        department: '',
        IsDisabledButton: false,
        jobTitle: '',
        postalCode: "",
        address: '',
        city: '',
        companies: {},
        company_id: 0,
        confirmPassword: '',
        countries: {},
        countryId: '0',
        email: '',
        eventId: 0,
        eventPackageId: 0,
        eventPackages: null,
        events: {},
        firstName: '',
        formId: Common.GetRandomNumber(),
        lastName: '',
        middleName: '',
        mobileNumber: '',
        password: '',
        CompanyList: [],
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
      const app = this;

      $(document).ready(function () {
        setTimeout(function () {
          const input = document.querySelector("#mobileNumber");
          app.itl = window.intlTelInput(input, {
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js",
          });
        }, 200)
      })

      app.getEvents();
      app.getCountries();
      app.getCompanies();

      var firstname = app.$route.query.firstname
      var lastname = app.$route.query.lastname
      var email = app.$route.query.email
      var phoneno = app.$route.query.phoneno

      app.firstName = firstname
      app.lastName = lastname
      app.email = email
      app.phoneno = phoneno


    },
    methods: {
      FillForm(e) {
        const app = this;
        app.city = Common.GetRandomTitle().replace(/ /g, "");

        app.companyId = 5;
        app.firstName = Common.GetRandomTitle().replace(/ /g, "");
        app.lastName = Common.GetRandomTitle().replace(/ /g, "");
        app.middleName = Common.GetRandomTitle().replace(/ /g, "");
        app.countryId = 5;
        app.email = Common.GetRandomTitle().replace(/ /g, "") + '@yopmail.com';
        app.password = "123456"
        app.jobTitle = Common.GetRandomTitle().replace(/ /g, "");
        app.department = Common.GetRandomTitle().replace(/ /g, "");
        app.mobileNumber = "225698745";
        app.address = Common.GetRandomTitle().replace(/ /g, "");
        app.postalCode = Common.GetRandomTitle().replace(/ /g, "");
      },
      Register(e) {
        const app = this
        e.preventDefault()
        let formId = $(`#${app.formId}`);
        if (!Common.IsValid(formId).status) {
          app.$toast.show('Before submit form, Please resolve all errors. ', 'Error', app.notificationSystem.options.failure)
          return false;
        }
        let config = { headers: { 'Content-Type': 'application/json; charset=utf-8' } }

        const input = document.querySelector('#mobileNumber');
        const iti = window.intlTelInputGlobals.getInstance(input);

        let number = iti.getNumber().replace("+" + iti.getSelectedCountryData().dialCode, "");
        number = "+" + iti.getSelectedCountryData().dialCode + "" + number;


        var jsondata = {
          EventId: app.eventId,
          city: app.city,
          PackageId: app.eventPackageId,
          CompanyId: app.companyId,
          FirstName: app.firstName,
          LastName: app.lastName,
          MiddleName: app.middleName,
          CountryId: app.countryId,
          Email: app.email,
          Password: app.password,
          JobTitle: app.jobTitle,
          Department: app.department,
          MobileNumber: number,
          Address: app.address,
          PostalCode: app.postalCode,
        }
        app.IsDisabledButton = true;
        axios.post(axios.defaults.baseURL + '/attendee/post/AddUser', JSON.stringify(jsondata), config)
          .then(function (response) {
            console.log(response)
            app.$router.push({ name: 'AccountVerification' })
            app.$toast.show(response.data.message, 'Success', app.notificationSystem.options.success)
            localStorage.setItem('UserId', response.data.data)
          })
          .catch(error => {
            app.IsDisabledButton = false;
            app.$toast.show(error.response.data.message, 'Error', app.notificationSystem.options.failure)
            return false;
          })
      }
      ,
      getCountries() {
        const app = this;
        axios
          .get(axios.defaults.baseURL + '/attendee/get/countries')
          .then(
            function (response) {
              app.countries = response.data.data
            }
          )
          .catch(function (e) {
            console.log(e)
            return false
          })
      },

      getEvents() {
        const app = this;
        axios
          .get('/attendee/get/currenteventsname')
          .then(
            function (response) {
              app.events = response.data.events
            }
          )
          .catch(function (e) {
            return false
          })
      },

      getEventPackages() {
        const app = this;
        axios
          .get(axios.defaults.baseURL + '/attendee/get/eventpackages/' + app.eventId)
          .then(
            function (response) {
              app.eventPackages = response.data.packages
            }
          )
          .catch(function (e) {
            return false
          })
      },

      getCompanies() {
        const app = this;
        axios
          .get(axios.defaults.baseURL + '/attendee/get/companies')
          .then(
            function (response) {
              app.CompanyList = response.data.data
            }
          )
          .catch(function (e) {
            console.log(e)
          })
      },

    }
  }
</script>
