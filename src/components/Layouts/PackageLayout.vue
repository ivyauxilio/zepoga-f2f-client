<template>
    <div class="col-sm-12 col-md-4 col-lg-4">
                                <div class="packageBox">
                                    <span class="cross" v-on:click="deletePackage()"><img src="static/images/cross-icon.png" alt=""></span>
                                    <div class="row">
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <input type="text" class="form-control" v-model="packageName" placeholder="Package Name" v-on:keyup="onPackageNameChange"/>
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group groupBox">
                                                <select class="select-search" v-model="packageCurrency" v-on:change="onPackageCurrencyChange">
                                                    <option v-for="currency in currencies" :key="currency.id" v-bind:value="currency.id">
                                                        {{currency.name}}
                                                    </option>
                                                </select>
                                                <input type="text" class="form-control" placeholder="Enter Amount" v-model="packageAmount" v-on:keyup="onPackageAmoutChange">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <input v-on:keyup="onPackageCapacityChange" type="text" class="form-control" placeholder="Capacity" v-model="packageCapacity">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <input v-on:keyup="onDayOneTitleChange" type="text" class="form-control" placeholder="Day 1 Title" v-model="dayOneTitle">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <input v-on:keyup="onDayOneOptionChange" type="text" class="form-control" placeholder="Day 1 Option" v-model="dayOneOption">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <input v-on:keyup="onDayTwoTitleChange" type="text" class="form-control" placeholder="Day 2 Title" v-model="dayTwoTitle">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                                <input v-on:keyup="onDayTwoOptionChange" type="text" class="form-control" placeholder="Day 2 Option" v-model="dayTwoOption">
                                            </div>
                                        </div>
                                        <div class="col-sm-12 col-md-12 col-lg-12">
                                            <div class="form-group">
                                              <input class="col-sm-12 col-md-12 col-lg-6" style="float: right; position: absolute; right: 150px;" type="checkbox" id="checkbox" @click="isMessageChange" v-model="isMessage">
                                              <label class="col-sm-12 col-md-12 col-lg-6" style="float: left;" for="checkbox">Message Allowed</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
</template>
<script>
import axios from 'axios'
export default {
  name: 'PackageLayout',
  props: ['method', 'packages'],
  data: function () {
    return {
      currencies: {},
      packageCurrency: 0,
      packageName: '',
      packageAmount: '',
      packageCapacity: '',
      dayOneTitle: '',
      dayOneOption: '',
      dayTwoTitle: '',
      dayTwoOption: '',
      isMessage: false
    }
  },
  created: function () {
    axios.get(axios.defaults.baseURL + '/attendee/get/currencies')
      .then(function (response) {
        this.currencies = response.data.currencies
        this.packageCurrency = response.data.currencies[0].id
      }.bind(this))
      .catch()
  },
  methods: {
    deletePackage () {
      this.method()
    },
    onPackageCurrencyChange (e) {
      this.$emit('changePackageCurrency', this.packageCurrency)
    },
    onPackageNameChange (e) {
      this.$emit('changePackageName', this.packageName)
    },
    onPackageAmoutChange (e) {
      this.$emit('changePackageAmount', this.packageAmount)
    },
    onPackageCapacityChange (e) {
      this.$emit('changePackageCapacity', this.packageCapacity)
    },
    onDayOneTitleChange (e) {
      this.$emit('changeDayOneTitle', this.dayOneTitle)
    },
    onDayOneOptionChange (e) {
      this.$emit('changeDayOneOption', this.dayOneOption)
    },
    onDayTwoTitleChange (e) {
      this.$emit('changeDayTwoTitle', this.dayTwoTitle)
    },
    onDayTwoOptionChange (e) {
      this.$emit('changeDayTwoOption', this.dayTwoOption)
    },
    isMessageChange (e) {
      this.$emit('isMessageChange', !this.isMessage)
    }
  }
}
</script>
