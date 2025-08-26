<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-content-main">
            <div class="col-sm-12">
              <div class="card">
                <div class="body">
                  <br />
                  <div class="col-sm-12">
                    <div class="row">
                      <div class="col-sm-4">
                        <select class="form-control" disabled :id="event_id" v-if="data != null">
                          <option v-for="item in data" :value="item.event_id">{{item.event_name}}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div class="clearfix">
                  </div>
                  <div class="col-sm-12">
                    <ul v-if="GetAllUserData != null && GetAllUserData.length>0">
                      <br />
                      <h6 class="alert alert-danger">Please block off dates and time slots you do not wish to receive a F2F meeting invite.</h6>
                      <li v-for="item in unique_date">
                        {{item.split('T')[0]}}
                        <ul v-if="GetAllUserData.filter(ee=>ee.date == item) !=null">
                          <li style="color:darkgray" v-for="d in GetAllUserData.filter(ee=>ee.date == item)">
                            <input :checked="d.isBooked" :class="checkbox" type="checkbox" :data-model="JSON.stringify(d)" /> {{d.slot}}
                          </li>
                        </ul>
                      </li>
                      <button type="button" @click="Create" class="btn btn-xs btn-danger">Submit</button>
                    </ul>
                  </div>
                  <br />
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
  import axios from 'axios'
  export default {
    components: { Nav, Sidebar },
    name: 'Slots',
    data: function () {
      return {
        Common: Common,
        LoginId: localStorage.getItem('UserId'),
        Id: 0,
        data: [],
        btn_id: Common.Random(),
        event_id: Common.Random(),
        unique_date: [],
        GetAllUserData: [],
        checkbox: Common.Random(),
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
      }
    },
    methods: {
      GetUserEvent() {
        const app = this;
        axios.get(`attendee/get/GetUserEvent/${app.LoginId}`)
          .then(function (response) {
            app.data = response.data.GetCompleteEventDetails
            setTimeout(function () {
              app.GetUserSlots();
            }, 1000)
          })
          .catch(function (e) {
            app.$toast.show('Something went wrong', 'Error', app.notificationSystem.options.failure)
          })
      },
      GetUserSlots() {
        const app = this;
        const event_id = $(`#${app.event_id}`);
        if (Common.IsNumber(event_id.val()) < 1) {
          return false;
        }
        axios.get(`attendee/UserSlots/GetAll?user_id=${app.LoginId}&event_id=${event_id.val()}`)
          .then(function (response) {
            app.GetAllUserData = response.data.GetAll;
            const uniqueDate = new Set();
            for (const value of app.GetAllUserData) {
              uniqueDate.add(value.date);
            }
            app.unique_date = uniqueDate;
          })
          .catch(function (e) {
            app.$toast.show('Something went wrong', 'Error', app.notificationSystem.options.failure)
          })
      },
      Create() {
        const app = this;
        const event_id = $(`#${app.event_id}`);
        const checkbox = $(`.${app.checkbox}`);
        if (checkbox.length > 0) {
          let param = new Array();
          checkbox.each(function () {
            const a = $(this);
            if (a.prop('checked')) {
              const model = a.data('model');
              const b = {
                Id: 0,
                UserId: app.LoginId,
                EventId: event_id.val(),
                Date: model.date,
                Slot: model.slot
              };
              param.push(b)
            }
          });
          let config = { headers: { 'Content-Type': 'multipart/form-data' } }
          let formdata = new FormData()
          formdata.append('user_id', app.LoginId)
          formdata.append('event_id', event_id.val())
          formdata.append('data', JSON.stringify(param))
          axios.post(`attendee/UserSlots/Create`, formdata, config)
            .then(function (response) {
              app.$toast.show('Timeslots are successfully added.', 'Success', app.notificationSystem.options.success)
            })
            .catch(function (e) {
              app.$toast.show('Something went wrong', 'Error', app.notificationSystem.options.failure)
            })
        }
      },
    },
    created() {
      const app = this;
      app.GetUserEvent();
    },
  }
</script>
