<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="f2f-main">
      <Sidebar />
      <div class="f2f-content-wrapper">
        <div class="bookmark">
          <div class="bookmark-tabs">
            <ul class="nav nav-tabs bookmark-tabs-inner" id="myTab" role="tablist">
              <li>
                <a class="active" data-toggle="tab" href="#Profiles" role="tab">Profiles</a>
              </li>
              <li>
                <a class="" data-toggle="tab" href="#Company" role="tab">Company</a>
              </li>
            </ul>
            <div class="tab-content bookmark-tabs-inner" id="myTabContent">
              <div class="tab-pane fade active show" id="Profiles" role="tabpanel">
                <div v-for="user in BookMarkUser" :key="user.id" class="row bookmark-contnet">
                  <div class="col-lg-1 col-md-2 col-sm-4">
                    <img class="img-fluid" src="https://via.placeholder.com/350x350" alt="img">
                  </div>
                  <div class="col-lg-2 col-md-4 col-sm-8">
                    <h3><strong><a href="#" @click="viewProfile(user.id,user.firstName+user.middleName+user.lastName)">{{user.firstName}} {{user.middleName}} {{user.lastName}}</a></strong></h3>
                    <div>
                      <p><strong>Company</strong></p>
                      <p>{{user.comapnayName}}</p>
                    </div>
                  </div>
                  <div class="col-lg-3 col-md-6 col-sm-9">
                    <h3><strong></strong></h3>
                    <div>
                      <p><strong>Email</strong></p>
                      <p>{{user.email}}</p>
                    </div>
                  </div>
                  <div class="col-lg-4 col-md-6 col-sm-12">
                    <div class="bookmark-notes">
                      <p>Notes, about the attendee.</p>
                    </div>
                  </div>
                  <div class="col-lg-2 col-md-4 col-sm-8">
                    <div class="row bookmark-remove">
                      <a href="#" @click="removeBookMark(user.id)" class="btn btn-link">Remove Bookmark</a>
                      <a href="#" @click="viewProfile(user.id,user.firstName+user.middleName+user.lastName)" class="btn btn-outline-primary">View Profile</a>
                    </div>
                  </div>
                </div>
              </div>
              <div class="tab-pane fade" id="Company" role="tabpanel">
                <div v-for="com in BookMarkCompany" :key="com.companyId">
                  <div class="row bookmark-contnet">
                    <div class="col-lg-1 col-md-2 col-sm-4">
                      <img v-if="com.companyLogo != null" class="img-fluid" :src="baseURL+'/Images/Company/Logo/'+com.companyLogo" alt="img">
                      <img v-else class="img-fluid" src="https://via.placeholder.com/350x350" alt="img">
                    </div>
                    <div class="col-lg-2 col-md-4 col-sm-8">
                      <h3><strong>{{com.companyName}}</strong></h3>
                      <div>
                        <p><strong>Contact Number</strong></p>
                        <p>{{com.companyContact}}</p>
                      </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-9">
                      <h3><strong></strong></h3>
                      <div>
                        <p><strong>Email</strong></p>
                        <p>{{com.companyEmail}}</p>
                      </div>
                    </div>
                    <div class="col-lg-4 col-md-6 col-sm-12">
                      <div class="bookmark-notes">
                        <p>{{com.companyDescription}}</p>
                      </div>
                    </div>
                    <div class="col-lg-2 col-md-4 col-sm-8">
                      <div class="row bookmark-remove">
                        <a href="#" @click="removeBookMark(com.users.filter(x=>x.isBookMarked)[0].id)" class="btn btn-link">Remove Bookmark</a>
                        <a href="#" @click="viewProfile(com.users.filter(x=>x.isBookMarked)[0].id,com.users.filter(x=>x.isBookMarked)[0].name)" class="btn btn-outline-primary">View Profile</a>
                      </div>
                    </div>
                  </div>
                  <div class="bookmark-suggessions">
                    <div class="row sb-user-card">
                      <div v-for="comus in com.users" :key="comus.id" class="col-lg-2 col-md-4 col-sm-6">
                        <div class="user-card" :class="comus.isBookMarked? 'active':'' ">
                          <img src="https://via.placeholder.com/150" class="rounded-circle" alt="img">
                          <h2>{{comus.name}}</h2>
                          <a href="#" @click="viewProfile(comus.id,comus.name)" class="">View Profile</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="profile-sidebar" v-bind:class="activeTab?'show':'hide'">
        <div id="sidebar-close" @click="profileclose" class="overlay"></div>
        <div class="delegate-profile">
          <div class="user-box">
            <div class="row sb-user-head">
              <div class="col-lg-10 col-md-8 col-sm-8">
                <h2>{{currentUserName}}</h2>
              </div>
            </div>
            <div class="row sb-user-card">
              <div class="col-lg-4 col-md-6 col-sm-12" v-for="prof in Profiles" :key="prof.id" @click="changeProfile(prof.id)">
                <div class="user-card" v-bind:class="ActiveProfile == prof.id ?'active':''">
                  <img v-if="prof.profileImage === null" src="https://via.placeholder.com/150" class="rounded-circle" alt="img">
                  <img v-else :src="baseURL +'/Images/AttendeeProfile/'+ prof.profileImage" class="rounded-circle" alt="img">
                  <h2>{{prof.jobTitle}}</h2>
                </div>
              </div>
            </div>
          </div>
          <div class="profile-tabs">
            <ul class="nav nav-tabs" id="myTab" role="tablist">
              <li>
                <a class="active" data-toggle="tab" href="#userProfiles" role="tab">Profiles</a>
              </li>
              <li>
                <a class="" data-toggle="tab" href="#userCompany-Profile" role="tab">Company Profile</a>
              </li>
            </ul>
            <div class="tab-content" id="myTabContent">
              <div class="tab-pane fade active show" id="userProfiles" role="tabpanel">
                <div class="table-responsive">
                  <table class="table" aria-describedby="mydesc">
                    <th scope="col"></th>
                    <tbody>
                      <tr>
                        <td><em class="fas fa-phone-alt"></em></td>
                        <td>Work Phone</td>
                        <td>{{currentprofile.workPhone}}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-envelope"></em></td>
                        <td>Email</td>
                        <td>{{currentprofile.email}}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-id-card"></em></td>
                        <td>Company Name</td>
                        <td>{{currentprofile.companyName}}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-briefcase"></em></td>
                        <td>Job Role</td>
                        <td>{{currentprofile.jobRole}}</td>
                      </tr>
                      <tr>
                        <td><em class="fab fa-black-tie"></em></td>
                        <td>Department</td>
                        <td>{{currentprofile.department}}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-map-marker-alt"></em></td>
                        <td>Country</td>
                        <td>{{currentprofile.Country}}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-file-alt"></em></td>
                        <td>Documents</td>
                        <td>
                          <div class="table-resume">
                            <div v-for="doc in currentprofile.documents" :key="doc.id">
                              <a :href="baseURL + doc.documentPath">
                                <em class="fas fa-file-pdf"></em>
                                {{doc.name}}
                              </a>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tab-pane fade" id="userCompany-Profile" role="tabpanel">
                <div class="row sb-company-profile-tab-sect1">
                  <div class="col-lg-3 col-md-4 col-sm-4">
                    <img v-if="currentprofile.companyLogo === null" src="https://via.placeholder.com/150" class="img-fluid" alt="img">
                    <img v-else :src="baseURL +'/Images/Company/Logo/'+ currentprofile.companyLogo" class="img-fluid" alt="img">
                    <a href="#" class="btn-primary">Learn More</a>
                  </div>
                  <div class="col-lg-9 col-md-8 col-sm-8">
                    <h1>{{currentprofile.companyName}}</h1>
                    <p>{{currentprofile.companyDescription}}</p>
                  </div>
                </div>
                <div class="sb-company-profile-tab-sect2">
                  <div class="table-responsive">
                    <table class="table" aria-describedby="mydesc">
                      <th scope="col"></th>
                      <tbody>
                        <tr>
                          <td><em class="fas fa-map-marker-alt"></em></td>
                          <td>Address</td>
                          <td>{{currentprofile.companyAddress}}</td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-phone-alt"></em></td>
                          <td>Work Phone</td>
                          <td>
                            <div class="table-work">
                              <div v-for="(phone,index) in currentprofile.companyPhone" :key="phone+index">
                                <a href="#">
                                  {{phone}}
                                </a>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-envelope"></em></td>
                          <td>Email</td>
                          <td>{{currentprofile.companyEmail}}</td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-globe"></em></td>
                          <td>Website</td>
                          <td>{{currentprofile.companyWebsite}}</td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-hashtag"></em></td>
                          <td>Social Media</td>
                          <td>
                            <div class="table-social-media">
                              <a v-if="currentprofile.companyFacebookLink != null" :href="currentprofile.companyFacebookLink"><em class="fab fa-facebook"></em></a>
                              <a v-if="currentprofile.companyMicrosoftTeams  != null" :href="currentprofile.companyMicrosoftTeams"><em class="fab fa-teams"></em></a>
                              <a v-if="currentprofile.companyTwitterLink != null" :href="currentprofile.companyTwitterLink"><em class="fab fa-twitter"></em></a>
                              <a v-if="currentprofile.companyWhatsapp  != null" :href="currentprofile.companyWhatsapp"><em class="fab fa-whatsapp"></em></a>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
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
</template>
<script>
  import axios from 'axios'
  import Nav from '../components/Layouts/Nav'
  import VueSlickCarousel from 'vue-slick-carousel'
  import Sidebar from '../components/Layouts/Sidebar'
  import 'vue-slick-carousel/dist/vue-slick-carousel.css'
  import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
  import VCalendar from 'v-calendar/lib/components/calendar.umd'
  export default {
    components: { Nav, VueSlickCarousel, VCalendar, Sidebar },
    data: function () {
      return {
        EnquryOptionOpen: false,
        Options: [{ id: 1, value: 'Payment Issue' }, { id: 2, value: 'Registration Issue' }, { id: 3, value: 'Having issue in booking meeting slot' }, { id: 4, value: 'Getting print for meeting' }, { id: 5, value: 'others' }],
        BookMarkUser: [],
        BookMarkCompany: [],
        currentUserName: '',
        currentUserIdView: 0,
        ActiveProfile: 0,
        currentprofile: {},
        Profiles: [],
        activeTab: false,
        baseURL: axios.defaults.baseURL
      }
    },
    created() {
      let app = this
      axios.get('attendee/get/bookmark')
        .then(function (response) {
          app.BookMarkUser = response.data.data
        })
        .catch()
      this.GetAllComapny()
    },
    methods: {
      GetAllComapny() {
        let app = this
        axios.get('attendee/get/bookmarkCompany')
          .then(function (response) {
            app.BookMarkCompany = response.data.data
          })
          .catch()
      },
      viewProfile(Id, Name) {
        let app = this
        if (Id !== 0) {
          axios.get(axios.defaults.baseURL + '/attendee/get/geteventmultipleprofile/' + Id)
            .then(response => {
              app.currentUserName = Name
              app.currentUserIdView = Id
              app.Profiles = response.data.data
              app.currentprofile = response.data.data[0]
              app.ActiveProfile = response.data.data[0].id
              app.activeTab = true
              app.Profiles.forEach(element => {
                element.companyPhone = element.companyPhone.split(',')
              })
            })
            .catch(error => {
              console.log(error)
            })
        }
      },
      removeBookMark(UserId) {
        var app = this
        axios.get(axios.defaults.baseURL + '/attendee/remove/bookmark/' + UserId)
          .then(response => {
            app.$swal.fire({
              position: 'center',
              icon: response.data.success ? 'success' : 'error',
              title: response.data.message,
              showConfirmButton: false,
              timer: 1500
            })
            axios.get('attendee/get/bookmark')
              .then(function (response2) {
                app.BookMarkUser = response2.data.data
              })
              .catch()
            this.GetAllComapny()
          })
          .catch(error => {
            console.log(error)
          })
      },
      changeProfile(Id) {
        var app = this
        app.currentprofile = app.Profiles.filter(x => x.id === Id)[0]
        app.ActiveProfile = Id
      },
      profileclose() {
        let app = this
        app.activeTab = false
      }
    }
  }
</script>
