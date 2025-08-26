<template>
        <div class="f2f-wrapper attendees-panel">
            <Nav/>
        <div class="100vh">
            <div class="f2f-main">
                <Sidebar/>
                <div class="f2f-content-wrapper">
                    <div class="f2f-content-main">
                        <div class="companiesBox">
                            <div class="expensesBox padding-0">
                                <h4>Manage Team</h4>
                                <a href="/addteammember">Add User</a>
                                <div class="table-responsive">
                                    <table class="table" aria-describedby="mydesc">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sub admins</th>
                                                <th scope="col">Roles</th>
                                                <th scope="col">add or remove team members</th>
                                                <th scope="col">actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="item in teams" v-bind:key="item.id">
                                                <td>
                                                    <figure><img class="img-fluid" :src="item.ImageUrl" alt=""></figure>
                                                    <p>{{item.memberName}}</p>
                                                </td>
                                                <td>{{item.role}}
                                                </td>
                                                <td>
                                                    <h6 class="allowed">{{item.permission}}</h6>
                                                </td>
                                                <td>
                                                    <a href="javascript:;"><img src="static/images/edit-icon.png" alt=""></a>
                                                    <a href="javascript:;"><img src="static/images/trash-icon.png" alt=""></a>
                                                </td>
                                            </tr>

                                        </tbody>
                                    </table>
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
import Nav from '../components/Layouts/Nav'
import Sidebar from '../components/Layouts/Sidebar'
import axios from 'axios'
export default{
  components: {Nav, Sidebar},
  name: 'ManageTeam',
  data () {
    return {
      teams: {},
      msg: 'Welcome to Your Vue.js App'
    }
  },
  beforeCreate () {
    let app = this
    axios.get('/attendee/get/manageteammembers')
      .then(function (response) {
        app.teams = response.data.data
      })
      .catch()
  }
}
</script>
