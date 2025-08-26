<template>
        <div class="f2f-wrapper attendees-panel">
            <Nav/>
        <div class="100vh">
            <div class="f2f-main">
                <Sidebar/>
                <div class="f2f-content-wrapper">
                    <div class="f2f-content-main">
                        <div class="companiesBox">
                            <div class="searchBox">
                                <div class="search-bar">
                                    <input class="" type="text" name="" placeholder="Search User, Company, Specialization, Location">
                                    <button class="btn btn-search"><img src="static/images/search-icon.png" alt=""></button>
                                </div>
                                <h6><a href="/manage-team">Manage Team</a></h6>
                            </div>
                            <div class="table-responsive">
                                <table aria-describedby="mydesc">
                                    <thead>
                                        <tr>
                                            <th scope="col">Name</th>
                                            <th scope="col">company</th>
                                            <th scope="col">Location</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="item in teams" v-bind:key="item.id">
                                            <td>
                                                <figure><img class="img-fluid" :src="'https://wearebinaro.io/ZepogaAPI/AttendeeProfile/'+item.imageUrl" alt=""></figure>
                                                <p>{{item.memberName}}</p>
                                            </td>
                                            <td>{{item.companyName}}</td>
                                            <td>{{item.location}}</td>
                                            <td>{{item.status ? "Active" : "InActive"}}</td>
                                            <td>
                                                <a href="/manage-team"><img src="static/images/eyes-icon.png" alt=""></a>
                                                <a href="/manage-team"><img src="static/images/envelope-icon-2.png" alt=""></a>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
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
import axios from 'axios'
import Nav from '../components/Layouts/Nav'
import Sidebar from '../components/Layouts/Sidebar'
export default{
  components: {Nav, Sidebar},
  name: 'Team',
  data () {
    return {
      teams: {},
      msg: 'Welcome to Your Vue.js App'
    }
  },
  beforeCreate () {
    let app = this
    axios.get('/attendee/get/myteams')
      .then(function (response) {
        app.teams = response.data.data
      })
      .catch()
  }
}
</script>
