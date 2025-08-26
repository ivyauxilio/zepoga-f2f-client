<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<script>
import moment from 'moment'
export default {
  name: 'App',
  beforeCreate () {
    if (localStorage.getItem('time')) {
      var duration = moment.duration(moment().diff(localStorage.getItem('time')))
      var hours = duration.asHours()
      if (hours >= 1) {
        localStorage.clear()
        this.$router.push({ name: 'Login' })
      }
    }
  }
}
</script>
