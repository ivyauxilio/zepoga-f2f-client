<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-content-main">
            <div class="dashboard-page">
              <div class="upcoming-events">
                <div class="upcoming-events-header">
                  <h4>
                    <a
                      target="_blank"
                      style="color: #a52019"
                      href="https://staging.api.zepoga.com/F2F-Meeting-Tutorial.mp4"
                      >How To Book Meeting ?</a
                    >
                  </h4>
                </div>
                <div class="row">
                  Events
                  <div
                    class="col-sm-6 col-md-4 col-lg-12"
                    v-for="event in upcomingevents"
                    v-bind:key="event.id"
                  >
                    <div
                      class="upcoming-event-box"
                      @click="goToeventDetail(event.id)"
                    >
                      <figure>
                        <img
                          class="img-fluid"
                          :src="
                            `${publicPath}/${Common.GetUploadPath(
                              UploadPath.CompanyLogo
                            )}/${event.logo}`
                          "
                          alt=""
                        />
                      </figure>
                      <div class="content">
                        <p style="color: #354052">
                          {{ getDate(event.eventstartdate) }} -
                          {{ getDate(event.eventenddate) }}
                        </p>
                        <h6>
                          <a href="javascript:;" style="color: #a52019">{{
                            event.name
                          }}</a>
                        </h6>
                        <p style="color: #354052">{{ event.cityid }}</p>
                        <p style="color: #354052">{{ event.addressone }}</p>
                        <p style="color: #354052">{{ event.addresstwo }}</p>
                        <span style="color: #354052">{{
                          event.description
                        }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="columTwo">
                <div class="row">
                  <!-- <div class="col-sm-12 col-md-6 col-lg-5">
                    <div class="announcements-box">
                      <h4>Information</h4>
                      <ul>
                        <li v-for="annocument in annocuments" v-bind:key="annocument.id">
                          <div class="content">
                            <h6>{{annocument.subject}} <span>{{getDate(annocument.createdOn)}}</span></h6>
                            <p v-html="annocument.message"></p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div> -->
                  <div class="col-sm-12 col-md-6 col-lg-12">
                    <div class="requst-box">
                      <h4>Meeting Requests</h4>
                      <div class="tab-content" id="requst-box-content">
                        <ul
                          class="nav nav-tabs"
                          id="requst-box-content-inner"
                          role="tablist"
                        >
                          <li>
                            <a
                              data-toggle="tab"
                              class="active"
                              href="#current-requests"
                              role="tab"
                              >Current Requests</a
                            >
                          </li>
                          <li>
                            <a data-toggle="tab" href="#rejected" role="tab"
                              >Rejected</a
                            >
                          </li>
                          <li>
                            <a data-toggle="tab" href="#accepted" role="tab"
                              >Accepted</a
                            >
                          </li>
                        </ul>
                        <div class="tab-content">
                          <div
                            class="tab-pane fade active show"
                            id="current-requests"
                            role="tabpanel"
                          >
                            <div
                              class="tab-content sub-table"
                              id="requst-box-content"
                            >
                              <ul
                                class="nav nav-tabs"
                                id="requst-box-content-inner"
                                role="tablist"
                              >
                                <li>
                                  <a
                                    data-toggle="tab"
                                    class="active"
                                    href="#Recieved"
                                    role="tab"
                                    >Received</a
                                  >
                                </li>
                                <li>
                                  <a data-toggle="tab" href="#Sent" role="tab"
                                    >Sent</a
                                  >
                                </li>
                              </ul>
                              <div class="tab-content">
                                <div
                                  class="tab-pane fade active show"
                                  id="Recieved"
                                  role="tabpanel"
                                >
                                  <table
                                    class="table"
                                    aria-describedby="mydesc"
                                  >
                                    <th scope="col"></th>
                                    <thead>
                                      <tr>
                                        <td>Request By</td>
                                        <td>Event Name</td>
                                        <td>Meeting Slot</td>
                                        <td>Meeting Date</td>
                                        <td>Action</td>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr
                                        v-for="meetingreq in meetingrequested"
                                        v-bind:key="meetingreq.id"
                                      >
                                        <td>
                                          <a
                                            href="#"
                                            @click="
                                              viewProfile(
                                                meetingreq.bookedById,
                                                meetingreq.bookedBy
                                              )
                                            "
                                            >{{ meetingreq.bookedBy }}</a
                                          >
                                        </td>
                                        <td>
                                          {{ meetingreq.eventName }}
                                        </td>
                                        <td>
                                          {{ meetingreq.slot }}
                                        </td>
                                        <td>{{ meetingreq.meetingDate }}</td>
                                        <td>
                                          <a
                                            href="javascript:;"
                                            @click="
                                              AcceptMeeting(meetingreq.id)
                                            "
                                            ><img
                                              src="static/images/check-icon.png"
                                              alt=""
                                          /></a>
                                          <a
                                            href="javascript:;"
                                            @click="
                                              RejectMeeting(meetingreq.id)
                                            "
                                            ><img
                                              src="static/images/cross-icon-2.png"
                                              alt=""
                                          /></a>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                                <div
                                  class="tab-pane fade"
                                  id="Sent"
                                  role="tabpanel"
                                >
                                  <table
                                    class="table"
                                    aria-describedby="mydesc"
                                  >
                                    <th scope="col"></th>
                                    <thead>
                                      <tr>
                                        <td>Request To</td>
                                        <td>Event Name</td>
                                        <td>Meeting Slot</td>
                                        <td>Meeting Date</td>
                                        <td>Action</td>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr
                                        v-for="meetingsent in meetingsent"
                                        v-bind:key="meetingsent.id"
                                      >
                                        <td>
                                          <a
                                            href="#"
                                            @click="
                                              viewProfile(
                                                meetingsent.bookedForId,
                                                meetingsent.bookedFor
                                              )
                                            "
                                            >{{ meetingsent.bookedFor }}</a
                                          >
                                        </td>
                                        <!-- <td>
                                          {{meetingsent.bookedFor}}
                                        </td> -->
                                        <td>
                                          {{ meetingsent.eventName }}
                                        </td>
                                        <td>
                                          {{ meetingsent.slot }}
                                        </td>
                                        <td>{{ meetingsent.meetingDate }}</td>
                                        <td>
                                          <a
                                            href="javascript:;"
                                            @click="
                                              RejectMeeting(meetingsent.id)
                                            "
                                            ><img
                                              src="static/images/cross-icon-2.png"
                                              alt=""
                                          /></a>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            class="tab-pane fade sub-table"
                            id="rejected"
                            role="tabpanel"
                          >
                            <table class="table" aria-describedby="mydesc">
                              <th scope="col"></th>
                              <thead>
                                <tr>
                                  <td>Request</td>
                                  <td>Event Name</td>
                                  <td>Meeting Slot</td>
                                  <td>Meeting Date</td>
                                </tr>
                              </thead>
                              <tbody>
                                <tr
                                  v-for="meetingreject in meetingrejected"
                                  v-bind:key="meetingreject.id"
                                >
                                  <td>
                                    <a
                                      href="#"
                                      @click="
                                        viewProfile(
                                          meetingreject.bookedId,
                                          meetingreject.booked
                                        )
                                      "
                                      >{{ meetingreject.booked }}</a
                                    >
                                  </td>
                                  <!-- <td>
                                    {{meetingreject.booked}}
                                  </td> -->
                                  <td>
                                    {{ meetingreject.eventName }}
                                  </td>
                                  <td>
                                    {{ meetingreject.slot }}
                                  </td>
                                  <td>{{ meetingreject.meetingDate }}</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div
                            class="tab-pane fade sub-table"
                            id="accepted"
                            role="tabpanel"
                          >
                            <table class="table" aria-describedby="mydesc">
                              <th scope="col"></th>
                              <thead>
                                <tr>
                                  <td>Request</td>
                                  <td>Request By</td>
                                  <td>Event Name</td>
                                  <td>Meeting Slot</td>
                                  <td>Meeting Date</td>
                                </tr>
                              </thead>
                              <tbody>
                                <tr
                                  v-for="meetingaccept in meetingaccepted"
                                  v-bind:key="meetingaccept.id"
                                >
                                  <td>
                                    <a
                                      href="#"
                                      @click="
                                        viewProfile(
                                          meetingaccept.bookedId,
                                          meetingaccept.booked
                                        )
                                      "
                                      >{{ meetingaccept.booked }}</a
                                    >
                                  </td>
                                  <!-- <td>
                                    {{meetingaccept.booked}}
                                  </td> -->
                                  <td v-if="meetingaccept.isBookedByMe">
                                    Booked By Me
                                  </td>
                                  <td v-else>
                                    Booked For Me
                                  </td>
                                  <td>
                                    {{ meetingaccept.eventName }}
                                  </td>
                                  <td>
                                    {{ meetingaccept.slot }}
                                  </td>
                                  <td>{{ meetingaccept.meetingDate }}</td>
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
                  <a href="" @click="GoToMessage(currentUserIdView)"
                    ><em class="fas fa-envelope"></em
                  ></a>
                  <a
                    v-if="currentprofile.userIsBookMark"
                    href="#"
                    class="disabledbookmark"
                    ><em class="fas fa-bookmark"></em
                  ></a>
                  <a v-else href="#" @click="AddBookMark(currentUserIdView)"
                    ><em class="fas fa-bookmark"></em
                  ></a>
                </div>
              </div>
              <div class="row sb-user-card">
                <div
                  class="col-lg-4 col-md-6 col-sm-12"
                  v-for="prof in Profiles"
                  :key="prof.id"
                  @click="changeProfile(prof.id)"
                >
                  <div
                    class="user-card"
                    v-bind:class="ActiveProfile == prof.id ? 'active' : ''"
                  >
                    <img
                      v-if="prof.profileImage === null"
                      src="https://via.placeholder.com/150"
                      class="rounded-circle"
                      alt=""
                    />
                    <img
                      v-else
                      :src="
                        baseURL + '/Images/AttendeeProfile/' + prof.profileImage
                      "
                      class="rounded-circle"
                      alt=""
                    />
                    <h2>{{ prof.jobTitle }}</h2>
                  </div>
                </div>
              </div>
            </div>
            <div class="profile-tabs">
              <ul class="nav nav-tabs" id="myTab" role="tablist">
                <li>
                  <a
                    class="active"
                    data-toggle="tab"
                    href="#Profiles"
                    role="tab"
                    >Profiles</a
                  >
                </li>
                <li>
                  <a
                    class=""
                    data-toggle="tab"
                    href="#Company-Profile"
                    role="tab"
                    >Company Profile</a
                  >
                </li>
              </ul>
              <div class="tab-content" id="myTabContent">
                <div
                  class="tab-pane fade active show"
                  id="Profiles"
                  role="tabpanel"
                >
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
                              <div
                                v-for="doc in currentprofile.documents"
                                :key="doc.id"
                              >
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
                      <img
                        v-if="currentprofile.companyLogo === null"
                        src="https://via.placeholder.com/150"
                        class="img-fluid"
                        alt=""
                      />
                      <img
                        v-else
                        :src="
                          baseURL +
                            '/Images/Company/Logo/' +
                            currentprofile.companyLogo
                        "
                        class="img-fluid"
                        alt=""
                      />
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
                                <div
                                  v-for="(phone,
                                  index) in currentprofile.companyPhone"
                                  :key="phone + index"
                                >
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
                                <a
                                  v-if="
                                    currentprofile.companyFacebookLink != null
                                  "
                                  :href="currentprofile.companyFacebookLink"
                                  ><em class="fab fa-facebook"></em
                                ></a>
                                <a
                                  v-if="
                                    currentprofile.companyMicrosoftTeams != null
                                  "
                                  :href="currentprofile.companyMicrosoftTeams"
                                  ><em class="fab fa-teams"></em
                                ></a>
                                <a
                                  v-if="
                                    currentprofile.companyTwitterLink != null
                                  "
                                  :href="currentprofile.companyTwitterLink"
                                  ><em class="fab fa-twitter"></em
                                ></a>
                                <a
                                  v-if="currentprofile.companyWhatsapp != null"
                                  :href="currentprofile.companyWhatsapp"
                                  ><em class="fab fa-whatsapp"></em
                                ></a>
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
          <li class="binaro-branding">
            <a href="https://binaro.io/">
              <span>Powered By</span>
              Zepoga LTD
              <!-- <img
                src="https://binaro.io/assets/images/index/binaro-logo.png"
                class="img-fluid"
              /> -->
            </a>
          </li>
        </ul>
      </footer>
    </div>
  </div>
</template>
<script>
import axios from "axios";
import Nav from "../components/Layouts/Nav";
import moment from "moment";
import Sidebar from "../components/Layouts/Sidebar";
export default {
  components: { Nav, Sidebar },
  name: "Dashboard",
  data() {
    return {
      msg: "Welcome to Your Vue.js App",
      upcomingevents: {},
      pastevents: {},
      myevents: {},
      annocuments: [],
      meetingrequested: [],
      meetingrejected: [],
      meetingsent: [],
      meetingaccepted: [],
      publicPath: axios.defaults.baseURL,
      ActiveProfile: 0,
      currentprofile: {},
      Profiles: [],
      activeTab: false,
      baseURL: axios.defaults.baseURL,
      currentUserName: "",
      UploadPath: UploadPath,
      Common: Common
    };
  },
  computed: {
    moment: () => moment
  },
  beforeCreate() {
    let formdata = new FormData();
    formdata.append("UserId", localStorage.getItem("UserId"));
    axios
      .get(
        axios.defaults.baseURL +
          "/attendee/get/userprofile/" +
          localStorage.getItem("UserId")
      )
      .then(function(response) {
        localStorage.setItem("LoggedInAccountID", response.data.data[0].id);
        localStorage.setItem(
          "LoggedInAccountLastName",
          response.data.data[0].lastName
        );
      })
      .catch(function(response) {
        console.log(response);
      });
  },
  created() {
    let app = this;
    axios
      .get(axios.defaults.baseURL + "/attendee/get/eventcollection")
      .then(function(response) {
        app.upcomingevents = response.data.upcomingEvents;
        app.pastevents = response.data.pastEvents;
        app.myevents = response.data.myEvents;
      })
      .catch(function(response) {
        console.log(response);
      });
    this.getAllAnnocument();
    app.getAllMeetingRequested();
    app.getAllMeetingSent();
    app.getAllMeetingRejected();
    app.getAllMeetingAccepted();
  },
  methods: {
    getAllAnnocument() {
      let app = this;
      axios
        .get("attendee/get/getAllAnnocument")
        .then(function(response) {
          app.annocuments = response.data.data;
        })
        .catch();
    },
    getAllMeetingRequested() {
      let app = this;
      axios
        .get("attendee/get/getAllMeetingRequested")
        .then(function(response) {
          app.meetingrequested = response.data.data;
        })
        .catch();
    },
    getAllMeetingSent() {
      let app = this;
      axios
        .get("attendee/get/getAllMeetingSent")
        .then(function(response) {
          app.meetingsent = response.data.data;
        })
        .catch();
    },
    getAllMeetingRejected() {
      let app = this;
      axios
        .get("attendee/get/getAllMeetingRejected")
        .then(function(response) {
          app.meetingrejected = response.data.data;
        })
        .catch();
    },
    getAllMeetingAccepted() {
      let app = this;
      axios
        .get("attendee/get/getAllMeetingApproved")
        .then(function(response) {
          app.meetingaccepted = response.data.data;
        })
        .catch();
    },
    AcceptMeeting(Id) {
      var app = this;
      this.$swal
        .fire({
          position: "center",
          icon: "success",
          title: "Accept Now",
          showConfirmButton: true,
          text: "Are you sure you want to accept the face-to-face meeting?"
        })
        .then(result => {
          if (result.isConfirmed) {
            axios
              .get("attendee/meeting/approve/" + Id)
              .then(function(response) {
                app.$swal.fire({
                  position: "center",
                  icon: response.data.success ? "success" : "error",
                  title: response.data.message,
                  showConfirmButton: false,
                  timer: 1500
                });
                app.getAllMeetingAccepted();
                app.getAllMeetingRequested();
                app.getAllMeetingSent();
                app.getAllMeetingRejected();
              })
              .catch(error => {
                app.$swal.fire({
                  position: "center",
                  icon: "error",
                  title: error.response.data.message,
                  showConfirmButton: false,
                  timer: 1500
                });
              });
          }
        });
    },
    RejectMeeting(Id) {
      let app = this;
      this.$swal
        .fire({
          position: "center",
          icon: "error",
          title: "Reject Now",
          showConfirmButton: true,
          text: "Are you sure you want to decline the face-to-face meeting?"
        })
        .then(result => {
          if (result.isConfirmed) {
            axios
              .get("attendee/meeting/reject/" + Id)
              .then(function(response) {
                app.$swal.fire({
                  position: "center",
                  icon: response.data.success ? "success" : "error",
                  title: response.data.message,
                  showConfirmButton: false,
                  timer: 1500
                });
                app.getAllMeetingAccepted();
                app.getAllMeetingRequested();
                app.getAllMeetingSent();
                app.getAllMeetingRejected();
              })
              .catch(error => {
                app.$swal.fire({
                  position: "center",
                  icon: "error",
                  title: error.response.data.message,
                  showConfirmButton: false,
                  timer: 1500
                });
              });
          }
        });
    },
    calculateDiff(start, end) {
      var startdate = new Date(start);
      var enddate = new Date(end);
      var momentstart = moment(startdate);
      var momentend = moment(enddate);
      return moment.duration(momentstart.diff(momentend)).asMinutes();
    },
    getDate(date) {
      var objdate = new Date(date);
      return moment(objdate).format("DD/MM/YYYY");
    },
    eventDetail(id) {
      localStorage.setItem("eventId", id);
      this.$router.push({ name: "EventDetail" });
    },
    goToeventDetail(id) {
      localStorage.setItem("eventId", id);
      this.$router.push({ name: "EventDetail" });
    },
    AddBookMark(Id) {
      let app = this;
      axios
        .get("attendee/add/bookmark/" + Id)
        .then(function(response) {
          app.$swal.fire({
            position: "center",
            icon: response.data.success ? "success" : "error",
            title: response.data.message,
            showConfirmButton: false,
            timer: 1500
          });
        })
        .catch();
    },
    GoToMessage(Id) {
      this.$router.push({ path: "Messages?Id=" + Id });
    },
    viewProfile(Id, Name) {
      let app = this;
      if (Id !== 0) {
        axios
          .get(
            axios.defaults.baseURL +
              "/attendee/get/geteventmultipleprofile/" +
              Id
          )
          .then(response => {
            app.currentUserName = Name;
            app.currentUserIdView = Id;
            app.Profiles = response.data.data;
            app.currentprofile = response.data.data[0];
            app.ActiveProfile = response.data.data[0].id;
            app.activeTab = true;
            app.Profiles.forEach(element => {
              element.companyPhone = element.companyPhone.split(",");
            });
          })
          .catch(error => {
            console.log(error);
          });
      }
    },
    changeProfile(Id) {
      var app = this;
      app.currentprofile = app.Profiles.filter(x => x.id === Id)[0];
      app.ActiveProfile = Id;
    },
    profileclose() {
      let app = this;
      app.activeTab = false;
    }
  }
};
</script>
