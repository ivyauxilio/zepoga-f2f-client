<template>
  <div id="messages" class="tab-pane active">
    <ul>
      <li v-for="user in Users" v-bind:key="user.id">
        <a class="active" style="" href="javascript:;" @click="GetDetail(user)">
          <figure>
            <img class="img-fluid" src="static/images/dummy-image.png" alt="">
          </figure>
          <div class="thumb-content" style="">
            <div class="clearfix">
              <div class="my-div">
                <h5>
                  {{user.details.filter(ee=>ee.isCurrentUser==false)[0].email}}
                  <span v-if="user.lastMessageUserId !=LoginId && user.countUnReadMessage > 0" class="badge badge-danger">{{user.countUnReadMessage}}</span>
                </h5>
                <p>{{user.lastMessage.substring(0,25)}} &nbsp; &nbsp; <small class="timeago" datetime="">{{Common.UtcToLocationTime(user.lastMessageDateStr)}}</small></p>
              </div>

            </div>
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>
<!-- <style>
  .my-div {
    background-color: #f2f2f2;
    padding: 20px;
  }

    .my-div h4 {
      font-size: 16px;
      color: black;
      font-weight: bold;
      margin-bottom: 2px;
    }

    .my-div p {
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 0;
    }
</style> -->
<script>
  import axios from 'axios'
  export default {
    name: 'GetAll',
    data: function () {
      return {
        Users: [],
        LoginId: localStorage.getItem('UserId'),
        Common: Common,
      }
    },
    methods: {
      GetAll() {
        const app = this;
        axios.get(`attendee/Conversation/GetAll/${app.LoginId}`)
          .then(function (response) {
            app.Users = response.data.GetAll;
          })
          .catch(function (e) {
            alert('Something went wrong.');
          })
      },
      GetDetail(obj) {
        const app = this;
        app.$emit('get-detail', obj);
        if (obj.lastMessageUserId != app.LoginId && obj.countUnReadMessage > 0) {
          axios.get(`attendee/Conversation/UpdateConversationReadMessage/${obj.id}`)
            .then(function (response) {
            })
            .catch(function (e) {
            })
        }
      },
    },
    created: function () {
      this.GetAll();
    },
  }
</script>
