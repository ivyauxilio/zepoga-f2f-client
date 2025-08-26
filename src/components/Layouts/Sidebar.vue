<template>
  <div
    class="sidebar d-flex flex-column p-3 f2f-sidebar-menu"
    id="toggleSidebar"
  >
    <div class="f2f-sidebar-back"></div>
    <ul>
      <li>
        <a class="active" href="/dashboard">
          <em class="fas fa-home"></em>
          <span>Dashboard</span>
        </a>
      </li>
      <li>
        <a href="/Messages">
          <em class="fas fa-envelope"></em>
          <span
            >Messages<span
              v-if="UnreadMessageCount > 0"
              class="badge badge-danger"
              >{{ UnreadMessageCount }}</span
            ></span
          >
        </a>
      </li>
      <li>
        <a href="/bookmark">
          <em class="fas fa-bookmark"></em>
          <span>Bookmark</span>
        </a>
      </li>
      <li>
        <a href="/meeting-notepad">
          <em class="fas fa-bookmark"></em>
          <span>Meeting Notepad</span>
        </a>
      </li>
      <li>
        <a class="" href="/meetingcalendar">
          <em class="fas fa-users"></em>
          <span>My Meeting Calendar</span>
        </a>
      </li>
    </ul>
    <div class="fixed-bottom">
      <span>Powered By</span>
      Zepoga LTD
      <!-- <a href="https://binaro.io/">
        <img src="https://binaro.io/assets/images/index/binaro-logo.png" class="img-fluid">
      </a> -->
    </div>
  </div>
</template>
<script>
import axios from "axios";

export default {
  name: "Sidebar",
  data: function() {
    return {
      UnreadMessageCount: 0,
      LoginId: localStorage.getItem("UserId")
    };
  },
  methods: {
    ConversationCount() {
      const app = this;
      axios
        .get(`attendee/Conversation/ConversationCount/${app.LoginId}`)
        .then(function(response) {
          app.UnreadMessageCount = response.data.Count;
        })
        .catch(function(e) {
          app.$toast.show(
            "Something went wrong",
            "Error",
            app.notificationSystem.options.failure
          );
        });
    }
  },
  created: function() {
    const app = this;
    app.ConversationCount();
  }
};
</script>
