<template>
        <div class="f2f-wrapper">
        <Nav/>
        <div class="f2f-main">
            <Sidebar/>
            <div class="f2f-content-wrapper">
                <div class="f2f-page-bar">
                    <ul class="breadcrumb">
                        <li class="breadcrumb-item"><a href="javascript:;">Events</a></li>
                        <li class="breadcrumb-item">Add Packages</li>
                    </ul>
                </div>
                <div class="f2f-content-main">
                    <div class="title">
                        <h4>Add Packages</h4>
                    </div>
                    <form class="formBox">
                        <div class="row">
                            <PackageLayout @changeDayTwoTitle="changeDayTwoTitle" @isMessageChange="changeisMessage" @changeDayOneOption="changeDayOneOption" @changeDayOneTitle="changeDayOneTitle" @changePackageCapacity="changePackageCapacity" @changePackageAmount="changePackageAmount" @changePackageCurrency="changePackageCurrency" @changePackageName="changePackageName" ref="packages" v-bind:key="count" v-for="count in PackageCount" :method="deletePackage" :packages="packages"/>
                            <div class="col-sm-12 col-md-4 col-lg-4">
                                <div class="packageBox-add">
                                    <div class="addBox">
                                        <a href="javascript:;" v-on:click="PackageCountIncrease">
                                            <figure><img src="static/images/plus-icon.png" alt=""></figure>
                                            <h6>Add Package</h6>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-sm-12 col-md-12 col-lg-12">
                                <div class="form-group">
                                    <button class="btn btn-custom" v-on:click="test">Create Event</button>
                                </div>
                            </div>
                        </div>
                    </form>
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
import Sidebar from '../components/Layouts/Sidebar'
import Nav from '../components/Layouts/Nav'
import PackageLayout from '../components/Layouts/PackageLayout'
export default {
  data: function () {
    return {
      PackageCount: 0,
      packages: [],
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
  name: 'AddPackage',
  components: {Nav, PackageLayout, Sidebar},
  methods: {
    PackageCountIncrease () {
      this.PackageCount++
    },
    deletePackage () {
      this.PackageCount--
    },
    changePackageCurrency (e) {
      this.packages.CurrencyId = e
    },
    changePackageName (e) {
      this.packages.PackageName = e
    },
    changePackageAmount (e) {
      this.packages.Amount = e
    },
    changePackageCapacity (e) {
      this.packages.packageCapacity = e
    },
    changeDayOneTitle (e) {
      this.packages.dayOneTitle = e
    },
    changeDayOneOption (e) {
      this.packages.dayOneOption = e
    },
    changeisMessage (e) {
      this.packages.isMessage = e
    },
    changeDayTwoTitle (e) {
      this.packages.dayTwoTitle = e
    },
    changeDayTwoOption (e) {
      this.packages.dayTwoOption = e
    },
    test (e) {
      let app = this
      let localUser = JSON.parse(localStorage.getItem('user'))
      let loggedInUser = localUser.id
      let config = { headers: { 'Content-Type': 'multipart/form-data' } }
      e.preventDefault()
      let formData = new FormData()
      for (const element2 of this.$refs.packages) {
        if (element2._data.packageName.length <= 0) {
          app.$toast.show('Please Enter A Valid Package Name', 'Error', app.notificationSystem.options.failure)
          return false
        }
        if (element2._data.packageAmount.length <= 0) {
          app.$toast.show('Please Enter A Valid Package Amount', 'Error', app.notificationSystem.options.failure)
          return false
        }
      }
      var i = 0
      for (const element of this.$refs.packages) {
        formData.append('eventPackage[' + i + '].PackageName', element._data.packageName)
        formData.append('eventPackage[' + i + '].CurrencyId', element._data.packageCurrency)
        formData.append('eventPackage[' + i + '].Amount', element._data.packageAmount)
        formData.append('eventPackage[' + i + '].Capacity', element._data.packageCapacity)
        formData.append('eventPackage[' + i + '].TitleOne', element._data.dayOneTitle)
        formData.append('eventPackage[' + i + '].TitleTwo', element._data.dayTwoTitle)
        formData.append('eventPackage[' + i + '].OptionOne', element._data.dayOneOption)
        formData.append('eventPackage[' + i + '].OptionTwo', element._data.dayTwoOption)
        formData.append('eventPackage[' + i + '].IsMessage', element._data.isMessage)
        formData.append('eventPackage[' + i + '].CreatedBy', loggedInUser)
        formData.append('eventPackage[' + i + '].EventId', localStorage.getItem('eventId'))
        i++
      }
      axios.post('attendee/add/eventpackages',
        formData, config
      ).then(response => {
        console.log(response)
        app.$toast.show('Event Added Successfully', 'Success', app.notificationSystem.options.success)
        app.$router.push({ name: 'Dashboard' })
      })
        .catch(error => {
          console.log(error.response)
          app.$toast.show(error.response.data.error, 'Error', app.notificationSystem.options.failure)
        })
    }
  }
}
</script>
