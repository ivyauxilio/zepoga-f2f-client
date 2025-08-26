<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-content-main">
            <div class="messagebox">
              <div class="row">
                <div class="col-sm-12 col-md-4 col-lg-4 p-r-0">
                  <div class="chat-list-sidebar">
                    <div class="top-bar">
                      <form class="formBox">
                        <Dropdown :options="Users"
                                  v-on:selected="validateSelection"
                                  :maxItem="100"
                                  class="btn btn-search"
                                  placeholder="Search here">
                        </Dropdown>
                        <!--<ul class="dropdown-menu" v-for="user in Users" v-bind:key="user.id">
                          <li><a href="javascript:;" @click="GetMessageAll(user.userId,user.firstName)">{{user.firstName}}</a></li>
                        </ul>-->
                      </form>
                      <ol>
                        <li>
                          <a href="javascript:;"><img class="img-fluid" src="static/images/message-icon.png" alt=""></a>
                        </li>
                        <li>
                          <div class="dropdown">
                            <a class="dropdown-toggle" data-toggle="dropdown" href="#" aria-expanded="false">
                              <img class="img-fluid" src="static/images/caret-icon-2.png" alt="">
                            </a>
                            <!--<ul class="dropdown-menu">
                              <li v-for="user in Users" v-bind:key="user.id"><a href="javascript:;" @click="GetMessageAll(user.userId,user.firstName)">{{user.firstName}}</a></li>
                            </ul>-->
                          </div>
                        </li>
                      </ol>
                    </div>
                    <div class="tabBox">
                      <ul class="nav" role="tablist">
                        <li>
                          <a class="active" data-toggle="pill" href="#messages">Messages</a>
                        </li>
                        <!-- <li>
                          <a class="" data-toggle="pill" href="#meeting-notepad">Meeting Notepad</a>
                        </li> -->
                      </ul>
                      <div class="tab-content">
                        <div id="messages" class="tab-pane active">
                          <ul>
                            <li v-for="user in Users" v-bind:key="user.id">
                              <a class="active" href="javascript:;" @click="GetMessageAll(user.id,user.name)">
                                <figure>
                                  <img v-if="user.profilePic" class="img-fluid" :src="baseUrl + user.profilePic" alt="">
                                  <img v-else class="img-fluid" src="static/images/dummy-image.png" alt="">
                                </figure>
                                <div class="thumb-content">
                                  <div class="clearfix">
                                    <h5>{{user.name}}</h5>
                                    <h6></h6>
                                  </div>
                                </div>
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div id="meeting-notepad" class="tab-pane meeting-notepad">
                          <ul>
                            <li v-for="mettingchat in MettingUsers" v-bind:key="mettingchat.id" @click="GetMessageAll(mettingchat.comapanyId,mettingchat.comapanyName)">
                              <a class="" href="javascript:;">
                                <figure>
                                  <img class="img-fluid" src="static/images/meeting-notepad-img.jpg" alt="">
                                </figure>
                                <div class="thumb-content">
                                  <h5>{{mettingchat.comapanyName}}</h5>
                                  <ol>
                                    <li>
                                      <p>delegate</p>
                                      <span>{{mettingchat.firstName}}</span>
                                    </li>
                                    <li>
                                      <p>Department</p>
                                      <span>{{Department}}</span>
                                    </li>
                                    <li>
                                      <p>Date / time</p>
                                      <span>{{mettingchat.meetingDateTime}}</span>
                                    </li>
                                    <li>
                                      <p>meeting time</p>
                                      <span>{{mettingchat.meetingStartTime}} - {{mettingchat.meetingEndTime}}</span>
                                    </li>
                                    <li>
                                      <p>country</p>
                                      <span>{{mettingchat.countryName}}</span>
                                    </li>
                                  </ol>
                                </div>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 col-md-8 col-lg-8 p-l-0">
                  <div class="chat-window" v-if="ChatEnabled">
                    <div class="box-header">
                      <div class="title">
                        <h5>{{CurrentReciverName}}</h5>
                      </div>
                    </div>
                    <div class="box-body">
                      <div class="chat-box">
                        <div v-for="chat in UserChat" v-bind:key="chat.id">
                          <div class="send-msg" v-if="chat.userId == CurrentUser">
                            <figure>
                              <img class="" :src="baseUrl + CurrentUserInfo.profilePic" alt="">
                            </figure>
                            <div class="content">
                              <span class="time">{{chat.createdOn}}</span>
                              <div class="clearfix">
                                <p>{{chat.messageText}}</p>
                              </div>
                            </div>
                          </div>
                          <div class="recev-msg" v-else>
                            <figure>
                              <img class="" :src=" baseUrl + CurrentProfilePic" alt="">
                            </figure>
                            <div class="content">
                              <span class="time">{{chat.createdOn}}</span>
                              <div class="clearfix">
                                <p>{{chat.messageText}}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="type_msg">
                      <textarea placeholder="Type a message here" v-model="Message"></textarea>
                      <button class="btn btn-custom" @click="addMessge">Send</button>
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
  </div>

</template>
<script>
  import Nav from '../components/Layouts/Nav'
  import Sidebar from '../components/Layouts/Sidebar'
  import Dropdown from 'vue-simple-search-dropdown'
  import axios from 'axios'
  export default {
    components: { Nav, Sidebar, Dropdown },
    data: function () {
      return {
        Messages: [],
        Message: '',
        Users: [],
        MettingUsers: [],
        UserChat: [],
        ChatEnabled: false,
        CurrentUser: localStorage.getItem('UserId'),
        CurrentReciver: '',
        CurrentReciverName: '',
        baseUrl: '',
        CurrentUserInfo: {},
        CurrentProfilePic: ''
      }
    },
    created() {
      let app = this
      axios.get('attendee/get/messages/' + localStorage.getItem('UserId'))
        .then(function (response) {
          app.Messages = response.data.data
        })
        .catch()
      this.getusers()
      this.getcurrentuser()
      this.getmettinguser()
      app.baseUrl = axios.defaults.baseURL + '/Images/AttendeeProfile/'
    },
    methods: {
      getusers() {
        let app = this
        axios.get('attendee/get/meesage/users/' + localStorage.getItem('UserId'))
          .then(function (response) {
            app.Users = response.data.data
          })
          .catch()
      },
      getcurrentuser() {
        let app = this
        axios.get('attendee/get/current/users/' + localStorage.getItem('UserId'))
          .then(function (response) {
            app.CurrentUserInfo = response.data.data
          })
          .catch()
      },
      getmettinguser() {
        let app = this
        axios.get('attendee/get/mettinguser/' + localStorage.getItem('UserId'))
          .then(function (response) {
            app.MettingUsers = response.data.data
          })
          .catch()
      },
      validateSelection(e) {
        this.GetMessageAll(e.id, e.name)
      },
      GetMessageAll(userId, userName, profilePic) {

        let app = this
        app.CurrentReciver = userId
        app.CurrentReciverName = userName
        app.CurrentProfilePic = profilePic
        axios.get('attendee/get/message/' + userId)
          .then(function (response) {
            app.UserChat = response.data.data
            app.ChatIdSelected = response.data.chatId
            app.ChatEnabled = true
          })
          .catch()
      },
      addMessge() {
        let app = this
        let config = { headers: { 'Content-Type': 'multipart/form-data' } }
        let formData = new FormData()
        formData.append('SenderId', parseInt(localStorage.getItem('UserId')))
        // formData.append('ChatId', app.ChatIdSelected)
        formData.append('ReceiverId', app.CurrentReciver)
        formData.append('Message', app.Message)
        axios.post('/attendee/Conversation/Create',
          formData, config).then(success => {
            // app.GetMessageAll(app.CurrentReciver, app.CurrentReciverName)
            // app.Message = ''
          }).catch(error => {
            this.$swal.fire({
              position: 'top-end',
              icon: 'error',
              title: error,
              showConfirmButton: false,
              timer: 1500
            })
          })
      }
    }
  }
</script>
