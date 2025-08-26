<style>
body {
  background-image: none !important
    /* Replace 'your-image-url.jpg' with the actual path or URL of your image */
}
</style>
<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="f2f-main">
      <Sidebar />
      <div class="col-8 offset-3 banner">
        <div class="row">
          <div class="col-12" v-if="CoverImage === null || CoverImage == ''">
            <img class="img-fluid" :src="baseurl + '/CompanyCover/' + CoverImage" alt="">
          </div>
          <div >
                <img v-if="ProfileImage != null || ProfileImage != ''" :src="baseURL +'/Images/AttendeeProfile/'+ ProfileImage" class="rounded-circle" height="150" width="150"  alt="">
              </div>
        </div>
        <div class="f2f-main">
          <div class="f2f-record">
    <div class="row f2f-record-heading">
        <div class="col-12">{{EventName}}</div>
    </div>
    <div class="row f2f-content">
        <div class="col-2">Agent</div>
        <div class="col-4">{{AgentName}}</div>
        <div class="col-2">Date</div>
        <div class="col-4">{{EventDate}} / {{Time}}</div>
    </div>
    <div class="row f2f-content">
        <div class="col-2">Country</div>
        <div class="col-4">{{Country}}</div>
        <div class="col-2">City</div>
        <div class="col-4">{{City}}</div>
    </div>
    <div class="row f2f-content">
        <div class="col-2">Email</div>
        <div class="col-4">{{MeetingNotePad.email}}</div>
        <div class="col-2">Mobile</div>
        <div class="col-4">{{MeetingNotePad.mobile}}</div>
    </div>
    <div class="row f2f-content">
        <div class="col-2">Company</div>
        <div class="col-4">{{MeetingNotePad.company}}</div>
        <div class="col-2">Designation</div>
        <div class="col-4">{{MeetingNotePad.designation}}</div>
    </div>
</div>



          <div class="row">
            <div style="text-align:right">
              <a class="btn btn-custom" :href="'/AddMeetingNotepadDetail?MeetingNotepadId=' + MeetingNotepadId"
                style="width:150px;">Add</a>
            </div>
            <br />
            <table class="table table-striped table-bordered">
              <thead>
                <tr>
                  <th>
                    Date
                  </th>
                  <th>
                    Summary
                  </th>
                  <th>
                    Download
                  </th>
                  <th>
                    View
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="MeetingDetails != null && MeetingDetails.length > 0" v-for="item in MeetingDetails">
                  <td>
                    {{ item.dateStr }}
                  </td>
                  <td>
                    {{ item.summary }}
                  </td>
                  <td>
                    <a v-if="item.document != null" class="btn btn-custom"
                      @click="Download(item.id, item.document)">Download</a>
                  </td>
                  <td>
                    <a class="btn btn-custom"
                      :href="'/AddMeetingNotepadDetail?MeetingNotepadId=' + MeetingNotepadId + '&MeetingNotepadDetailId=' + item.id">View</a>
                  </td>
                </tr>
              </tbody>
            </table>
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
  components: { axios, Nav, VueSlickCarousel, VCalendar, Sidebar },
  data: function () {
    return {
      EnquryOptionOpen: false,
      Options: [{ id: 1, value: 'Payment Issue' }, { id: 2, value: 'Registration Issue' }, { id: 3, value: 'Having issue in booking  slot' }, { id: 4, value: 'Getting print for meeting' }, { id: 5, value: 'others' }],
      MeetingNotePad: {},
      Id: '',
      EventDate: '',
      Time: '',
      EventName: '',
      CoverImage: '',
      City: '',
      Country: '',
      AgentName: '',
      Mobile: '',
      Email: '',
      baseurl: axios.defaults.baseURL,
      MeetingNotepadId: 0,
      MeetingDetails: {},
      ProfileImage:'',
      baseURL: axios.defaults.baseURL,
    }
  },
  created() {
    const app = this;
    app.MeetingNotepadId = app.$route.query.id;
    app.GetMeetingDetails();
    axios.get('attendee/get/meetingnotepaddetail/' + app.MeetingNotepadId)
      .then(function (response) {
        app.MeetingNotePad = response.data.data
        app.Id = app.MeetingNotePad.id
        app.EventDate = app.MeetingNotePad.date
        app.Time = app.MeetingNotePad.time
        app.EventName = app.MeetingNotePad.eventName
        app.CoverImage = app.MeetingNotePad.coverImage
        app.City = app.MeetingNotePad.city
        app.Country = app.MeetingNotePad.country
        app.AgentName = app.MeetingNotePad.agentName
        app.Mobile = app.MeetingNotePad.Mobile;
        app.ProfileImage = app.MeetingNotePad.profileImage;
      })
      .catch()
  },
  methods: {
    SaveDetail() { },
    GetMeetingDetails() {
      const app = this;
      axios.get('attendee/MeetingNotepad/Get?MeetingNotepadId=' + app.MeetingNotepadId)
        .then(function (response) {
          app.MeetingDetails = response.data.data;
        });
    },
    Download(id, fileName) {
      const app = this;
      axios.get('attendee/MeetingNotepad/download?MeetingNotepadId=' + app.MeetingNotepadId + '&MeetingNotepadDetailId=' + id, { responseType: 'blob' })
        .then(function (response) {
          
          const blob = new Blob([response.data], { type: response.headers['content-type'] });

          // Create a link element to trigger the download
          const link = document.createElement('a');
          link.href = window.URL.createObjectURL(blob);

          // Replace 'your-file-name.txt' with the appropriate file name
          link.download = fileName.split('@@@@').pop();

          // Append the link to the document and trigger the click event
          document.body.appendChild(link);
          link.click();

          // Clean up
          document.body.removeChild(link);
        });
    },
  }
}
</script>
<style type="text/css">
.row.f2f-content>div {
  border: 1px solid;
}

.row.f2f-heading>div,
.f2f-discussion>div,
.row.f2f-remarks>div,
.row.f2f-followup-heading>div {
  border: 1px solid;
  padding: 0;
}

.f2f-record-heading>div,
.f2f-heading {
  border-top-right-radius: 15px;
  border: 1px solid #646464;
  background: #646464;
  padding-left: 15px !important;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.row.f2f-followup-heading+.row>div,
.row.f2f-followup-heading+.row>div>textarea {
  padding: 0;
  border: 1px solid #646464;
  border-radius: 0;
}

.col-6.offset-3.banner,
.col-6.offset-3.banner>.row>.col-12 {
  padding: 0;
}

.col-6.offset-3.banner>.row,
.f2f-record {
  margin-bottom: 16px;
}

.f2f-followup label {
  display: block;
  text-align: center;
  margin: 0;
  border: 1px solid #646464;
}

.no-lb {
  border-left: 0 !important;
}

.no-rb {
  border-right: 0 !important;
}
</style>
