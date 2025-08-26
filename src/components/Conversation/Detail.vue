<template>
  <div class="chat-window">
    <div class="box-header">
      <div class="title">
        <h5><a href="#" @click="viewProfile(recId,Rec.email)">{{Rec.email}}</a></h5>
      </div>
    </div>
    <div class="box-body">
      <div class="chat-box">
        <div v-if="data != null" v-for="chat in data">
          <div v-if="LoginId==chat.userId" class="send-msg">
            <div class="content">
              <span class="time" :title="chat.createdDate"><small class="timeago">{{Common.UtcToLocationTime(chat.createdDateStr)}} {{Common.TimeAgo(chat.createdDateStr)}}</small></span>
              <div class="clearfix">
                <p>{{chat.messages}}</p>
              </div>
            </div>
          </div>
          <div v-else="" class="recev-msg">
            <div class="content">
              <span class="time" :title="chat.createdDate"><small class="timeago">{{Common.UtcToLocationTime(chat.createdDateStr)}} {{Common.TimeAgo(chat.createdDateStr)}}</small></span>
              <div class="clearfix">
                <p>{{chat.messages}}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="type_msg">
      <textarea placeholder="Type a message here" v-model="txtMessage"></textarea>
      <button class="btn btn-primary" style="min-width: 132px" @click="SendMessage">Send</button>
    </div>
    <div class="profile-sidebar" v-bind:class="activeTab?'show':'hide'">
      <div id="sidebar-close" @click="profileclose" class="overlay"></div>
      <div class="delegate-profile">
        <div class="user-box">
          <div class="row sb-user-head">
            <div class="col-lg-10 col-md-8 col-sm-8">
              <h2>{{currentUserName}}</h2>
            </div>
            <div class="col-lg-2 col-md-4 col-sm-4">
              <!-- <a href="" @click="GoToMessage(currentUserIdView)"><em class="fas fa-envelope"></em></a>
              <a v-if="currentprofile.userIsBookMark" href="#" class="disabledbookmark"><em class="fas fa-bookmark"></em></a>
              <a v-else href="#" @click="AddBookMark(currentUserIdView)"><em class="fas fa-bookmark"></em></a> -->
            </div>
          </div>
          <div class="row sb-user-card">
            <div class="col-lg-4 col-md-6 col-sm-12" v-for="prof in Profiles" :key="prof.id" @click="changeProfile(prof.id)">
              <div class="user-card" v-bind:class="ActiveProfile == prof.id ?'active':''">
                <img v-if="prof.profileImage === null" src="https://via.placeholder.com/150" class="rounded-circle" alt="">
                <img v-else :src="baseURL +'/Images/AttendeeProfile/'+ prof.profileImage" class="rounded-circle" alt="">
                <h2>{{prof.jobTitle}}</h2>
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
                      <td>{{currentprofile.country}}</td>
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
            <div class="tab-pane fade" id="Company-Profile" role="tabpanel">
              <div class="row sb-company-profile-tab-sect1">
                <div class="col-lg-3 col-md-4 col-sm-4">
                  <img v-if="currentprofile.companyLogo === null" src="https://via.placeholder.com/150" class="img-fluid" alt="">
                  <img v-else :src="baseURL +'/Images/Company/Logo/'+ currentprofile.companyLogo" class="img-fluid" alt="">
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
                              <label href="#">
                                {{phone}}
                              </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-envelope"></em></td>
                        <td>Email</td>
                        <td>{{currentprofile.email}}</td>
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
</template>
<script>
  import axios from 'axios'
  export default {
    name: 'Detail',
    props: ['obj'],
    data: function () {
      return {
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
        data: [],
        LoginId: localStorage.getItem('UserId'),
        Rec: [],
        txtMessage: '',
        IsDisableButton: false,
        Common: Common,
        senderId: null,
        recId: null,
        ActiveProfile: 0,
        currentprofile: {},
        Profiles: [],
        activeTab: false,
        currentUserName: ''
      }
    },
    methods: {
      GetAll() {
        const app = this;
        axios.get(`attendee/Conversation/Detail/${app.obj.id}?senderId=${app.senderId}&recId=${app.recId}`)
          .then(function (response) {
            app.data = response.data.GetAll;
          })
          .catch(function (e) {
            app.$toast.show('Something went wrong', 'Error', app.notificationSystem.options.failure)
          })
      },
      SendMessage() {
        let app = this
        if (Common.CheckIsNull(app.txtMessage)) {
          app.$toast.show('Please ensure that you have written your message before submitting it.', 'Error', app.notificationSystem.options.failure)
          return false;
        }

        let config = { headers: { 'Content-Type': 'multipart/form-data' } }
        let formData = new FormData()
        formData.append('SenderId', parseInt(localStorage.getItem('UserId')))
        formData.append('ReceiverId', app.Rec.userId);
        formData.append('Message', app.txtMessage)
        axios.post('/attendee/Conversation/Create',
          formData, config).then(success => {
            app.txtMessage = '';
            app.$emit('get-conversation');
            app.GetAll();
          }).catch(error => {
            app.$toast.show('Something went wrong', 'Error', app.notificationSystem.options.failure);
          })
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
      changeProfile(Id) {
        var app = this
        app.currentprofile = app.Profiles.filter(x => x.id === Id)[0]
        app.ActiveProfile = Id
      },
      profileclose() {
        let app = this
        app.activeTab = false
      }
    },
    created: function () {
      const app = this;
      app.Rec = app.obj.details.filter(ee => ee.isCurrentUser == false)[0];
      app.senderId = app.LoginId;
      app.recId = app.Rec.userId;
      this.GetAll();
    }
  }
</script>
