<template>
  <div class="f2f-wrapper">
    <Nav/>
    <div class="f2f-main">
        <Sidebar/>
      <div class="f2f-content-wrapper">
        <div class="f2f-page-bar">
          <ul class="breadcrumb">
            <li class="breadcrumb-item"><a href="javascript:;">Events </a></li>
            <li class="breadcrumb-item">Add Event</li>
          </ul>
        </div>
        <div class="f2f-content-main">
          <div class="coverBox">
            <div class="banner-img">
              <img
                class="img-fluid"
                src="static/images/banner-img.jpg"
                alt=""
              />
            </div>
            <div class="add-logo">
              <figure>
                <img
                  class="img-fluid"
                  src="static/images/dummy-img.png"
                  alt=""
                />
              </figure>
              <div class="custom-file">
                <input
                  ref="file"
                  type="file"
                  class="custom-file-input"
                  id="inputGroupFile01"
                  v-on:change="onEventLogoChange"
                />
                <label class="custom-file-label" for="inputGroupFile01"
                  >Add Logo</label
                >
              </div>
            </div>
            <div class="add-cover">
              <div class="custom-file">
                <input
                  type="file"
                  ref="file"
                  class="custom-file-input"
                  id="inputGroupFile0"
                  v-on:change="onEventCoverChange"
                />
                <label class="custom-file-label" for="inputGroupFile0"
                  >Add Cover</label
                >
              </div>
            </div>
          </div>
          <div class="add-event-form">
            <form class="formBox">
              <div class="row">
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Event title*</label>
                    <input
                      v-model="title"
                      type="text"
                      class="form-control"
                      placeholder="Event title*"
                    />
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Event series</label>
                    <select class="select-search" v-model="eventseriesid">
                      <option disabled value="">Event series</option>
                      <option
                        v-for="eventserie in eventseries"
                        :key="eventserie.value"
                        v-bind:value="eventserie.value"
                      >
                        {{ eventserie.text }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Address line 1*</label>
                    <input
                      v-model="addresslineone"
                      type="text"
                      class="form-control"
                      placeholder="Address line 1*"
                    />
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Address line 2*</label>
                    <input
                      v-model="addresslinetwo"
                      type="text"
                      class="form-control"
                      placeholder="Address line 2*"
                    />
                  </div>
                </div>
                 <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Country</label>
                    <select class="select-search" v-model="country" @change="OnChangeCountry()">
                      <option disabled value="">Country*</option>
                      <option
                        v-for="country in countries"
                        :key="country.value"
                        v-bind:value="country.value"
                      >
                        {{ country.text }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>State*</label>
                    <select class="select-search" v-model="state" @change="OnChangeState()">
                      <option disabled value="">State*</option>
                      <option
                        v-for="state in states"
                        :key="state.value"
                        v-bind:value="state.value"
                      >
                        {{ state.text }}
                      </option>
                    </select>
                  </div>
                </div>
               <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>City*</label>
                    <select class="select-search" v-model="city">
                      <option disabled value="">City*</option>
                      <option
                        v-for="city in cities"
                        :key="city.value"
                        v-bind:value="city.value"
                      >
                        {{ city.text }}
                      </option>
                    </select>
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Zip/postal code*</label>
                    <input
                      v-model="zipcode"
                      type="text"
                      class="form-control"
                      placeholder="Zip/postal code*"
                    />
                  </div>
                </div>
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <label>Event Budget</label>
                    <input
                      v-model="eventbudget"
                      type="text"
                      class="form-control"
                      placeholder="Event Budget"
                    />
                  </div>
                </div>
                <div class="col-sm-6 col-md-8 col-lg-9">
                  <div class="form-group">
                    <label>Event description*</label>
                    <input
                      v-model="eventdescription"
                      type="text"
                      class="form-control"
                      placeholder="Event description*"
                    />
                  </div>
                </div>
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <label>Event Type</label>
                    <div class="form-check form-check-inline">
                      <input
                        class="form-check-input"
                        type="radio"
                        checked=""
                        name="inlineRadioOptions"
                        id="inlineRadio1"
                        value="1"
                        v-model="singleormultiday"
                         v-on:click="addItinerarySingle()"
                      />
                      <label class="form-check-label" for="inlineRadio1"
                        >Single day event</label
                      >
                    </div>
                    <div class="form-check form-check-inline">
                      <input
                        class="form-check-input"
                        type="radio"
                        name="inlineRadioOptions"
                        id="inlineRadio2"
                        value="0"
                        v-model="singleormultiday"
                        v-on:click="addItinerary()"
                      />
                      <label class="form-check-label" for="inlineRadio2"
                        >Multi day event</label
                      >
                      <div class="form-check" v-if="itinerarycount > 0">
                      <a href="javascript:;" v-if="singleormultiday === '0'" v-on:click="addItinerary()" class="delete">Add</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="row">
                <div v-if="singleormultiday === '1'" class="col-sm-6 col-md-4 col-lg-4">
                   <div class="form-group">
                    <label>Event Date*</label>
                    <input
                      id="datepicker"
                      class="form-control"
                      placeholder="Event date*"
                      v-model="eventDate"
                      @change="itinenaryChangeSingle('eventDate')"
                    />
                    <span class="error" v-if="eventDateError">Please select event date</span>
                  </div>
                </div>
                <div v-bind:key="itinerary" v-for="itinerary in itinerarycount">
                <AddEventItineraryVue  v-if="singleormultiday === '0'" ref="eventItinerary" :method="deleteItinerary" @changeeventItinerary="OnChangeEventItinerary" />
                <AddEventItinerarySingleVue  v-if="singleormultiday === '1'" ref="eventItinerarySingle" :method="deleteItinerarySingle" @changeeventItinerarySingle="OnChangeEventItinerarySingle" />
                </div>
              </div>
              </div>
               <div v-bind:key="count" v-for="count in sponsorcount">
                <AddEventSponsorVue ref="eventSponsors" :method="deleteSponsor" @changeSponsorLogo="changeSponsorLogo" @changeSponsorName="changeSponsorName" @changeSponsorUrl="changeSponsorUrl"/>
                </div>
              <div class="row">
                <div class="col-sm-6 col-md-4 col-lg-3">
                  <div class="form-group">
                    <a href="javascript:;" v-on:click="addSponsor()" class="add">Add Sponsor</a>
                  </div>
                </div>
              </div>
              <div class="row">
                <div class="col-sm-12 col-md-12 col-lg-12">
                  <div class="form-group">
                    <button class="btn btn-custom" v-on:click="handleSubmit">Next</button>
                  </div>
                </div>
              </div>
            </form>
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
import AddEventSponsorVue from '../components/Layouts/AddEventSponsor'
import AddEventItineraryVue from '../components/Layouts/AddEventItinerary'
import AddEventItinerarySingleVue from '../components/Layouts/AddEventItinerarySingle'
import Sidebar from '../components/Layouts/Sidebar'
import Nav from '../components/Layouts/Nav'
export default {
  name: 'AddEvent',
  components: {AddEventItinerarySingleVue, AddEventItineraryVue, AddEventSponsorVue, Nav, Sidebar},
  data: function () {
    return {
      sponsorcount: 0,
      itinerarycount: 0,
      isSubmit: false,
      eventsponsors: [],
      eventDate: '',
      eventDateError: false,
      states: [],
      countries: [],
      cities: [],
      eventseries: [],
      eventseriesid: '',
      state: '',
      country: '',
      city: '',
      eventCover: '',
      eventLogo: '',
      title: '',
      addresslineone: '',
      addresslinetwo: '',
      zipcode: '',
      eventbudget: '',
      eventdescription: '',
      singleormultiday: '',
      listeventitinerary: [],
      eventitinerary: {
        eventDate: '',
        starttime: '',
        endtime: '',
        meetingSlot: '',
        meetingInterval: '',
        description: ''
      },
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
      }
    }
  },
  created: function () {
    this.getCountries()
    this.getEventSeries()
  },
  methods: {
    getEventSeries () {
      axios
        .get(axios.defaults.baseURL + '/attendee/get/eventseries')
        .then(
          function (response) {
            this.eventseries = response.data.data
            return true
          }.bind(this)
        )
        .catch(function (e) {
          console.log(e)
          return false
        })
    },
    getCountries () {
      axios
        .get(axios.defaults.baseURL + '/attendee/get/country')
        .then(
          function (response) {
            this.countries = response.data.data
            return true
          }.bind(this)
        )
        .catch(function (e) {
          console.log(e)
          return false
        })
    },
    OnChangeCountry () {
      this.getStates(this.country)
    },
    getStates (id) {
      axios
        .get(axios.defaults.baseURL + '/attendee/get/state/' + id)
        .then(
          function (response) {
            this.states = response.data.data
            return true
          }.bind(this)
        )
        .catch(function (e) {
          console.log(e)
          return false
        })
    },
    OnChangeState () {
      this.getCities(this.state)
    },
    getCities (id) {
      axios
        .get(axios.defaults.baseURL + '/attendee/get/city/' + id)
        .then(
          function (response) {
            this.cities = response.data.data
            return true
          }.bind(this)
        )
        .catch(function (e) {
          console.log(e)
          return false
        })
    },
    addSponsor () {
      this.sponsorcount++
    },
    addItinerary () {
      if (this.listeventitinerary.length === this.itinerarycount) {
        this.itinerarycount++
      } else {
        this.$refs[`eventItinerary`][this.listeventitinerary.length].checkvalidation()
      }
    },
    addItinerarySingle () {
      if (this.listeventitinerary.length === this.itinerarycount) {
        this.itinerarycount++
      } else {
        this.$refs[`eventItinerarySingle`][this.listeventitinerary.length].checkvalidationsingle()
      }
    },
    OnChangeEventItinerary (e) {
      var eventDate = e.eventDate
      var starttime = e.starttime
      var endtime = e.endtime
      var meetingSlot = e.meetingSlot
      var meetingInterval = e.meetingInterval
      var description = e.description
      var data = {eventDate: eventDate, starttime: starttime, endtime: endtime, meetingSlot: meetingSlot, meetingInterval: meetingInterval, description: description}
      this.listeventitinerary.push(data)
      if (!this.isSubmit) {
        this.itinerarycount++
      }
    },
    OnChangeEventItinerarySingle (e) {
      var eventDate = this.eventDate
      var starttime = e.starttime
      var endtime = e.endtime
      var meetingSlot = e.meetingSlot
      var meetingInterval = e.meetingInterval
      var description = e.description
      var data = {eventDate: eventDate, starttime: starttime, endtime: endtime, meetingSlot: meetingSlot, meetingInterval: meetingInterval, description: description}
      this.listeventitinerary.push(data)
    },
    deleteSponsor () {
      this.sponsorcount--
    },
    deleteItinerary () {
      this.itinerarycount--
    },
    deleteItinerarySingle () {
      this.itinerarycount--
    },
    onEventLogoChange (e) {
      console.log(e.target.files[0])
      this.eventLogo = e.target.files[0]
    },
    onEventCoverChange (e) {
      this.eventCover = e.target.files[0]
      console.log(this.eventCover)
    },
    changeSponsorName (e) {
      this.eventsponsors.SponsorName = e
    },
    changeSponsorLogo (e) {
      this.eventsponsors.SponsorLogo = e
    },
    changeSponsorUrl (e) {
      this.eventsponsors.SponsorUrl = e
    },
    itinenaryChange (Type) {
      if (Type === 'eventDate') {
          if (this.eventDate !== '') {
            this.eventDateError = false
          }
      }
    },
    async handleSubmit (e) {
      let localUser = JSON.parse(localStorage.getItem('user'))
      let loggedInUser = localUser.id
      this.isSubmit = true
      e.preventDefault()
      let app = this
      if (this.$refs.eventSponsors === undefined) {
        app.$toast.show('Please Enter At Least One Sponsor', 'Error', app.notificationSystem.options.failure)
        return false
      }
      if (this.listeventitinerary.length !== this.itinerarycount) {
        if (this.singleormultiday === '0') {
          this.$refs[`eventItinerary`][this.listeventitinerary.length].checkvalidation()
        } else {
          this.$refs[`eventItinerarySingle`][this.listeventitinerary.length].checkvalidationsingle()
        }
      }
      let config = { headers: { 'Content-Type': 'multipart/form-data' } }
      let formData = new FormData()
      formData.append('Title', app.title)
      formData.append('EventSeriesId', app.eventseriesid)
      formData.append('AddressOne', app.addresslineone)
      formData.append('AddressTwo', app.addresslinetwo)
      formData.append('CityId', app.city)
      formData.append('StateId', app.state)
      formData.append('CountryId', this.country)
      formData.append('ZipOrPostalcode', app.zipcode)
      formData.append('Budget', app.eventbudget)
      formData.append('Description', app.eventdescription)
      formData.append('SingleOrMultiDay', app.singleormultiday)
      formData.append('LogoFile', app.eventLogo)
      formData.append('CoverFile', app.eventCover)
      for (var i = 0; i < this.$refs.eventSponsors.length; i++) {
        formData.append('Sponsor[' + i + '].SponsorName', this.$refs.eventSponsors[i].SponsorName)
        formData.append('Sponsor[' + i + '].SponsorUrl', this.$refs.eventSponsors[i].SponsorUrl)
        formData.append('Sponsor[' + i + '].LogoFile', this.$refs.eventSponsors[i].SponsorLogo)
      }
      var a = 0
      app.listeventitinerary.forEach(element => {
        formData.append('Itinerary[' + a + '].EventDate', element.eventDate)
        formData.append('Itinerary[' + a + '].Start', element.starttime)
        formData.append('Itinerary[' + a + '].End', element.endtime)
        formData.append('Itinerary[' + a + '].MeetingSlot', element.meetingSlot)
        formData.append('Itinerary[' + a + '].MeetingInterval', element.meetingInterval)
        formData.append('Itinerary[' + a + '].Description', element.description)
        a++
      })
      formData.append('CreatedBy', loggedInUser)
      axios.post('/attendee/add/event',
        formData, config
      ).then(response => {
        localStorage.setItem('eventId', response.data.data)
        app.$router.push({ name: 'AddPackage' })
      })
        .catch(error => {
          app.$toast.show(error.response.data.error, 'Error', app.notificationSystem.options.failure)
        })
    }
  }
}
</script>
