<template>
    <div class="row">
                  <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Event Date</label>
                    <input
                      id="datepicker"
                      class="form-control"
                      placeholder="Event date*"
                      v-model="eventDate"
                      @change="itinenaryChange('eventDate')"
                    />
                    <span class="error" v-if="eventDateError">Please select event date</span>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Start time*</label>
                    <select class="select-search" v-model="starttime" @change="itinenaryChange('startTime')">
                      <option value="">Start time*</option>
                      <option value="00:00">00:00</option>
                      <option value="01:00">01:00</option>
                      <option value="02:00">02:00</option>
                      <option value="03:00">03:00</option>
                      <option value="04:00">04:00</option>
                      <option value="05:00">05:00</option>
                      <option value="06:00">06:00</option>
                      <option value="07:00">07:00</option>
                      <option value="08:00">08:00</option>
                      <option value="09:00">09:00</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                      <option value="15:00">15:00</option>
                      <option value="16:00">16:00</option>
                      <option value="17:00">17:00</option>
                      <option value="18:00">18:00</option>
                      <option value="19:00">19:00</option>
                      <option value="20:00">20:00</option>
                      <option value="21:00">21:00</option>
                      <option value="22:00">22:00</option>
                      <option value="23:00">23:00</option>
                    </select>
                    <span class="error" v-if="starttimeError">Please select start time</span>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>End time*</label>
                    <select class="select-search" v-model="endtime" @change="itinenaryChange('endTime')">
                      <option value="">End time*</option>
                      <option value="00:00">00:00</option>
                      <option value="01:00">01:00</option>
                      <option value="02:00">02:00</option>
                      <option value="03:00">03:00</option>
                      <option value="04:00">04:00</option>
                      <option value="05:00">05:00</option>
                      <option value="06:00">06:00</option>
                      <option value="07:00">07:00</option>
                      <option value="08:00">08:00</option>
                      <option value="09:00">09:00</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                      <option value="15:00">15:00</option>
                      <option value="16:00">16:00</option>
                      <option value="17:00">17:00</option>
                      <option value="18:00">18:00</option>
                      <option value="19:00">19:00</option>
                      <option value="20:00">20:00</option>
                      <option value="21:00">21:00</option>
                      <option value="22:00">22:00</option>
                      <option value="23:00">23:00</option>
                    </select>
                    <span class="error" v-if="endtimeError">Please select end time</span>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3"></div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <label>Description</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="event detail"
                      v-model="description"
                      @change="itinenaryChange('description')"
                    />
                    <span class="error" v-if="descriptionError">Please enter description</span>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Meeting slot duration*</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="00:00"
                      v-model="meetingSlot"
                      @change="itinenaryChange('meetingSlot')"
                    />
                    <span class="error" v-if="meetingSlotError">Please enter meeting slot</span>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Meeting interval duration*</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="00:00"
                      v-model="meetingInterval"
                      @change="itinenaryChange('meetingInterval')"
                    />
                    <span class="error" v-if="meetingIntervalError">Please enter meeting Interval</span>
                  </div>
                </div>
                 <div class="col-sm-6 col-md-4 col-lg-3">
                                    <div class="form-group">
                                        <a href="javascript:;" v-on:click="closeDialog()" class="delete">Delete</a>
                                    </div>
                  </div>
                </div>
</template>

<script>
export default {
  data: function () {
    return {
      eventDate: '',
      starttime: '',
      endtime: '',
      meetingSlot: '',
      meetingInterval: '',
      description: '',
      eventDateError: false,
      starttimeError: false,
      endtimeError: false,
      meetingSlotError: false,
      meetingIntervalError: false,
      descriptionError: false
    }
  },
  name: 'AddEventItinerary',
  props: ['method'],
  mounted() {
    this.$on('checkvalidation', this.checkvalidation)
  },
  methods: {
    closeDialog () {
      this.method()
    },
    OnChangeEventItinerary () {
      var data = {eventDate: this.eventDate, starttime: this.starttime, endtime: this.endtime, meetingSlot: this.meetingSlot, meetingInterval: this.meetingInterval, description: this.description}
      this.$emit('changeeventItinerary', data)
    },
    checkvalidation () {
      if (this.eventDate.trim() === '') {
        this.eventDateError = true
      }
      if (this.starttime.trim() === '') {
        this.starttimeError = true
      }
      if (this.endtime.trim() === '') {
        this.endtimeError = true
      }
      if (this.meetingSlot.trim() === '') {
        this.meetingSlotError = true
      }
      if (this.meetingInterval.trim() === '') {
        this.meetingIntervalError = true
      }
       if (this.description.trim() === '') {
        this.descriptionError = true
      }
      if (!this.meetingIntervalError && !this.meetingSlotError && !this.endtimeError && !this.starttimeError && !this.eventDateError && !this.descriptionError) {
          this.OnChangeEventItinerary()
      }
    }
  }
}
</script>
