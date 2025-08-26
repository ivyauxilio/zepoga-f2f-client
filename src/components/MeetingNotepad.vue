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
      <div class="f2f-content-wrapper">
        <div class="col">
          <div class="meeting-notepad-top meeting-notepad">
            <div class="searchBox sticky-top">
              <form class="formBox">
                <div class="row">
                  <div class="col-sm-6 col-md-4 col-lg-2">
                    <h4>Search Meeting Notepad</h4>
                  </div>
                  <div class="col-sm-6 col-md-4 col-lg-2">
                    <div class="form-group">
                      <input type="text" class="form-control" placeholder="Name">
                    </div>
                  </div>
                  <div class="col-sm-6 col-md-4 col-lg-2">
                    <div class="form-group">
                      <input type="text" class="form-control" placeholder="Company">
                    </div>
                  </div>
                  <div class="col-sm-6 col-md-4 col-lg-2">
                    <div class="form-group">
                      <input type="text" class="form-control" placeholder="Meeting With">
                    </div>
                  </div>
                  <div class="col-sm-12 col-md-4 col-lg-1">
                    <div class="form-group">
                      <input type="button" class="btn btn-primary" name="" style="padding: 8px 27px 11px 30px" value="Search" placeholder="Search">
                    </div>
                  </div>
                  <div class="col-sm-12 col-md-12 col-lg-1">
                    <div class="form-group">
                      <input type="button" class="btn btn-success" v-if="!IsHideButton" name="" style="padding: 8px 27px 11px 30px" value="Download" @click="MeetingNotePadDownload(0)">
                    </div>
                  </div>
                  <div class="col-sm-12 col-md-12 col-lg-1">
                    <div class="form-group">
                      <input type="button" class="btn btn-success" v-if="!IsHideButton" name="" style="padding: 8px 27px 11px 30px; margin: 0 0px 0 6px " @click="DownloadAllNotepads" value="Download All">
                    </div>
                  </div>

                  <div class="col-sm-12 col-md-12 col-lg-12">
                    <div class="collapse" id="collapseExample">
                      <div class="card card-body">
                        <div class="row">
                          <div class="col-sm-6 col-md-4 col-lg-4">
                            <div class="form-group">
                              <input type="text" class="form-control" placeholder="Specialization">
                            </div>
                          </div>
                          <div class="col-sm-6 col-md-4 col-lg-4">
                            <div class="form-group">
                              <select class="select-search">
                                <option value="">Status</option>
                                <option value="">Active</option>
                                <option value="">InActive</option>
                              </select>
                            </div>
                          </div>
                          <div class="col-sm-6 col-md-4 col-lg-4">
                            <div class="form-group">
                              <select class="select-search">
                                <option value="">Payment</option>
                                <option value="">Paid</option>
                                <option value="">Pending</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div v-for="notepad in MeetingNotePad" :key="notepad.id" class="bookmark meeting-notepad">
            <div class="row bookmark-contnet">
              <div class="col-lg-1 col-md-2 col-sm-4">
                <img class="img-fluid" alt="img" :src="baseURL + '/Images/AttendeeProfile/' + notepad.logo">
              </div>
              <div class="col-lg-4 col-md-4 col-sm-8">
                <h3><strong>{{notepad.title}}</strong></h3>
                <div>
                  <p><strong>Meeting With</strong></p>
                  <p>{{notepad.meetingWith}}</p>
                </div>
              </div>
              <div class="col-lg-2 col-md-4 col-sm-8">
                <h3><strong></strong></h3>
                <div>
                  <p><strong>Meeting Date</strong></p>
                  <p>{{notepad.meetingDate}}</p>
                </div>
              </div>
              <div class="col-lg-3 col-md-6 col-sm-9">
                <h3><strong></strong></h3>
                <div>
                  <p><strong>Meeting Time</strong></p>
                  <p>{{notepad.slot}}</p>
                </div>
              </div>
            </div>
            <div class="row" style="background-color:white;">
              <div class="col-lg-3 col-md-4 col-sm-8" style="margin-left: 10%;">
                <div class="bookmark-remove">
                  <a :href="'/meetingnotepaddetail?id=' + notepad.id" class="btn btn-outline-primary">Notepad</a>
                </div>
              </div>
              <div class="col-lg-3 col-md-4 col-sm-8">
                <div class="bookmark-remove">
                  <a href="#" @click="MeetingNotePadDownload(notepad.id)" class="btn btn-outline-primary">Download</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <vue-html2pdf :html-to-pdf-options="htmlToPdfOptions"
                  :manual-pagination="true"
                  ref="html2Pdf">
      <section slot="pdf-content">
        <html lang="en">
        <head>
          <!-- Required meta tags -->
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
          <!-- Bootstrap CSS -->
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.1.3/dist/css/bootstrap.min.css" integrity="sha384-MCw98/SFnGE8fJT3GXwEOngsV7Zt27NXFoaoApmYm81iuXoPkFOJwJ8ERdknLPMO" crossorigin="anonymous">
          <title>FIBS Notepad</title>
        </head>
        <body>
          <div class="col-7 offset-3 banner">
            <div class="row">
              <div class="col-12">
                <img class="img-fluid" :src="baseURL +'/CompanyCover/'+ CoverImage" alt="">
              </div>
            </div>
            <div class="row f2f-main">
              <div class="f2f-record" v-if="IsDisplayDetail">
                <div class="row f2f-record-heading">
                  <div class="col-8">{{EventName}}</div>
                </div>
                <div class="row f2f-content">
                  <div class="col-3">Agent</div>
                  <div class="col-9">
                    {{AgentName}}
                  </div>
                </div>

                <div class="row f2f-content">
                  <div class="col-3">Date</div>
                  <div class="col-9">
                    {{EventDate}} - {{Time}}
                  </div>
                </div>
                <div class="row f2f-content">
                  <div class="col-3">City</div>
                  <div class="col-9">
                    {{City}}
                  </div>
                </div>

                <div class="row f2f-content">
                  <div class="col-3">Country</div>
                  <div class="col-9">
                    {{Country}}
                  </div>
                </div>
              </div>
              <div class="row f2f-discussion">
                <div class="col-4 f2f-heading">Discussion</div>
                <div class="col-12 form-group">
                  <textarea class="form-control" id="f2f-discussion-input" rows="7"></textarea>
                  <!-- Dynamic code here -->
                </div>
              </div>
              <div class="row f2f-remarks">
                <div class="col-4 f2f-heading">Remarks</div>
                <div class="col-12 form-group">
                  <textarea class="form-control" id="f2f-remarks-input" rows="7"></textarea>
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
                    <textarea class="form-control no-rb" id="f2f-followup-input" rows="7"></textarea>
                    <!-- Dynamic code here -->
                  </div>
                  <div class="col-6 form-group">
                    <label for="f2f-followup-agent" class="no-lb">Agent follow up</label>
                    <textarea class="form-control no-lb" id="f2f-followup-agent-input" rows="7"></textarea>
                    <!-- Dynamic code here -->
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Optional JavaScript -->
          <!-- jQuery first, then Popper.js, then Bootstrap JS -->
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
  import VueSlickCarousel from 'vue-slick-carousel'
  import Sidebar from '../components/Layouts/Sidebar'
  import 'vue-slick-carousel/dist/vue-slick-carousel.css'
  import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
  import VCalendar from 'v-calendar/lib/components/calendar.umd'
  import VueHtml2pdf from 'vue-html2pdf'
  export default {
    components: { VueHtml2pdf, axios, Nav, VueSlickCarousel, VCalendar, Sidebar },
    data: function () {
      return {
        IsHideButton: false,
        EnquryOptionOpen: false,
        Options: [{ id: 1, value: 'Payment Issue' }, { id: 2, value: 'Registration Issue' }, { id: 3, value: 'Having issue in booking  slot' }, { id: 4, value: 'Getting print for meeting' }, { id: 5, value: 'others' }],
        MeetingNotePad: [],
        baseURL: '',
        htmlToPdfOptions: {
          margin: [0, 0, 0, 0],
          filename: 'Meeting notepad.pdf',
          html2canvas: {
            dpi: 200,
            scale: 4,
            letterRendering: true,
            useCORS: true
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        },
        Id: '',
        EventDate: '',
        Time: '',
        EventName: '',
        CoverImage: '',
        City: '',
        Country: '',
        AgentName: '',
        MeetingNotePadDetailind: '',
        IsDisplayDetail: true
      }
    },
    created() {
      let app = this
      axios.get('attendee/get/meetingnotepad')
        .then(function (response) {
          app.MeetingNotePad = response.data.data
          app.baseURL = axios.defaults.baseURL
        })
        .catch()
    },
    methods: {
      MeetingNotePadDetail(Id) {
        localStorage.setItem('MeetingNotepadId', Id)
        this.$router.push({ name: 'meetingnotepaddetail' })
      },
      MeetingNotePadDownload(Id) {
        var app = this
        if (Id == 0) {
          app.IsDisplayDetail = false;
          setTimeout(function () {
            app.IsHideButton = !app.IsHideButton;
            app.$refs.html2Pdf.generatePdf();
            setTimeout(function () {
              app.IsHideButton = !app.IsHideButton;
            }, 5000);

          }, 1000);
          return;
        }
        app.IsDisplayDetail = true;
        axios.get('attendee/get/meetingnotepaddetail/' + Id)
          .then(function (response) {
            app.MeetingNotePadDetailind = response.data.data
            app.Id = app.MeetingNotePadDetailind.id
            app.EventDate = app.MeetingNotePadDetailind.date
            app.Time = app.MeetingNotePadDetailind.time
            app.EventName = app.MeetingNotePadDetailind.eventName
            app.CoverImage = app.MeetingNotePadDetailind.coverImage
            app.City = app.MeetingNotePadDetailind.city
            app.Country = app.MeetingNotePadDetailind.country
            app.AgentName = app.MeetingNotePadDetailind.agentName
            app.$refs.html2Pdf.generatePdf()
          })
          .catch()
      },
      MeetingNotePadUpload() {
        const app = this;
        app.IsHideButton = !app.IsHideButton;
        app.$refs.file.click();
        setTimeout(function () {
          app.IsHideButton = !app.IsHideButton;
        },5000)
      },
      DownloadAllNotepads() {
        const app = this;
        let seconds = 500;
        if (app.MeetingNotePad != null && app.MeetingNotePad.length > 0) {
          app.IsHideButton = !app.IsHideButton;
          for (let i = 0; i < app.MeetingNotePad.length; i++) {
            setTimeout(function () {
              app.MeetingNotePadDownload(app.MeetingNotePad[i].id);
            }, seconds);
            seconds = seconds + 500;
          }
          setTimeout(function () {
            app.IsHideButton = !app.IsHideButton;
          }, seconds);
        }
      },
    }
  }
</script>
<!-- <script src="https://code.jquery.com/jquery-3.3.1.slim.min.js" integrity="sha384-q8i/X+965DzO0rT7abK41JStQIAqVgRVzpbzo5smXKp4YfRvH+8abtTE1Pi6jizo" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/popper.js@1.14.3/dist/umd/popper.min.js" integrity="sha384-ZMP7rVo3mIykV+2+9J3UJ46jBk0WLaUAdn689aCwoqbBJiSnjAK/l8WvCWPIPm49" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.1.3/dist/js/bootstrap.min.js" integrity="sha384-ChfqqxuZUCnJSK3+MXmPNIyE6ZbWh2IMqE241rYiqJxyMiZ6OW/JmZQ5stwEULTy" crossorigin="anonymous"></script> -->
<style type="text/css">
  .row.f2f-content > div {
    border: 1px solid #646464;
  }

  .row.f2f-heading > div, .f2f-discussion > div, .row.f2f-remarks > div, .row.f2f-followup-heading > div {
    border: 1px solid #646464;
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
