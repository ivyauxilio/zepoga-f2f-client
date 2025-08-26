<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="f2f-main">
      <Sidebar />
      <div class="f2f-content-wrapper">
        <div class="col">
          <div class="meeting-notepad-top meeting-notepad">
            <div class="searchBox sticky-top">
              <form class="formBox">
                <div class="row">
                  <div class="col-sm-6 col-md-4 col-lg-3">
                    <h4>Search By Event</h4>
                  </div>
                  <div class="col-sm-6 col-md-4 col-lg-3">
                    <div class="form-group">
                      <select class="select-search" v-model="SelectedEvent" @change="OnChangeEvent()">
                        <option value="0">Select Event</option>
                        <option v-for="eve in Events" :key="eve.id" :value="eve.id">{{ eve.name }}</option>
                      </select>
                    </div>
                  </div>
                  <div class="col-sm-12 col-md-12 col-lg-3">
                    <div class="form-group" style="float: right;">
                      <input type="button" class="btn btn-primary pull-right" name="" value="Search"
                        @click="SearchMeeting()" placeholder="Search">
                    </div>
                  </div>
                  <div class="col-sm-12 col-md-12 col-lg-3">
                    <div class="form-group" style="float: right;">
                      <input type="button" class="btn btn-primary pull-right" name="" value="Download"
                        @click="Download()" placeholder="Download">
                    </div>
                  </div>
                </div>
              </form>
              <div class="table-responsive">
                <!-- <vue-cal  :time-step="meetinginterval"  :time-from="start * 60" :time-to="end * 60" active-view="month" :disable-views="['years', 'year', 'month']" :selected-date="minDate" :min-date="minDate" :max-date="maxDate" :events="Events" :time-cell-height="100" :on-event-click="viewProfile" /> -->
                <vue-cal :on-event-click="viewProfile" active-view="week" :events="EventMeetings"
                  :disable-views="['year', 'years', 'month']" :time-cell-height="250" :min-date="minDate"
                  :max-date="maxDate" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="profile-sidebar" v-bind:class="activeTab ? 'show' : 'hide'">
        <div id="sidebar-close" @click="profileclose" class="overlay"></div>
        <div class="delegate-profile">
          <div class="user-box">
            <div class="row sb-user-head">
              <div class="col-lg-10 col-md-8 col-sm-8">
                <h2>{{ currentUserName }}</h2>
              </div>
              <div class="col-lg-2 col-md-4 col-sm-4">
                <a href="" @click="GoToMessage(currentUserIdView)"><em class="fas fa-envelope"></em></a>
                <a v-if="currentprofile.userIsBookMark" href="#" class="disabledbookmark"><em
                    class="fas fa-bookmark"></em></a>
                <a v-else href="#" @click="AddBookMark(currentUserIdView)"><em class="fas fa-bookmark"></em></a>
              </div>
            </div>
            <div class="row sb-user-card">
              <div class="col-lg-4 col-md-6 col-sm-12" v-for="prof in Profiles" :key="prof.id"
                @click="changeProfile(prof.id)">
                <div class="user-card" v-bind:class="ActiveProfile == prof.id ? 'active' : ''">
                  <img v-if="prof.profileImage === null" src="https://via.placeholder.com/150" class="rounded-circle"
                    alt="">
                  <img v-else :src="baseURL + '/Images/AttendeeProfile/' + prof.profileImage" class="rounded-circle"
                    alt="">
                  <h2>{{ prof.jobTitle }}</h2>
                </div>
              </div>
            </div>
          </div>
          <div class="profile-tabs">
            <ul class="nav nav-tabs" id="myTab" role="tablist">
              <li>
                <a class="active" data-toggle="tab" href="#Profiles" role="tab">Profiles</a>
              </li>
              <li>
                <a class="" data-toggle="tab" href="#Company-Profile" role="tab">Company Profile</a>
              </li>
            </ul>
            <div class="tab-content" id="myTabContent">
              <div class="tab-pane fade active show" id="Profiles" role="tabpanel">
                <div class="table-responsive">
                  <table class="table" aria-describedby="mydesc">
                    <th scope="col"></th>
                    <tbody>
                      <tr>
                        <td><em class="fas fa-phone-alt"></em></td>
                        <td>Work Phone</td>
                        <td>{{ currentprofile.workPhone }}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-envelope"></em></td>
                        <td>Email</td>
                        <td>{{ currentprofile.email }}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-id-card"></em></td>
                        <td>Company Name</td>
                        <td>{{ currentprofile.companyName }}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-briefcase"></em></td>
                        <td>Job Role</td>
                        <td>{{ currentprofile.jobRole }}</td>
                      </tr>
                      <tr>
                        <td><em class="fab fa-black-tie"></em></td>
                        <td>Department</td>
                        <td>{{ currentprofile.department }}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-map-marker-alt"></em></td>
                        <td>Country</td>
                        <td>{{ currentprofile.country }}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-file-alt"></em></td>
                        <td>Documents</td>
                        <td>
                          <div class="table-resume">
                            <div v-for="doc in currentprofile.documents" :key="doc.id">
                              <a :href="baseURL + doc.documentPath">
                                <em class="fas fa-file-pdf"></em>
                                {{ doc.name }}
                              </a>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tab-pane fade" id="Company-Profile" role="tabpanel">
                <div class="row sb-company-profile-tab-sect1">
                  <div class="col-lg-3 col-md-4 col-sm-4">
                    <img v-if="currentprofile.companyLogo === null" src="https://via.placeholder.com/150"
                      class="img-fluid" alt="">
                    <img v-else :src="baseURL + '/Images/Company/Logo/' + currentprofile.companyLogo" class="img-fluid"
                      alt="">
                    <a href="#" class="btn-primary">Learn More</a>
                  </div>
                  <div class="col-lg-9 col-md-8 col-sm-8">
                    <h1>{{ currentprofile.companyName }}</h1>
                    <p>{{ currentprofile.companyDescription }}</p>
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
                          <td>{{ currentprofile.companyAddress }}</td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-phone-alt"></em></td>
                          <td>Work Phone</td>
                          <td>
                            <div class="table-work">
                              <div v-for="(phone, index) in currentprofile.companyPhone" :key="phone + index">
                                <a href="#">
                                  {{ phone }}
                                </a>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-envelope"></em></td>
                          <td>Email</td>
                          <td>{{ currentprofile.email }}</td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-globe"></em></td>
                          <td>Website</td>
                          <td>{{ currentprofile.companyWebsite }}</td>
                        </tr>
                        <tr>
                          <td><em class="fas fa-hashtag"></em></td>
                          <td>Social Media</td>
                          <td>
                            <div class="table-social-media">
                              <a v-if="currentprofile.companyFacebookLink != null"
                                :href="currentprofile.companyFacebookLink"><em class="fab fa-facebook"></em></a>
                              <a v-if="currentprofile.companyMicrosoftTeams != null"
                                :href="currentprofile.companyMicrosoftTeams"><em class="fab fa-teams"></em></a>
                              <a v-if="currentprofile.companyTwitterLink != null"
                                :href="currentprofile.companyTwitterLink"><em class="fab fa-twitter"></em></a>
                              <a v-if="currentprofile.companyWhatsapp != null"
                                :href="currentprofile.companyWhatsapp"><em class="fab fa-whatsapp"></em></a>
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
    <vue-html2pdf :html-to-pdf-options="htmlToPdfOptions" :manual-pagination="true" ref="html2Pdf">
      <section slot="pdf-content">
        <html lang="en">

        <head>
          <title>Meeting Calendar</title>
        </head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1.0">
        <meta name="description" content="">
        <meta name="keywords" content="">
        <link rel="icon" href="static/images/favicon-icon.png" type="image/png" sizes="32x32">
        <!--Font Awesome-->
        <link rel="stylesheet" type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.11.2/css/all.css">
        <!-- MDB -->
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/3.0.0/mdb.min.css" />
        <!--Google Font-->
        <link rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700&display=swap" />
        <!--Gijgo css-->
        <link rel="stylesheet" href="https://unpkg.com/gijgo@1.9.13/css/gijgo.min.css" type="text/css" />
        <!--Bootstrap css-->
        <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/css/bootstrap.css" />
        <!--Custom css-->
        <link rel="stylesheet" type="text/css" href="static/css/admin-style.css" />
        <!-- Responsive CSS -->
        <link rel="stylesheet" type="text/css" href="static/css/responsive.css" />
        <!-- Additional CSS -->
        <link rel="stylesheet" type="text/css" href="static/css/additional.css" />

        <body>
          <div class="main-print" style="padding:0 10px 0 10px !important">
            <div class="row header-sction">
              <div class="col-2">
                <img src="static/images/login-logo.png" alt="" style="width: 100%;">
              </div>
              <div class="col-8">
              </div>
              <hr>
            </div>
            <!-- Section -->

            <div v-if="GetEventDetails != null && GetEventDetails.data != null">
              <div class="card" v-for="item in GetEventDetails.days" :key="item.date">
                <div class="card-header">
                  <div style="text-align:center;">
                    {{ changeDateFormat(item.date.split('T')[0]) }}
                  </div>
                </div>
                <div class="card-body" v-if="item.detail != null">
                  <table class="table border">
                    <thead>
                      <tr>
                        <th style="background-color: #d9d9d9;">
                          Time
                        </th>
                        <th style="background-color: #d9d9d9;">
                          Meeting With
                        </th>
                        <th style="background-color: #d9d9d9;">
                          Table No
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="event in item.detail" :key="event.id" >
                        <td :style="{ backgroundColor: event.is_person == true ? '#c8d4df' : '' }">
                          {{ event.start.split(' ')[1] }} - {{ event.end.split(' ')[1] }}
                        </td>
                        <td :style="{ backgroundColor: event.is_person == true ? '#c8d4df' : '' }">
                          {{ event.title }}
                        </td>
                        <td :style="{ backgroundColor: event.is_person == true ? '#c8d4df' : '' }">
                          {{ event.tableNumber }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <!-- Section end -->
            <!-- Section -->
            <!-- Section end -->
            <div class="footer">
              <p>schong@fibs-logistics.com</p>
            </div>
          </div>
        </body>

        </html>
      </section>
    </vue-html2pdf>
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
import VueCal from 'vue-cal'
import 'vue-cal/dist/vuecal.css'
import VueSlickCarousel from 'vue-slick-carousel'
import Sidebar from '../components/Layouts/Sidebar'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
import VCalendar from 'v-calendar/lib/components/calendar.umd'
import moment from 'moment'
import VueHtml2pdf from 'vue-html2pdf'
export default {
  name: 'MeetingCalendar',
  components: { VueHtml2pdf, moment, VueCal, axios, Nav, VueSlickCarousel, VCalendar, Sidebar },
  data: function () {
    return {
      events: [
        {
          start: '2024-12-18 10:00', // Start date and time
          end: '2024-12-18 11:00',   // End date and time
          title: 'Team Meeting',    // Event title
          content: 'Discuss project milestones',
        },
        {
          start: '2024-12-19 14:00',
          end: '2024-12-19 15:30',
          title: 'Client Presentation',
        },
        {
          start: '2024-12-20',
          end: '2024-12-20',
          title: 'Full-day Workshop',
        },
      ],
      htmlToPdfOptions: {
        margin: [2, 2, 2, 2],
        filename: 'Meeting Calendar.pdf',
        html2canvas: {
          dpi: 192,
          scale: 4,
          letterRendering: true,
          useCORS: true
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      },
      MettingDetails: [],
      user: {
        companyIdNavigation: {}
      },
      EnquryOptionOpen: false,
      Options: [{ id: 1, value: 'Payment Issue' }, { id: 2, value: 'Registration Issue' }, { id: 3, value: 'Having issue in booking  slot' }, { id: 4, value: 'Getting print for meeting' }, { id: 5, value: 'others' }],
      Events: [],
      SelectedEvent: 0,
      minDate: '',
      maxDate: '',
      EventMeetings: [],
      meetinginterval: 30,
      start: '08',
      end: '24',
      ActiveProfile: 0,
      currentprofile: {},
      Profiles: [],
      activeTab: false,
      baseURL: axios.defaults.baseURL,
      currentUserName: '',
      GetEventDetails: []
    }
  },
  created() {
    let app = this
    axios.get('attendee/get/eventcollectionforcalendar')
      .then(function (response) {


        app.Events = response.data.upcomingEvents
        var currentevent = response.data.upcomingEvents[0]
        app.SelectedEvent = currentevent.id
        app.meetinginterval = parseInt(currentevent.meetinginterval)
        app.start = currentevent.start
        app.end = currentevent.end
        app.minDate = currentevent.eventstartdate
        app.maxDate = currentevent.eventenddate
        app.SearchMeeting()
      })
      .catch()
  },
  methods: {
    Download() {
      this.$refs.html2Pdf.generatePdf()
    },
    getEventStyle() {
    },

    OnChangeEvent() {

      var app = this
      var currentevent = app.Events.filter(x => x.id === app.SelectedEvent)[0]
      app.meetinginterval = parseInt(currentevent.meetinginterval)
      app.start = currentevent.start
      app.end = currentevent.end
      app.minDate = currentevent.eventstartdate
      app.maxDate = currentevent.eventenddate
    },
    viewProfile(event, e) {
      const app = this
      if (!event.is_person) {
        return;
      }
      if (event.content !== 0) {
        axios.get(axios.defaults.baseURL + '/attendee/get/geteventmultipleprofile/' + event.content)
          .then(response => {

            app.currentUserName = response.data.data[0].userName
            app.currentUserIdView = event.content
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
    changeProfile(Id) {
      var app = this
      app.currentprofile = app.Profiles.filter(x => x.id === Id)[0]
      app.ActiveProfile = Id
    },
    profileclose() {
      let app = this
      app.activeTab = false
    },
    SearchMeeting() {
      const app = this
      app.GetEventDetails = null;
      axios.get('attendee/get/meetings/' + app.SelectedEvent)
        .then(function (response) {

          app.EventMeetings = response.data.data
          app.GetEventDetails = response.data;
          console.log(app.GetEventDetails);
        })
        .catch()
    },
    changeDateFormat(oldDate) {
      const app = this;
      const date = new Date(oldDate);
      const formatter = new Intl.DateTimeFormat('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
      return formatter.format(date);
    }
  }
}
</script>
