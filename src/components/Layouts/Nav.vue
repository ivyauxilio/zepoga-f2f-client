<template>
            <header>
            <nav>
                <button class="navbar-toggler" id="hamburger" >
                    <img src="static/images/hamburger-icon.png" alt="">
                </button>

                <a class="navbar-brand" href="/dashboard"><img src="static/images/logo.png" alt="" style="width: 100px;"></a>
            </nav>
            <ul class="top-menu float-right">
                <li>
                    <div class="dropdown">
                        <a class="dropdown-toggle" data-toggle="dropdown" href="javascript:;">
                            <img v-if="pic != ''" :src="baseURL+'/Images/AttendeeProfile/'+pic" alt="" style="height: 51px;">
                            <img v-else src="static/images/admin-img-1.png" alt="">
                            <p>{{name}}</p>
                        </a>
                        <ul class="dropdown-menu">
                            <!-- <li><a href="/my-account">My Account</a></li> -->
                            <li><a href="/manage-profiles">Manage Profiles</a></li>
                            <li><a href="/company-profile">Company Profile</a></li>
                            <li><a href="/manage-company-profile">Manage Company Profile</a></li>
                            <li><a href="/changepassword">Change Password</a></li>
                            <li><a href="/changecompany">Change Company</a></li>
                            <li><a href="/Slots">Time Slots</a></li>
                            <li><a href="#"  v-on:click="logout">Logout</a></li>
                        </ul>
                    </div>
                </li>
            </ul>
        </header>
</template>
<script>
import axios from 'axios'
export default{
  name: 'Nav',
  components: {axios},
  data () {
    return {
      name: '',
      pic: '',
      baseURL: ''
    }
  },
  created () {
    this.name = localStorage.getItem('LoggedInAccountLastName')
    this.pic = JSON.parse(localStorage.getItem('profileImage'))
    this.baseURL = axios.defaults.baseURL
  },
  methods: {
    logout () {
      this.$swal.fire({
        title: 'Are you sure?',
        text: 'You Want To Logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes'
      }).then((result) => {
        if (result.value) {
          localStorage.clear()
          window.location.href = '/'
        }
      })
    }
  }
}
</script>
