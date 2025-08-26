<style>

  body {
    background-image: none !important /* Replace 'your-image-url.jpg' with the actual path or URL of your image */
  }
</style>
<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="f2f-main">
      <Sidebar />
      <div class="col-8 offset-3 banner">
        <div class="row">
          <div class="col-12">
            <img class="img-fluid" v-if="CoverImage != null || CoverImage != ''"  :src="baseurl +'/CompanyCover/'+ CoverImage" alt="">
          </div>
          <div  class="col-12">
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
          <form :id="formId">
            <div class="row f2f-discussion">
              <div class="col-4 f2f-heading">Summary</div>
              <div class="col-12 form-group">
                <input class="form-control validate" data-is-required="true" data-name="Summary" type="text" v-model="summary" rows="2" />
                <!-- Dynamic code here -->
              </div>
            </div>
            <div class="row f2f-discussion">
              <div class="col-4 f2f-heading">Discussion</div>
              <div class="col-12 form-group">
                <textarea class="form-control" v-model="discussion" id="f2f-discussion-input" rows="7"></textarea>
                <!-- Dynamic code here -->
              </div>
            </div>
            <div class="row f2f-remarks">
              <div class="col-4 f2f-heading">Remarks</div>
              <div class="col-12 form-group">
                <textarea class="form-control" v-model="remarks" id="f2f-remarks-input" rows="7"></textarea>
                <!-- Dynamic code here -->
              </div>
            </div>
            <div class="f2f-followup">
              <div class="row f2f-followup-heading">
                <div class="col-4 f2f-heading">Follow up</div>
              </div>
              <div class="row">
                <div class="col-6 form-group">
                  <label for="f2f-followup" class="no-rb">Follow up</label>
                  <textarea class="form-control no-rb" v-model="followUp" id="f2f-followup-input" rows="7"></textarea>
                  <!-- Dynamic code here -->
                </div>
                <div class="col-6 form-group">
                  <label for="f2f-followup-agent" class="no-lb">Agent follow up</label>
                  <textarea class="form-control no-lb" v-model="agentFollowUp" id="f2f-followup-agent-input" rows="7"></textarea>
                  <!-- Dynamic code here -->
                </div>
              </div>
            </div>
            <div class="f2f-followup">
              <div class="col-4 f2f-heading">Upload</div>
              <div class="col-12 form-group">
                <input type="file" id="fileUpload" data-max-file-size="5000" data-allow-extension="pdf,png,jpg" class="cls-file-upload validate">
              </div>
            </div>
          </form>
          <div class="row">
            <div class="col-2">
              <button @click="SaveDetail()" v-if="IsEnabled" class="btn btn-custom">Save</button>
            </div>
            <div class="col-4">
              <button v-if="IsFakeDataAllow" @click="SampleData()" style="display:block" class="btn btn-custom">Generate Data</button>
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
        baseurl: axios.defaults.baseURL,
        MeetingNotepadId: 0,
        MeetingNotepadDetailId: 0,
        agentFollowUp: '',
        followUp: '',
        remarks: '',
        discussion: '',
        Common: Common,
        formId: Common.Random(),
        summary: '',
        IsFakeDataAllow: SiteConstant.IsFakeDataAllow,
        ApiUrk: '',
        IsEnabled: true
        , notificationSystem: {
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
        ProfileImage:'',
      baseURL: axios.defaults.baseURL,

      }
    },
    created() {
      const app = this
      app.MeetingNotepadId = Common.IsNumber(app.$route.query.MeetingNotepadId);
      app.MeetingNotepadDetailId = Common.IsNumber(app.$route.query.MeetingNotepadDetailId);

      if (app.MeetingNotepadId == 0) {
        location.href = "/";
        return;
      }

      if (app.MeetingNotepadDetailId > 0) {
        app.GetDetail();
      }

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
          app.AgentName = app.MeetingNotePad.agentName;
          app.ProfileImage = app.MeetingNotePad.profileImage;
        })
        .catch(function (error) {
        });
    },
    methods: {
      SampleData() {
        const app = this;
        app.summary = Common.generateRandomParagraph(Common.GetRandomNumber(1, 5));
        app.discussion = Common.generateRandomParagraph(Common.GetRandomNumber(1, 5));;
        app.followUp = Common.generateRandomParagraph(Common.GetRandomNumber(1, 5));;
        app.remarks = Common.generateRandomParagraph(Common.GetRandomNumber(1, 5));;
        app.agentFollowUp = Common.generateRandomParagraph(Common.GetRandomNumber(1, 5));;
      },
      SaveDetail() {
        const app = this;
        const fileUpload = $('#fileUpload');
        let config = { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        let formId = $('#' + app.formId);

        let formData = new FormData()
        formData.append('Discussion', app.discussion);
        formData.append('FollowUp', app.followUp);
        formData.append('Remarks', app.remarks);
        formData.append('AgentFollowUp', app.agentFollowUp);
        formData.append('Summary', app.summary);
        formData.append('File', fileUpload.data('file-name'));
        formData.append('FileData', fileUpload.data('file-data'));
        formData.append('MeetingNotepadId', parseInt(app.MeetingNotepadId));
        const result = Common.IsValid(formId);
        if (!result.status) {
          app.$toast.show('Before submit form, Please resolve all errors. ', 'Error', app.notificationSystem.options.failure)
          return false;
        }
        app.IsEnabled = false;
        axios.post(axios.defaults.baseURL + '/attendee/MeetingNotepad/Add', formData, config)
          .then(function (response) {
            app.$toast.show('Success. ', 'Success', app.notificationSystem.options.success)
            setTimeout(function () {
              window.location.href = '/meetingnotepaddetail?id=' + app.MeetingNotepadId;
            }, 2000)
          }).
          catch(function (error) {
            app.IsEnabled = true;
            app.$toast.show('Before submit form, Please resolve all errors. ', 'Error', app.notificationSystem.options.failure)
          });

      },
      GetDetail() {
        const app = this;
        const url = 'attendee/MeetingNotepad/Get?MeetingNotepadId=' + app.MeetingNotepadId + '&MeetingNotepadDetailId=' + app.MeetingNotepadDetailId;
        axios.get(url)
          .then(function (response) {
            const data = response.data.data[0];
            if (data == null) {
              return;
            }
            app.IsEnabled = false;
            app.summary = data.summary;
            app.discussion = data.discussion;
            app.remarks = data.remarks;
            app.followUp = data.followUp;
            app.agentFollowUp = data.agentFollowUp;
            console.log(response.data.data);
          });
      }
    }
  }
</script>
<style type="text/css">
  .row.f2f-content > div {
    border: 1px solid;
  }

  .row.f2f-heading > div, .f2f-discussion > div, .row.f2f-remarks > div, .row.f2f-followup-heading > div {
    border: 1px solid;
    padding: 0;
  }

  .f2f-record-heading > div, .f2f-heading {
    border-top-right-radius: 15px;
    border: 1px solid #646464;
    background: #646464;
    padding-left: 15px !important;
    font-size: 18px;
    font-weight: 600;
    color: #fff;
  }

  .row.f2f-followup-heading + .row > div, .row.f2f-followup-heading + .row > div > textarea {
    padding: 0;
    border: 1px solid #646464;
    border-radius: 0;
  }

  .col-6.offset-3.banner, .col-6.offset-3.banner > .row > .col-12 {
    padding: 0;
  }

    .col-6.offset-3.banner > .row, .f2f-record {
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
