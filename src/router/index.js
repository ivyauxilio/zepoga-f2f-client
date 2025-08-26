import Vue from 'vue'
import Router from 'vue-router'
import Login from '@/components/Login'
import ForgotPassword from '@/components/ForgotPassword'
import ForgotChangePassword from '@/components/ForgotChangePassword'
import AccountVerification from '@/components/AccountVerification'
import Register from '@/components/Register'
import Dashboard from '@/components/Dashboard'
import MyAccount from '@/components/MyAccount'
import ManageProfiles from '@/components/ManageProfiles'
import CompanyProfile from '@/components/CompanyProfile'
import ManageCompanyProfile from '@/components/ManageCompanyProfile'
import Team from '@/components/Team'
import ManageTeam from '@/components/ManageTeam'
import ChangePassword from '@/components/ChangePassword'
import Events from '@/components/Events'
import AddPackage from '@/components/AddPackage'
import AddEvent from '@/components/AddEvent'
import ProfileCompletion from '@/components/ProfileCompletion'
import EventDetail from '@/components/EventDetail'
import AddTeamMember from '@/components/AddTeamMember'
import BookMark from '@/components/BookMark'
import MeetingNotepad from '@/components/MeetingNotepad'
import MeetingCalendar from '@/components/MeetingCalendar'
import AddNewCompanyProfile from '@/components/AddNewCompanyProfile'
import ChangeCompany from '@/components/ChangeCompany'
import MeetingNotepadDetail from '@/components/MeetingNotepadDetail'
import AddMeetingNotepadDetail from '@/components/AddMeetingNotepadDetail'
import ChangePasswordLogin from '@/components/ChangePasswordLogin'
import Messages from '@/components/Conversation/index'
import Slots from '@/components/Slots/index'
//import Messages from '@/components/Messages'

Vue.use(Router)

let router = new Router({
  mode: 'history',
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login,
      meta: {
        guest: true
      }
    },
    {
      path: '/profile-completion',
      name: 'ProfileCompletion',
      component: ProfileCompletion// ,
      // meta: {
      //  guest: true
      // }
    },
    {
      path: '/forgotpassword',
      name: 'ForgotPassword',
      component: ForgotPassword,
      meta: {
        guest: true
      }
    },
    {
      path: '/ForgotChangePassword',
      name: 'ForgotChangePassword',
      component: ForgotChangePassword,
      meta: {
        guest: true
      }
    },
    {
      path: '/eventDetail',
      name: 'EventDetail',
      component: EventDetail,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/BookMark',
      name: 'BookMark',
      component: BookMark,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/meetingcalendar',
      name: 'MeetingCalendar',
      component: MeetingCalendar,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/addcompany',
      name: 'AddNewCompanyProfile',
      component: AddNewCompanyProfile
      // meta: {
      //   guest: true
      // }
    },


    {
      path: '/changepasswordlogin',
      name: 'ChangePasswordLogin',
      component: ChangePasswordLogin
      // meta: {
      //   guest: true
      // }
    },
    {
      path: '/meeting-notepad',
      name: 'MeetingNotepad',
      component: MeetingNotepad,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/register',
      name: 'Register',
      component: Register,
      meta: {
        guest: true
      }
    },
    {
      path: '/account-verification',
      name: 'AccountVerification',
      component: AccountVerification,
      meta: {
        guest: true
      }
    },
    {
      path: '/',
      name: 'Dashboard',
      component: Dashboard,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: Dashboard,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/events',
      name: 'Events',
      component: Events,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/my-account',
      name: 'MyAccount',
      component: MyAccount,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/manage-profiles',
      name: 'ManageProfiles',
      component: ManageProfiles,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/meetingnotepad',
      name: 'MeetingNotepad',
      component: MeetingNotepad,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/company-profile',
      name: 'CompanyProfile',
      component: CompanyProfile,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/manage-company-profile',
      name: 'ManageCompanyProfile',
      component: ManageCompanyProfile,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/team',
      name: 'Team',
      component: Team,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/manage-team',
      name: 'ManageTeam',
      component: ManageTeam,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/changepassword',
      name: 'ChangePassword',
      component: ChangePassword,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/messages',
      name: 'Messages',
      component: Messages,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/add-package',
      name: 'AddPackage',
      component: AddPackage,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/add-event',
      name: 'AddEvent',
      component: AddEvent,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/addteammember',
      name: 'AddTeamMember',
      component: AddTeamMember,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/changecompany',
      name: 'ChangeCompany',
      component: ChangeCompany,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/meetingnotepaddetail',
      name: 'meetingnotepaddetail',
      component: MeetingNotepadDetail,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/AddMeetingNotepadDetail',
      name: 'AddMeetingNotepadDetail',
      component: AddMeetingNotepadDetail,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/Slots',
      name: 'Slots',
      component: Slots,
      meta: {
        requiresAuth: true
      }
    }
  ]
})
router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (localStorage.getItem('jwt') == null) {
      localStorage.clear()
      next({
        path: '/login',
        params: { nextUrl: to.fullPath }
      })
    } else {
      let user = JSON.parse(localStorage.getItem('user'))
      let isProfiledCompleted = JSON.parse(localStorage.getItem('isProfiledCompleted'))
      if (to.matched.some(record => record.meta.is_admin)) {
        if (user.role === 'Admin') {
          next()
        } else if (!isProfiledCompleted) {
          next({ name: 'ProfileCompletion' })
        } else {
          next({ name: 'Dashboard' })
        }
      } else if (!isProfiledCompleted) {
        if (to.name !== 'AddNewCompanyProfile') {
          next({ name: 'ProfileCompletion' })
        } else { next() }
      } else {
        next()
      }
    }
  } else if (to.matched.some(record => record.meta.guest)) {
    if (localStorage.getItem('jwt') == null) {
      next()
    } else {
      if (localStorage.getItem('defaultPassword') == "true") {
        next({ name: 'ChangePasswordLogin' })
      }
      else {
        next({ name: 'Dashboard' })
      }

    }
  } else {
    next()
  }
})
export default router
