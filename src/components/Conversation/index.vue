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
                        <select :id="selectUser" class="form-control" v-if="Users != null && Users.length>0">
                          <option value="0">select user</option>
                          <option v-for="user in Users" :value="user.id">{{user.name}}</option>
                        </select>
                      </form>
                      <ol>
                        <li>
                          <label class="switch">
                            <input type="checkbox">
                            <span class="slider round"></span>
                          </label>
                        </li>
                        <!-- <li>
                          <div class="dropdown">
                            <a class="dropdown-toggle" data-toggle="dropdown" href="#" aria-expanded="false">
                              <img class="img-fluid" src="static/images/caret-icon-2.png" alt="">
                            </a>
                            <ul class="dropdown-menu">
                            </ul>
                          </div>
                        </li> -->
                      </ol>
                      <div class="row">
                    <p style="color:white;">Send Email Notification</p>
                      </div>
                    </div>
                    <div class="tabBox">
                      <ul class="nav" role="tablist">
                        <li>
                          <a class="active" data-toggle="pill" href="#messages">Messages</a>
                        </li>
                      </ul>
                      <div class="tab-content">
                        <GetAllConversation v-if="IsConversationDisplay" v-on:get-detail="GetDetail"></GetAllConversation>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 col-md-8 col-lg-8 p-l-0">
                  <ConversationDetail v-if="IsDetailDisplay" :obj="obj" v-on:get-conversation="GetConversation"></ConversationDetail>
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
  import Nav from '@/components/Layouts/Nav'
  import Sidebar from '@/components/Layouts/Sidebar'
  import Dropdown from 'vue-simple-search-dropdown'
  import axios from 'axios'
  import GetAllConversation from '@/components/Conversation/GetAll'
  import ConversationDetail from '@/components/Conversation/Detail'

  export default {
    components: { Nav, Sidebar, Dropdown, GetAllConversation, ConversationDetail },
    name: 'Conversation',
    data: function () {
      return {
        admins: {},
        IsDetailDisplay: false,
        IsConversationDisplay: true,
        obj: {},
        Users: [],
        UserObj: [],
        Common: Common,
        selectUser: Common.Random(),
        LoginId: localStorage.getItem('UserId'),
        Id: 0
      }
    },
    methods: {
      GetDetail(obj) {
        const app = this;
        app.obj = obj;
        app.IsDetailDisplay = false;
        setTimeout(function () {
          app.IsDetailDisplay = true;
        }, 50);
      },
      GetConversation() {
        const app = this;
        app.IsConversationDisplay = false;
        setTimeout(function () {
          app.IsConversationDisplay = true;
        }, 50);
      },
      GetUser() {
        const app = this;
        axios.get('attendee/get/GetAllUsers')
          .then(function (response) {
            let array = new Array();
            if (response.data.data == null && response.data.data.length == 0) {
              return;
            }
            app.UserObj = response.data.data;
            const users = response.data.data.filter(ee => ee.id != app.LoginId).map(({ id, email }) => ({ id, name: email }));
            app.Users = users;


            app.$nextTick(function () {
              const selectUser = $(`#${app.selectUser}`);
              if (app.Id > 0) {
                let haveSelectedId = app.Users.filter(ee => ee.id == app.Id)[0];
                if (haveSelectedId != null) {
                  selectUser.val(app.Id);
                  selectUser.change();
                }
              }

              $(`#${app.selectUser}`).select2();
            })
          })
          .catch()
      },
    },
    created() {
      const app = this;

      app.Id = Common.IsNumber(Common.CheckIsNullAndReplace(app.$route.query.Id, 0));
      app.GetUser();
      $(document).on(`change`, `#${app.selectUser}`, function () {
        const obj = $(this);
        if (obj.val() == '0') {
          return;
        }
        let a = {
          id: 0,
          details: []
        };
        var _detail = {
          isCurrentUser: false,
          userId: obj.val(),
          email: obj.find('option:selected').text()
        };
        a.details.push(_detail);
        app.GetDetail(a);
      });
    },
  }
</script>
<style scoped>
/* The switch - the box around the slider */
.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

/* Hide default HTML checkbox */
.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

/* The slider */
.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: .4s;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
}

input:checked + .slider {
  background-color: #003964;
}

input:focus + .slider {
  box-shadow: 0 0 1px #003964;
}

input:checked + .slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}

/* Rounded sliders */
.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}
</style>