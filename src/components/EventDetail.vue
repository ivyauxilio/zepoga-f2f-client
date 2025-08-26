<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="f2f-main">
      <Sidebar />
      <div class="f2f-content-wrapper">
        <div class="f2f-content-main">
          <div class="company-details event-details">
            <div class="row">
              <div class="col">
                <div class="company-content">
                  <!-- <div class="banner">
                    <img class="img-fluid" :src="eventCover" alt="" />
                  </div> -->
                  <div class="d-flex banner-content">
                    <div class="companyBox col-lg-9 col-md-8 col-sm-6">
                      <div class="compay-content-top d-flex">
                        <div class="company-logo">
                          <a href="javascript:;"
                            ><img class="img-fluid" :src="eventLogo" alt=""
                          /></a>
                        </div>
                        <div class="company-info">
                          <h4>{{ this.eventTitle }}</h4>
                          <div class="event-time">
                            <ul>
                              <li>
                                <em class="far fa-calendar-alt"></em
                                >{{ this.eventDate }}
                              </li>
                              <li>
                                <em class="far fa-clock"></em>
                                {{ this.eventDuration }} days
                              </li>
                            </ul>
                          </div>
                          <div class="d-flex detailBox">
                            <div class="expenseBox d-flex align-items-center">
                              <em class="far fa-calendar-alt green-color"></em>
                              <ul>
                                <li>Attendees</li>
                                <li class="green-color">
                                  {{ this.users.length }}
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="company-text">
                        <p>{{ this.eventDescription }}</p>
                      </div>
                    </div>
                    <div
                      class="row map-btn flex-column col-lg-3 col-md-4 col-sm-6"
                    >
                      <a
                        href="#"
                        class="btn btn-primary"
                        @click="MettingCalendarDetailed()"
                        ><h6>My Meeting Calendar</h6></a
                      >
                      <a
                        href="javascript:;"
                        @click="Download()"
                        class="btn btn-primary"
                        ><em class="fas fa-download"></em>Event Itinerary</a
                      >
                      <div class="map-frame text-center">
                        <h6>
                          <a
                            href="https://maps.app.goo.gl/ueHxTNMq9iw7c8zC9"
                            target="_blank"
                            >VIEW LOCATION</a
                          >
                        </h6>
                        <iframe
                          :src="location"
                          title="location"
                          width="100%"
                          height="200"
                          style="border:0;"
                          allowfullscreen=""
                          loading="lazy"
                          referrerpolicy="no-referrer-when-downgrade"
                        ></iframe>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="company-tabs event-tabs">
                  <ul class="nav nav-tabs" id="myTab" role="tablist">
                    <li>
                      <a
                        class="active"
                        data-toggle="tab"
                        href="#Event-Itinerary"
                        role="tab"
                        >Itinerary</a
                      >
                    </li>
                    <!-- <li>
                      <a class="" data-toggle="tab" href="#Event-Sponsors" @click="getsponsors" role="tab">Sponsors</a>
                    </li> -->
                    <li>
                      <a
                        class=""
                        data-toggle="tab"
                        href="#Event-Delegates"
                        @click="getdelegetes"
                        role="tab"
                        >Attendees</a
                      >
                    </li>
                    <li>
                      <a
                        class=""
                        data-toggle="tab"
                        href="#Companies"
                        @click="getdelegetes"
                        role="tab"
                        >Companies</a
                      >
                    </li>
                    <!-- <li>
                      <a class="" data-toggle="tab" href="#Packages" role="tab">Packages</a>
                    </li> -->
                  </ul>
                  <div class="tab-content" id="myTabContent">
                    <div
                      class="tab-pane fade active show"
                      id="Event-Itinerary"
                      role="tabpanel"
                    >
                      <div
                        class="itineraryBox"
                        v-for="(intinerary, index) in intineraries"
                        v-bind:key="intinerary.id"
                      >
                        <div class="dates">
                          <h5><span>Day</span>{{ index + 1 }}</h5>
                        </div>
                        <div class="contentBox">
                          <h4>
                            {{ intinerary.eventDate }} {{ intinerary.start }} -
                            {{ intinerary.end }}
                          </h4>
                          <div
                            v-for="agenda in intinerary.agendaList"
                            v-bind:key="agenda.id"
                          >
                            <ul class="">
                              <li>
                                <em class="fas fa-clock"></em>
                                <span>
                                  <p>Time</p>
                                  <h6>
                                    {{ agenda.agendaStartTime }} -
                                    {{ agenda.agendaEndTime }}
                                  </h6>
                                </span>
                              </li>
                              <li
                                v-if="
                                  agenda.agendaDescriptionDetail != 'Others'
                                "
                              >
                                <em class="fas fa-file-alt"></em>
                                <span>
                                  <p>Description</p>
                                  <h6>{{ agenda.agendaDescriptionDetail }}</h6>
                                </span>
                              </li>

                              <li
                                v-if="
                                  agenda.agendaDescriptionDetail == 'Others'
                                "
                              >
                                <em class="fas fa-file-alt"></em>
                                <span>
                                  <p>Heading</p>
                                  <h6>{{ agenda.heading }}</h6>
                                </span>
                              </li>
                              <li
                                v-if="
                                  agenda.agendaDescriptionDetail == 'Others'
                                "
                              >
                                <em class="fas fa-file-alt"></em>
                                <span>
                                  <p>Description</p>
                                  <h6>{{ agenda.descriptions }}</h6>
                                </span>
                              </li>
                              <li v-if="agenda.agendaVenue != null">
                                <em class="fas fa-map-marker-alt"></em>
                                <span>
                                  <p>Venue</p>
                                  <h6>{{ agenda.agendaVenue }}</h6>
                                </span>
                              </li>
                              <li v-if="agenda.agendaDressCode != null">
                                <em class="fas fa-user-tie"></em>
                                <span>
                                  <p>Dress Code</p>
                                  <h6>{{ agenda.agendaDressCode }}</h6>
                                </span>
                              </li>
                              <li v-if="agenda.agendaMeetingSlot != null">
                                <em class="fas fa-calendar-day"></em>
                                <span>
                                  <p>Meeting Slot</p>
                                  <h6>{{ agenda.agendaMeetingSlot }}</h6>
                                </span>
                              </li>
                              <li v-if="agenda.agendaMeetingSlot != null">
                                <em class="fas fa-calendar-week"></em>
                                <span>
                                  <p>Meeting Duration</p>
                                  <h6>{{ agenda.agendaMeetingInterval }}</h6>
                                </span>
                              </li>
                              <li v-if="agenda.agendaFirstName != null">
                                <em class="fas fa-clock"></em>
                                <span>
                                  <p>Person</p>
                                  <h6>
                                    {{ agenda.agendaFirstName }}
                                    {{ agenda.agendaLastName }}
                                  </h6>
                                </span>
                              </li>
                              <li v-if="agenda.agendaCompany != null">
                                <em class="fas fa-building"></em>
                                <span>
                                  <p>Company</p>
                                  <h6>{{ agenda.agendaCompany }}</h6>
                                </span>
                              </li>
                            </ul>
                            <div class="panelist-main col-lg-10">
                              <div
                                v-for="panelist in agenda.agendaPanelist"
                                v-bind:key="panelist.id"
                                class="panelist"
                              >
                                <ul>
                                  <li>
                                    <h6 v-if="panelist.isPanelist">Panelist</h6>
                                    <h6 v-else>Moderator</h6>
                                  </li>
                                  <li>
                                    <em class="far fa-clock"></em>
                                    <span>
                                      <p>Person</p>
                                      <h6>
                                        {{ panelist.panelistFirstName }}
                                        {{ panelist.panelistLastName }}
                                      </h6>
                                    </span>
                                  </li>
                                  <li>
                                    <em class="far fa-user"></em>
                                    <span>
                                      <p>Job Title</p>
                                      <h6>{{ panelist.panelistJobTitle }}</h6>
                                    </span>
                                  </li>
                                  <li>
                                    <em class="far fa-building"></em>
                                    <span>
                                      <p>Company</p>
                                      <h6>{{ panelist.panelistCompany }}</h6>
                                    </span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      class="tab-pane fade"
                      id="Event-Sponsors"
                      role="tabpanel"
                    >
                      <div class="servicesBox">
                        <div
                          class="services-content"
                          v-for="sponsor in sponsors"
                          v-bind:key="sponsor.id"
                        >
                          <figure>
                            <img
                              class="img-fluid"
                              :src="publicPath + '/Sponsor/' + sponsor.logoFile"
                              alt=""
                            />
                          </figure>
                          <div class="contentBox">
                            <h4>{{ sponsor.sponsorName }}</h4>
                            <ul class="company-info">
                              <li>
                                <a href="#">
                                  <em class="fas fa-envelope"></em>
                                  <span>{{ sponsor.sponsorName }}</span>
                                </a>
                              </li>
                              <li>
                                <a href="#">
                                  <em class="fas fa-gift"></em>
                                  <span>{{ sponsor.sponsorType }}</span>
                                </a>
                              </li>
                              <li>
                                <a :href="sponsor.sponsorUrl" target="_blank">
                                  <em class="fas fa-globe"></em>
                                  <span>{{ sponsor.sponsorUrl }}</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      class="tab-pane fade"
                      id="Event-Delegates"
                      role="tabpanel"
                    >
                      <div class="delegatesBox">
                        <div class="searchBox sticky-top">
                          <form class="formBox">
                            <div class="row">
                              <div class="col-sm-12 col-md-12 col-lg-10">
                                <div class="form-group">
                                  <input
                                    type="text"
                                    class="form-control"
                                    placeholder="Search for attendees by keyword (name, email, location, company)"
                                    v-model="AttendeeSearchCompany"
                                  />
                                </div>
                              </div>
                              <div class="col-sm-12 col-md-12 col-lg-2">
                                <div class="form-group">
                                  <input
                                    type="button"
                                    class="btn btn-primary"
                                    name=""
                                    value="Search"
                                    placeholder="Search"
                                    @click="SearchAttende()"
                                  />
                                  <!-- <a data-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample" class="advanced">
                                    Advance Search <em class="fa fa-angle-down"></em>
                                  </a> -->
                                </div>
                              </div>
                              <div class="col-sm-12 col-md-12 col-lg-12">
                                <div class="collapse" id="collapseExample">
                                  <div class="card card-body">
                                    <div class="row">
                                      <div class="col-sm-6 col-md-4 col-lg-4">
                                        <div class="form-group">
                                          <input
                                            type="text"
                                            class="form-control"
                                            placeholder="Specialization"
                                          />
                                        </div>
                                      </div>
                                      <div class="col-sm-6 col-md-4 col-lg-4">
                                        <div class="form-group">
                                          <select class="select-search">
                                            <option value="">Status</option>
                                            <option value="">Active</option>
                                            <option value="">InActive</option>
                                          </select>
                                        </div>
                                      </div>
                                      <div class="col-sm-6 col-md-4 col-lg-4">
                                        <div class="form-group">
                                          <select class="select-search">
                                            <option value="">Payment</option>
                                            <option value="">Paid</option>
                                            <option value="">Pending</option>
                                          </select>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </form>
                        </div>
                        <div class="eventBox">
                          <table
                            class="table table-striped table-bordered"
                            id="example"
                          >
                            <thead>
                              <tr>
                                <th>Name</th>
                                <th>Company Name</th>
                                <th>Email</th>
                                <th>Location</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr v-for="user in users" v-bind:key="user.id">
                                <td>
                                  <a
                                    href="javascript:;"
                                    @click="
                                      viewprofile(
                                        user.id,
                                        user.name,
                                        user.allowMeeting
                                      )
                                    "
                                    >{{ user.name }}</a
                                  >
                                </td>
                                <td>{{ user.companyName }}</td>
                                <td>{{ user.email }}</td>
                                <td>{{ user.location }}</td>
                                <td>
                                  <a
                                    href="javascript:;"
                                    @click="
                                      viewprofile(
                                        user.id,
                                        user.name,
                                        user.allowMeeting
                                      )
                                    "
                                    class="btn btn-primary"
                                    >View Profile</a
                                  >
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                    <div class="tab-pane fade" id="Companies" role="tabpanel">
                      <div class="servicesBox">
                        <div
                          class="services-content"
                          v-for="user in users"
                          v-bind:key="user.id"
                        >
                          <figure>
                            <img
                              class="img-fluid"
                              :src="
                                baseURL +
                                  '/Images/Company/Logo/' +
                                  user.companyLogo
                              "
                              alt=""
                            />
                          </figure>
                          <div class="contentBox">
                            <h4>{{ user.companyName }}</h4>
                            <ul class="company-info">
                              <li>
                                <a :href="user.companyLogo" target="_blank">
                                  <img
                                    src="static/images/map-icon.png"
                                    alt=""
                                  />
                                  <span>{{ user.companyWebsite }}</span>
                                </a>
                              </li>
                              <li>
                                <a href="#">
                                  <img
                                    src="static/images/email-icon-2.png"
                                    alt=""
                                  />
                                  <span>{{ user.companyEmail }}</span>
                                </a>
                              </li>
                            </ul>
                            <p>{{ user.companyDescription }}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="tab-pane fade" id="Packages" role="tabpanel">
                      <div class="table-responsive">
                        <table class="table" aria-describedby="mydesc">
                          <thead>
                            <tr>
                              <th scope="col">Name</th>
                              <th scope="col">Amount</th>
                              <th scope="col">Capacity</th>
                              <th scope="col">Description</th>
                              <th scope="col">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="eventpackage in packages"
                              v-bind:key="eventpackage.id"
                            >
                              <th scope="col">
                                {{ eventpackage.name }} Package
                              </th>
                              <th scope="col">
                                {{ eventpackage.currencyName }} $
                                {{ eventpackage.amount }}
                              </th>
                              <th scope="col">{{ eventpackage.capacity }}</th>
                              <th scope="col">
                                <ul>
                                  <li
                                    v-for="(sdescription,
                                    index) in eventpackage.description"
                                    v-bind:key="index + sdescription"
                                  >
                                    {{ sdescription }}
                                  </li>
                                </ul>
                              </th>
                              <th scope="col">
                                <div class="d-flex mb-2">
                                  <a
                                    v-if="eventpackage.flyer1 != null"
                                    :href="
                                      baseURL +
                                        '/Packages/' +
                                        eventpackage.flyer1
                                    "
                                    class="btn btn-custom full-width"
                                    target="_blank"
                                    ><em class="fas fa-download"></em> Flyer
                                    1</a
                                  >
                                  <a
                                    v-if="eventpackage.flyer2 != null"
                                    :href="
                                      baseURL +
                                        '/Packages/' +
                                        eventpackage.flyer2
                                    "
                                    class="btn btn-custom full-width"
                                    target="_blank"
                                    ><em class="fas fa-download"></em> Flyer2</a
                                  >
                                </div>
                                <a
                                  href="javascript:;"
                                  class="btn btn-custom full-width"
                                  :class="IsRegistered === 0 ? '' : 'disabled'"
                                  @click="addDelegates(eventpackage.id)"
                                  >Register Now</a
                                >
                              </th>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="profile-sidebar" v-bind:class="activeTab ? 'show' : 'hide'">
      <div id="sidebar-close" @click="profileclose" class="overlay"></div>
      <div class="delegate-profile">
        <div class="user-box">
          <div class="row sb-user-head">
            <div class="col-lg-10 col-md-8 col-sm-8">
              <h2>{{ currentUserName }}</h2>
            </div>
            <div class="col-lg-2 col-md-4 col-sm-4">
              <a href="" @click="GoToMessage(currentUserIdView)"
                ><em class="fas fa-envelope"></em
              ></a>
              <a
                v-if="currentprofile.userIsBookMark"
                href="#"
                class="disabledbookmark"
                ><em class="fas fa-bookmark"></em
              ></a>
              <a v-else href="#" @click="AddBookMark(currentUserIdView)"
                ><em class="fas fa-bookmark"></em
              ></a>
            </div>
          </div>
          <div class="row sb-user-card">
            <div
              class="col-lg-4 col-md-6 col-sm-12"
              v-for="prof in Profiles"
              :key="prof.id"
              @click="changeProfile(prof.id)"
            >
              <div
                class="user-card"
                v-bind:class="ActiveProfile == prof.id ? 'active' : ''"
              >
                <img
                  v-if="prof.profileImage === null"
                  src="https://via.placeholder.com/150"
                  class="rounded-circle"
                  alt=""
                />
                <img
                  v-else
                  :src="
                    baseURL + '/Images/AttendeeProfile/' + prof.profileImage
                  "
                  class="rounded-circle"
                  alt=""
                />
                <h2>{{ prof.jobTitle }}</h2>
                <a
                  href="#"
                  @click="changeProfile(prof.id)"
                  v-if="allowMeeting"
                  data-toggle="modal"
                  data-target="#BookMeeting"
                  class="btn btn-primary"
                  >Book Meeting</a
                >
              </div>
            </div>
          </div>
        </div>
        <div class="profile-tabs">
          <ul class="nav nav-tabs" id="myTab" role="tablist">
            <li>
              <a class="active" data-toggle="tab" href="#Profiles" role="tab"
                >Profiles</a
              >
            </li>
            <li>
              <a class="" data-toggle="tab" href="#Company-Profile" role="tab"
                >Company Profile</a
              >
            </li>
          </ul>
          <div class="tab-content" id="myTabContent">
            <div
              class="tab-pane fade active show"
              id="Profiles"
              role="tabpanel"
            >
              <div class="table-responsive">
                <table class="table" aria-describedby="mydesc">
                  <th scope="col"></th>
                  <tbody>
                    <tr>
                      <td><em class="fas fa-phone-alt"></em></td>
                      <td>Work Phone</td>
                      <td>{{ currentprofile.workPhone }}</td>
                    </tr>
                    <tr>
                      <td><em class="fas fa-envelope"></em></td>
                      <td>Email</td>
                      <td>{{ currentprofile.email }}</td>
                    </tr>
                    <tr>
                      <td><em class="fas fa-id-card"></em></td>
                      <td>Company Name</td>
                      <td>{{ currentprofile.companyName }}</td>
                    </tr>
                    <tr>
                      <td><em class="fas fa-briefcase"></em></td>
                      <td>Job Role</td>
                      <td>{{ currentprofile.jobRole }}</td>
                    </tr>
                    <tr>
                      <td><em class="fab fa-black-tie"></em></td>
                      <td>Department</td>
                      <td>{{ currentprofile.department }}</td>
                    </tr>
                    <tr>
                      <td><em class="fas fa-map-marker-alt"></em></td>
                      <td>Country</td>
                      <td>{{ currentprofile.Country }}</td>
                    </tr>
                    <!-- <tr>
                      <td><em class="fas fa-file-alt"></em></td>
                      <td>Documents</td>
                      <td>
                        <div class="table-resume">
                          <div v-for="doc in currentprofile.documents" :key="doc.id">
                            <a :href="baseURL + doc.documentPath">
                              <em class="fas fa-file-pdf"></em>
                              {{doc.name}}
                            </a>
                          </div>
                        </div>
                      </td>
                    </tr> -->
                  </tbody>
                </table>
              </div>
            </div>
            <div class="tab-pane fade" id="Company-Profile" role="tabpanel">
              <div class="row sb-company-profile-tab-sect1">
                <div class="col-lg-3 col-md-4 col-sm-4">
                  <img
                    v-if="currentprofile.companyLogo === null"
                    src="https://via.placeholder.com/150"
                    class="img-fluid"
                    alt=""
                  />
                  <img
                    v-else
                    :src="baseURL + currentprofile.companyLogo"
                    class="img-fluid"
                    alt=""
                  />
                  <a href="#" class="btn-primary">Learn More</a>
                </div>
                <div class="col-lg-9 col-md-8 col-sm-8">
                  <h1>{{ currentprofile.companyName }}</h1>
                  <p>{{ currentprofile.companyDescription }}</p>
                </div>
              </div>
              <div class="sb-company-profile-tab-sect2">
                <div class="table-responsive">
                  <table class="table" aria-describedby="mydesc">
                    <th scope="col"></th>
                    <tbody>
                      <tr>
                        <td><em class="fas fa-map-marker-alt"></em></td>
                        <td>Address</td>
                        <td>{{ currentprofile.companyAddress }}</td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-phone-alt"></em></td>
                        <td>Work Phone</td>
                        <td>
                          <div class="table-work">
                            <div
                              v-for="(phone,
                              index) in currentprofile.companyPhone"
                              :key="index + phone"
                            >
                              <a href="#">
                                {{ phone }}
                              </a>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <!-- <tr>
                        <td><em class="fas fa-envelope"></em></td>
                        <td>Email</td>
                        <td>{{currentprofile.companyEmail}}</td>
                      </tr> -->
                      <tr>
                        <td><em class="fas fa-globe"></em></td>
                        <td>Website</td>
                        <td>
                          <a
                            :href="currentprofile.companyWebsite"
                            target="_blank"
                            >{{ currentprofile.companyWebsite }}</a
                          >
                        </td>
                      </tr>
                      <tr>
                        <td><em class="fas fa-hashtag"></em></td>
                        <td>Social Media</td>
                        <td>
                          <div class="table-social-media">
                            <a
                              v-if="currentprofile.companyFacebookLink != null"
                              :href="currentprofile.companyFacebookLink"
                              ><em class="fab fa-facebook"></em
                            ></a>
                            <a
                              v-if="
                                currentprofile.companyMicrosoftTeams != null
                              "
                              :href="currentprofile.companyMicrosoftTeams"
                              ><em class="fab fa-teams"></em
                            ></a>
                            <a
                              v-if="currentprofile.companyTwitterLink != null"
                              :href="currentprofile.companyTwitterLink"
                              ><em class="fab fa-twitter"></em
                            ></a>
                            <a
                              v-if="currentprofile.companyWhatsapp != null"
                              :href="currentprofile.companyWhatsapp"
                              ><em class="fab fa-whatsapp"></em
                            ></a>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="nav-btn d-flex justify-content-between">
          <a
            href="#"
            @click="
              viewprofile(prevuser.id, prevuser.name, prevuser.allowMeeting)
            "
            class="nav-prev"
            :class="prevuser == null ? 'btn disabled' : ''"
            ><em class="fas fa-caret-left"></em
          ></a>
          <a
            href="#"
            @click="
              viewprofile(nextuser.id, nextuser.name, nextuser.allowMeeting)
            "
            class="nav-next"
            :class="nextuser == null ? 'btn disabled' : ''"
            ><em class="fas fa-caret-right"></em
          ></a>
        </div>
      </div>
    </div>
    <div
      class="modal fade book-meeting-modal"
      id="BookMeeting"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div class="vertical-alignment-helper">
        <div class="vertical-align-center">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">Book Meeting</h5>
                <button
                  type="button"
                  id="bookmeetingcalendarclose"
                  class="close btn btn-primary"
                  data-dismiss="modal"
                  aria-label="Close"
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <div class="meeting-calendar-table calendar-container">
                  <v-calendar
                    v-if="eventDate !== ''"
                    :attributes="attrs"
                    :disabled-dates="{ start: null, end: null }"
                    :available-dates="availabledates"
                    :min-date="availabledates[0]"
                    :max-date="availabledates[availabledates.length - 1]"
                    @dayclick="bookmetting"
                  ></v-calendar>
                </div>
                <div class="form-time">
                  <form class="formBox">
                    <div class="row">
                      <div class="col-sm-12 col-md-12 col-lg-12">
                        <div class="form-group">
                          <label
                            >Slots <small>{{ SlotsDate }}</small></label
                          >

                          <select class="select-search" @change="changeStart">
                            <option value="">Select your meeting slot</option>
                            <option
                              :disabled="slot.isBooked || slot.isBlock"
                              :style="
                                slot.isBlock
                                  ? 'background-color: blue; color: white;'
                                  : slot.isBooked
                                  ? 'background-color: gray; color: white;'
                                  : 'background-color: white;'
                              "
                              v-bind:value="slot.slots"
                              v-for="slot in MeetingSlots"
                              v-bind:key="slot.slots"
                            >
                              {{ slot.slots }}
                            </option>
                          </select>
                          <img
                            src="static/images/meeting.jpg"
                            alt=""
                            style="width: 100%;"
                          />
                        </div>
                      </div>
                      <div class="col-sm-12 col-md-12 col-lg-12">
                        <div class="form-group">
                          <input
                            type="button"
                            class="btn btn-custom btn-primary full-width"
                            name="Submit"
                            value="Submit"
                            @click="addMeetng"
                            placeholder="Request Meeting"
                            :disabled="IsDisabledButton"
                          />
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <vue-html2pdf
      :html-to-pdf-options="htmlToPdfOptions"
      :manual-pagination="true"
      ref="html2Pdf"
    >
      <section slot="pdf-content">
        <html lang="en">
          <head>
            <title>Itinerary</title>
          </head>
          <meta charset="utf-8" />
          <meta
            name="viewport"
            content="width=device-width,initial-scale=1.0"
          />
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link
            rel="icon"
            href="static/images/favicon-icon.png"
            type="image/png"
            sizes="32x32"
          />
          <!--Font Awesome-->
          <link
            rel="stylesheet"
            type="text/css"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.11.2/css/all.css"
          />
          <!-- MDB -->
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/3.0.0/mdb.min.css"
          />
          <!--Google Font-->
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700&display=swap"
          />
          <!--Gijgo css-->
          <link
            rel="stylesheet"
            href="https://unpkg.com/gijgo@1.9.13/css/gijgo.min.css"
            type="text/css"
          />
          <!--Bootstrap css-->
          <link
            rel="stylesheet"
            href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/css/bootstrap.css"
          />
          <!--Custom css-->
          <link
            rel="stylesheet"
            type="text/css"
            href="static/css/admin-style.css"
          />
          <!-- Responsive CSS -->
          <link
            rel="stylesheet"
            type="text/css"
            href="static/css/responsive.css"
          />
          <!-- Additional CSS -->
          <link
            rel="stylesheet"
            type="text/css"
            href="static/css/additional.css"
          />

          <body>
            <div class="main-print" style="padding:0 10px 0 10px !important">
              <div class="row header-sction">
                <div class="col-2">
                  <img src="static/images/logo.png" alt="" />
                </div>
                <div class="col-8">
                  <p>
                    {{
                      Common.GetObjectValue(
                        GetCompleteEventDetails.getEvents,
                        "title"
                      )
                    }}
                  </p>
                  <p>
                    {{
                      Common.GetObjectValue(
                        GetCompleteEventDetails.getEvents,
                        "countryName"
                      )
                    }},
                    {{
                      Common.GetObjectValue(
                        GetCompleteEventDetails.getEvents,
                        "eventStartDateStr"
                      )
                    }}
                    -
                    {{
                      Common.GetObjectValue(
                        GetCompleteEventDetails.getEvents,
                        "eventEndDateStr"
                      )
                    }}
                  </p>
                </div>
                <hr />
              </div>
              <!-- Section -->
              <div
                v-if="
                  GetCompleteEventDetails != null &&
                    GetCompleteEventDetails.getEventItnary != null &&
                    GetCompleteEventDetails.getEventItnary.days != null
                "
              >
                <div
                  class="content-section"
                  v-for="(item, index) in GetCompleteEventDetails.getEventItnary
                    .days"
                  v-bind:key="index"
                >
                  <div class="event-sec">
                    <div class="row event-header">
                      <div class="col-1 day-date">
                        <h3>DAY {{ index + 1 }}</h3>
                      </div>
                      <div class="col-4 date-time">
                        <p>
                          {{ item.eventDateStr }} {{ item.eventStartTimeStr }} -
                          {{ item.eventEndTimeStr }}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    v-if="item.agendaDetailsList != null"
                    v-for="days in item.agendaDetailsList"
                  >
                    <!-- Section  table -->
                    <div
                      class="section"
                      style="padding:0 10px 0 10px !important"
                    >
                      <div class="section-head row">
                        <p>
                          {{ Common.GetObjectValue(days, "agendaStartTime") }} -
                          {{ Common.GetObjectValue(days, "agendaEndTime") }} -
                          {{
                            Common.GeteDescriptionName(
                              Common.GetObjectValue(
                                days,
                                "agendaDescriptionDetail"
                              )
                            )
                          }}
                        </p>
                      </div>
                      <div class="section-table">
                        <div class="section-table-head">
                          <table
                            class="table table-content"
                            v-if="
                              Common.CheckIsNotNull(
                                Common.GetObjectValue(days, 'agendaDressCode')
                              ) ||
                                Common.CheckIsNotNull(
                                  Common.GetObjectValue(days, 'agendaVenue')
                                )
                            "
                          >
                            <thead>
                              <tr>
                                <th
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaDressCode'
                                      )
                                    )
                                  "
                                >
                                  Dress Code
                                </th>
                                <th
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(days, 'agendaVenue')
                                    )
                                  "
                                >
                                  Venue
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaDressCode'
                                      )
                                    )
                                  "
                                >
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "agendaDressCode"
                                    )
                                  }}
                                </td>
                                <td
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(days, 'agendaVenue')
                                    )
                                  "
                                >
                                  {{
                                    Common.GetObjectValue(days, "agendaVenue")
                                  }}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <table
                            v-if="
                              Common.GetObjectValue(
                                days,
                                'agendaDescriptionDetail'
                              ) == ConstantDescription.F2F_Meetings
                            "
                            class="table table-content"
                          >
                            <thead>
                              <tr>
                                <th>Time per session</th>
                                <th>Break in between slots</th>
                                <th>Total Number of Slots</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "aagendaMeetingInterval"
                                    )
                                  }}
                                </td>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "agendaMeetingBreakTime"
                                    )
                                  }}
                                </td>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "agendaMeetingSlot"
                                    )
                                  }}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <table
                            v-if="
                              Common.CheckIsNotNull(
                                Common.GetObjectValue(days, 'agendaFirstName')
                              ) ||
                                Common.CheckIsNotNull(
                                  Common.GetObjectValue(days, 'agendaLastName')
                                ) ||
                                Common.CheckIsNotNull(
                                  Common.GetObjectValue(days, 'agendaJobTitle')
                                ) ||
                                Common.CheckIsNotNull(
                                  Common.GetObjectValue(days, 'agendaCompany')
                                )
                            "
                            class="table table-content"
                          >
                            <thead>
                              <tr>
                                <th
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaFirstName'
                                      )
                                    )
                                  "
                                >
                                  First Name
                                </th>
                                <th
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaLastName'
                                      )
                                    )
                                  "
                                >
                                  Last Name
                                </th>
                                <th
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaJobTitle'
                                      )
                                    )
                                  "
                                >
                                  Job Title
                                </th>
                                <th
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaCompany'
                                      )
                                    )
                                  "
                                >
                                  Company
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaFirstName'
                                      )
                                    )
                                  "
                                >
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "agendaFirstName"
                                    )
                                  }}
                                </td>
                                <td
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaLastName'
                                      )
                                    )
                                  "
                                >
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "agendaLastName"
                                    )
                                  }}
                                </td>
                                <td
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaJobTitle'
                                      )
                                    )
                                  "
                                >
                                  {{
                                    Common.GetObjectValue(
                                      days,
                                      "agendaJobTitle"
                                    )
                                  }}
                                </td>
                                <td
                                  v-if="
                                    Common.CheckIsNotNull(
                                      Common.GetObjectValue(
                                        days,
                                        'agendaCompany'
                                      )
                                    )
                                  "
                                >
                                  {{
                                    Common.GetObjectValue(days, "agendaCompany")
                                  }}
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <table
                            v-if="
                              Common.GetObjectValue(
                                days,
                                'agendaDescriptionDetail'
                              ) == ConstantDescription.Panel_Discussion
                            "
                            class="table table-content"
                          >
                            <thead>
                              <tr>
                                <th></th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Job Title</th>
                                <th>Company</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr v-for="panel in days.paneList">
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      panel,
                                      "isPanelist"
                                    ) == "1"
                                      ? "Panelist"
                                      : "Moderator"
                                  }}
                                </td>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      panel,
                                      "panelistFirstName"
                                    )
                                  }}
                                </td>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      panel,
                                      "panelistLastName"
                                    )
                                  }}
                                </td>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      panel,
                                      "panelistJobTitle"
                                    )
                                  }}
                                </td>
                                <td>
                                  {{
                                    Common.GetObjectValue(
                                      panel,
                                      "panelistCompany"
                                    )
                                  }}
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
              <!-- Section end -->
              <!-- Section -->
              <!-- Section end -->
              <div class="footer">
                <p>FIBS</p>
              </div>
            </div>
          </body>
        </html>
      </section>
    </vue-html2pdf>
    <footer>
      <ul class="footer-menu">
        <li><a href="javascript:;">Terms of use</a></li>
        <li><a href="javascript:;">Privacy policy </a></li>
        <li><a href="javascript:;">Cookie policy</a></li>
      </ul>
    </footer>
    <modal class="event-detail-modal" :showModal="showSourceDialog">
      <div slot="body" class="manage-profile">
        <form class="formBox">
          <div class="row">
            <div class="col-sm-12 col-md-12 col-lg-12">
              <div class="form-group">
                <h2>Select Your Profile</h2>
                <ul class="add-profile">
                  <li
                    v-for="profile in currentProfiles"
                    v-bind:key="profile.accountId"
                  >
                    <input
                      type="checkbox"
                      id="checkAll"
                      class="form-check-input"
                      :value="profile.accountId"
                      v-model="AddedAccounts"
                    />
                    <figure v-if="profile.profileImage !== null">
                      <img
                        class="img-fluid"
                        :src="
                          baseURL +
                            '/Images/AttendeeProfile/' +
                            profile.profileImage
                        "
                        style="height: -webkit-fill-available; width: 100px"
                        alt=""
                      />
                    </figure>
                    <figure v-else>
                      <img
                        class="img-fluid"
                        src="static/images/dummy-img.png"
                        style="width: 100%"
                        alt=""
                      />
                    </figure>
                    <span>{{ profile.jobTitle }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </form>
      </div>
      <div slot="footer" class="form-group">
        <input
          type="button"
          class="btn btn-custom full-width"
          name="Select"
          value="submit"
          @click="closeSourceDialog"
        />
      </div>
    </modal>
  </div>
</template>
<script>
import axios from "axios";
import Nav from "../components/Layouts/Nav";
import Modal from "modal-vue";
import moment from "moment";
import VueSlickCarousel from "vue-slick-carousel";
import Sidebar from "../components/Layouts/Sidebar";
import "vue-slick-carousel/dist/vue-slick-carousel.css";
import "vue-slick-carousel/dist/vue-slick-carousel-theme.css";
import VCalendar from "v-calendar/lib/components/calendar.umd";
import VueHtml2pdf from "vue-html2pdf";
import "jquery/dist/jquery.min.js";
// Datatable Modules
import "datatables.net-dt/js/dataTables.dataTables";
import "datatables.net-dt/css/jquery.dataTables.min.css";
import "datatables.net-buttons/js/dataTables.buttons.js";
import "datatables.net-buttons/js/buttons.flash.js";
import "datatables.net-buttons/js/buttons.html5.js";
import "datatables.net-buttons/js/buttons.print.js";
// import jsZip from 'jszip'
import $ from "jquery";
export default {
  components: { VueHtml2pdf, Modal, Nav, VueSlickCarousel, VCalendar, Sidebar },
  data: function() {
    return {
      htmlToPdfOptions: {
        margin: [2, 2, 2, 2],
        filename: "Event detail.pdf",
        html2canvas: {
          dpi: 192,
          scale: 4,
          letterRendering: true,
          useCORS: true
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      },
      IsBlockMeeting: false,
      showSourceDialog: false,
      EnquryOptionOpen: false,
      Options: [
        { id: 1, value: "Payment Issue" },
        { id: 2, value: "Registration Issue" },
        { id: 3, value: "Having issue in booking meeting slot" },
        { id: 4, value: "Getting print for meeting" },
        { id: 5, value: "others" }
      ],
      eventTitle: "",
      meetingProfiles: [],
      currentProfiles: [],
      meetingcurrentprofile: {},
      currentPackage: 0,
      baseURL: "",
      eventDescription: "",
      eventBudget: "",
      attendees: 0,
      IsDisabledButton: false,
      eventDate: "",
      eventDates: [],
      eventStart: "",
      eventDuration: "",
      sponsors: {},
      users: [],
      packages: [],
      eventCover: "",
      eventLogo: "",
      activeTab: false,
      publicPath: "",
      location: "",
      Subject: "",
      SubjectOption: "",
      Message: "",
      AttendedEvents: {},
      EventMeetings: {},
      PreviousEvents: {},
      budgetCurrency: "",
      PreviousMeetings: {},
      locationdetails: {},
      intervals: [],
      intineraries: [],
      StartIntervals: [],
      EndIntervals: [],
      meetingBookDate: "",
      meetingBookStart: "",
      meetingBookEnd: "",
      currentUserId: "",
      createdBy: "",
      mode: "single",
      cuurentprofile: {},
      selectedDate: null,
      attrs: [],
      MeetingSlots: [],
      availabledates: [],
      attrsget: [],
      settings: {
        dots: true,
        dotsClass: "slick-dots custom-dot-class",
        edgeFriction: 0.35,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
      },
      currentUserName: "",
      currentUserIdView: 0,
      ActiveProfile: 0,
      currentprofile: {},
      Profiles: [],
      prevuser: {},
      nextuser: {},
      IsRegistered: 0,
      IsPaid: false,
      AddedAccounts: [],
      GetCompleteEventDetails: {},
      Common: Common,
      ConstantDescription: ConstantDescription,
      AttendeeSearchName: "",
      AttendeeSearchCompany: "",
      AttendeeSearchLocation: "",
      notificationSystem: {
        options: {
          success: {
            position: "topRight",
            messageColor: "white",
            titleColor: "white",
            backgroundColor: "green"
          },
          failure: {
            position: "topRight",
            messageColor: "white",
            titleColor: "white",
            backgroundColor: "#DC143C"
          }
        }
      },
      SlotsDate: "",
      allowMeeting: true,
      IsCurrentUserAllowMeeting: false
    };
  },
  created() {
    let app = this;
    app._GetCompleteEventDetails();
    axios
      .get("attendee/get/eventbyid/" + localStorage.getItem("eventId"))
      .then(function(response) {
        let eventFormattedDate = response.data.singleEvent.eventDate;
        app.eventDates = response.data.singleEvent.eventDates;
        let eventEndTime = moment(response.data.singleEvent.end);
        app.eventTitle = response.data.singleEvent.title;
        app.eventDescription = response.data.singleEvent.description;
        app.eventBudget = response.data.singleEvent.budget;
        app.budgetCurrency = response.data.singleEvent.budgetCurrency;
        app.eventDate = eventFormattedDate;
        app.eventStart = response.data.singleEvent.eventStartTime;
        app.meetingSlot = "";
        app.meetingInterval = "";
        app.eventDuration =
          moment
            .duration(eventEndTime.diff(response.data.singleEvent.start))
            .asDays() + 1;
        app.sponsors = response.data.singleEvent.sponsor;
        app.eventCover = `${axios.defaults.baseURL}/${Common.GetUploadPath(
          UploadPath.CompanyCover
        )}/${response.data.singleEvent.cover}`;
        app.eventLogo = `${axios.defaults.baseURL}/${Common.GetUploadPath(
          UploadPath.CompanyLogo
        )}/${response.data.singleEvent.logo}`;
        app.publicPath = axios.defaults.baseURL;
        app.createdBy = response.data.singleEvent.createdBy;
        app.currentUserId = parseInt(localStorage.getItem("UserId"));
        app.intineraries = response.data.singleEvent.eventItinenrary;
        app.baseURL = axios.defaults.baseURL;
        response.data.singleEvent.mettingDays.forEach(element => {
          var dateParts = moment(element.date, "DD-MM-YYYY");
          var datejava = new Date(
            dateParts.format("Y"),
            dateParts.format("M") - 1,
            dateParts.format("D")
          );
          app.availabledates.push(datejava);
        });
        app.geteventmeetings(app2 => {
          response.data.singleEvent.mettingDays.forEach(element => {
            var dateParts = moment(element.date, "DD-MM-YYYY");
            var datejava = new Date(
              dateParts.format("Y"),
              dateParts.format("M") - 1,
              dateParts.format("D")
            );
            let eachday = {
              key: element.date,
              bar: true,
              dates: datejava
            };
            app2.attrs.push(eachday);
            app2.getmettingdata(element.date);
          });
        });
      })
      .catch();
    this.IsAllowMeeting();
    this.getpackages();
    this.getlocation();
    this.getCurrentUserProfiles();
  },
  methods: {
    SearchAttende() {
      let app = this;
      axios
        .get(
          "attendee/get/SearchAttende?eventId=" +
            localStorage.getItem("eventId") +
            "&Search=" +
            app.AttendeeSearchCompany
        )
        .then(function(response) {
          console.log(response);
          app.users = response.data.data;
        })
        .catch(e => {
          app.users = [];
        });
    },
    Download() {
      this.$refs.html2Pdf.generatePdf();
    },
    _GetCompleteEventDetails() {
      let app = this;
      axios
        .get(
          "attendee/get/GetCompleteEventDetails/" +
            localStorage.getItem("eventId")
        )
        .then(function(response) {
          app.GetCompleteEventDetails = response.data.GetCompleteEventDetails;
          app.htmlToPdfOptions.filename = `${response.data.GetCompleteEventDetails.getEvents.title}.pdf`;
        })
        .catch();
    },
    getCurrentUserProfiles() {
      let app = this;
      axios
        .get(
          axios.defaults.baseURL +
            "/attendee/get/userallprofile/" +
            localStorage.getItem("UserId")
        )
        .then(function(response) {
          app.currentProfiles = response.data.data;
        });
    },
    IsAllowMeeting() {
      let app = this;
      axios
        .get(
          axios.defaults.baseURL +
            "/attendee/get/IsAllowMeeting?EventId=" +
            localStorage.getItem("eventId")
        )
        .then(function(response) {
          app.IsCurrentUserAllowMeeting = true;
        });
    },
    getsponsors() {
      let app = this;
      axios
        .get("attendee/get/eventsponsor/" + localStorage.getItem("eventId"))
        .then(function(response) {
          app.sponsors = response.data.sponsor;
        })
        .catch();
    },
    getdelegetes() {
      let app = this;
      if (app.users.length === 0) {
        axios
          .get("attendee/get/eventdelegetes/" + localStorage.getItem("eventId"))
          .then(function(response) {
            app.users = response.data.data;
            setTimeout(function() {
              $("#example").DataTable({
                bPaginate: false,
                bLengthChange: false,
                bInfo: false,
                bFilter: false,
                pageLength: 100,
                order: [[0, "desc"]]
              });
            }, 1000);
          })
          .catch();
      }
    },
    getlocation() {
      let app = this;
      axios
        .get("attendee/get/eventaddress/" + localStorage.getItem("eventId"))
        .then(function(response) {
          var loc = response.data.data;
          app.location =
            "https://maps.google.com/maps/embed?q=" +
            loc.addressone.replace(/\s/g, "+") +
            "+" +
            loc.addresstwo.replace(/\s/g, "+") +
            "+" +
            loc.city +
            "+" +
            loc.state;
          app.locationdetails = loc;
        })
        .catch();
    },
    MettingCalendarDetailed() {
      this.$router.push({ name: "MeetingCalendar" });
    },
    getpackages() {
      let app = this;
      axios
        .get("attendee/get/eventpackages/" + localStorage.getItem("eventId"))
        .then(function(response) {
          console.log(response.data.packages);
          app.packages = response.data.packages;
          app.IsRegistered = response.data.packages.filter(
            x => x.isRegistered > 0
          )
            ? response.data.packages.filter(x => x.isRegistered > 0)[0]
                .isRegistered
            : 0;
          app.IsPaid = response.data.packages.filter(x => x.isPaid === true)
            ? response.data.packages.filter(x => x.isPaid === true)[0].isPaid
            : false;
        })
        .catch();
    },
    optionSelected(e) {
      if (e.currentTarget.value === "5") {
        this.EnquryOptionOpen = true;
      } else {
        this.EnquryOptionOpen = false;
      }
    },
    closeSourceDialog() {
      this.showSourceDialog = false;
      let app = this;
      let config = {
        headers: { "Content-Type": "application/json; charset=utf-8" }
      };
      this.$swal
        .fire({
          position: "center",
          icon: "success",
          title: "Pay Now",
          showConfirmButton: true,
          text:
            "Welcome to " +
            app.eventTitle +
            "  from " +
            app.eventDate +
            " in " +
            app.locationdetails.city +
            "." +
            app.locationdetails.addresstwo +
            " Your registration has been well received, in case of any issues, we will be in touch shortly.Invoice and payment instructions  conferences shall be sent to your email"
        })
        .then(result => {
          if (result.isConfirmed) {
            let jsondata = {
              EventId: localStorage.getItem("eventId"),
              PackageId: app.currentPackage,
              AccountIds: app.AddedAccounts
            };
            axios
              .post(
                "/attendee/add/registerpackage",
                JSON.stringify(jsondata),
                config
              )
              .then(success => {
                app.getpackages();
                this.$swal.fire({
                  position: "center",
                  icon: success.data.success ? "success" : "error",
                  title: success.data.message,
                  showConfirmButton: false,
                  timer: 1500
                });
              })
              .catch(error => {
                this.$swal.fire({
                  position: "center",
                  icon: "error",
                  title: error,
                  showConfirmButton: false,
                  timer: 1500
                });
              });
          }
        });
    },
    addDelegates(id) {
      var app = this;
      app.currentPackage = id;
      this.showSourceDialog = true;
    },
    viewprofile(Id, Name, allowMeeting) {
      let app = this;
      app.allowMeeting = allowMeeting && app.IsCurrentUserAllowMeeting;
      if (!app.IsPaid) {
        app.$toast.show(
          "You must pay in advance to see a profile and schedule a meeting.",
          "Error",
          app.notificationSystem.options.failure
        );
        return false;
      }
      let EventId = localStorage.getItem("eventId");
      var itemof = app.users.filter(x => x.id === Id)[0];
      var pos = app.users.indexOf(itemof);
      var next = pos + 1;
      var prev = pos - 1;
      if (prev < 0) {
        app.prevuser = null;
      } else {
        app.prevuser = app.users[prev];
      }
      if (next > app.users.length - 1) {
        app.nextuser = null;
      } else {
        app.nextuser = app.users[next];
      }
      if (Id !== 0) {
        axios
          .get(
            axios.defaults.baseURL +
              "/attendee/get/geteventmultipleprofile/" +
              Id +
              "/" +
              EventId
          )
          .then(response => {
            app.currentUserName = Name;
            app.currentUserIdView = Id;
            app.Profiles = response.data.data;
            app.currentprofile = response.data.data[0];
            app.ActiveProfile = response.data.data[0].id;
            app.IsBlockMeeting = response.data.data[0].isBlockMeeting;
            app.activeTab = true;
            app.Profiles.forEach(element => {
              element.companyPhone = element.companyPhone.split(",");
            });
          })
          .catch(error => {});
      }
    },
    changeProfile(Id) {
      var app = this;
      app.currentprofile = app.Profiles.filter(x => x.id === Id)[0];
      app.ActiveProfile = Id;
    },
    profileclose() {
      let app = this;
      app.activeTab = false;
    },
    AddBookMark(Id) {
      let app = this;
      axios
        .get("attendee/add/bookmark/" + Id)
        .then(function(response) {
          app.$swal.fire({
            position: "center",
            icon: response.data.success ? "success" : "error",
            title: response.data.message,
            showConfirmButton: false,
            timer: 1500
          });
        })
        .catch();
    },
    GoToMessage(Id) {
      this.$router.push({ path: "Messages?Id=" + Id });
    },
    previousmetting() {
      let app = this;
      axios
        .get("attendee/get/previousmeetings/" + app.cuurentprofile.id)
        .then(function(response) {
          app.PreviousMeetings = response.data.data;
        })
        .catch();
    },
    attendedeevents() {
      let app = this;
      axios
        .get("attendee/get/attendedevents/" + app.cuurentprofile.id)
        .then(function(response) {
          app.AttendedEvents = response.data.data;
        })
        .catch();
    },
    previousevents() {
      let app = this;
      axios
        .get("attendee/get/previousevents/" + app.cuurentprofile.id)
        .then(function(response) {
          app.PreviousEvents = response.data.data;
        })
        .catch();
    },
    geteventmeetings(callback) {
      let app = this;
      axios
        .get("attendee/get/meetings/" + localStorage.getItem("eventId"))
        .then(function(response) {
          app.EventMeetings = response.data.data;
          console.log(app.EventMeetings);
          if (callback) callback(app);
        })
        .catch();
    },
    getmettingdata(date) {
      let app = this;
      let todo = "";
      var data = app.EventMeetings.filter(x => x.mettingDate === date);
      data.forEach(element => {
        let str =
          element.bookedBy +
          " boooked meeting at " +
          element.slot +
          " for " +
          element.bookedFor +
          " ";
        todo = todo + str;
        if (todo !== "") {
          var dateParts = moment(date);
          var datejava = new Date(
            dateParts[2],
            parseInt(dateParts[1]) - 1,
            dateParts[0]
          );
          var datet = new Date(datejava);
          let att = {
            dates: datet,
            dot: {
              color: "blue"
            },
            popover: {
              label: todo
            },
            customData: todo
          };
          app.attrsget.push(att);
        }
      });
    },
    addMeetng() {
      let app = this;
      app.MeetingSlots = [];
      app.IsDisabledButton = true;
      let config = { headers: { "Content-Type": "multipart/form-data" } };
      let formData = new FormData();
      formData.append("eventId", parseInt(localStorage.getItem("eventId")));
      formData.append("eventDate", app.meetingBookDate);
      formData.append("slot", app.meetingBookSlot);
      formData.append("userId", app.currentprofile.id);
      axios
        .post("/attendee/add/meeting", formData, config)
        .then(success => {
          this.$swal.fire({
            position: "center",
            icon: success.data.success ? "success" : "error",
            title: success.data.message,
            showConfirmButton: true
          });
          document.getElementById("bookmeetingcalendarclose").click();
          app.activeTab = false;
        })
        .catch(errors => {
          this.$swal.fire({
            position: "center",
            icon: "error",
            title: errors,
            showConfirmButton: true
          });
        });
      return false;
    },
    bookmetting(event) {
      let app = this;
      app.MeetingSlots = [];
      app.IsDisabledButton = false;
      let { year, month, day } = event;
      let currentdate2 =
        ("0" + day).slice(-2) + "/" + ("0" + month).slice(-2) + "/" + year;
      app.meetingBookDate = currentdate2;
      axios
        .get(
          "attendee/get/meetingstime?UserId=" +
            app.currentprofile.id +
            "&EventId=" +
            localStorage.getItem("eventId") +
            "&EventDate=" +
            currentdate2
        )
        .then(function(response) {
          app.MeetingSlots = response.data.singleEvent;
          app.SlotsDate = currentdate2;
        })
        .catch(function(response) {
          app.$toast.show(
            response.response.data.message,
            "Error",
            app.notificationSystem.options.failure
          );
        });
    },
    changeStart(event) {
      let app = this;
      app.meetingBookSlot = event.target.value;
    },
    changeEnd(event) {
      let app = this;
      app.meetingBookEnd = event.target.value;
    },
    SetTitle() {
      return "Qamar";
    }
  }
};
</script>
<style type="text/css">
.main-print .header-sction img {
  width: 98px;
}

.main-print {
  background-color: white;
}

.main-print .header-sction p:first-child {
  color: #a90202;
}

.main-print p {
  font-family: Poppins, sans-serif;
  font-size: 10px;
  font-weight: 500;
  line-height: 12px;
  letter-spacing: 0em;
  text-align: left;
  margin-bottom: 5px;
}

.main-print .header-sction p:last-child {
  color: #003965;
}

.event-sec h3 {
  font-family: Poppins, sans-serif;
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
  letter-spacing: 0em;
  text-align: left;
  margin: 0;
  border-radius: 25px;
  width: 50px;
  height: 49px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  background: #000000;
}

.main-print .section p {
  font-size: 8px;
  line-height: 12px;
  margin: 0;
  padding: 4px 1em;
}

.section-table th {
  font-family: Poppins, sans-serif;
  font-size: 8px;
  font-weight: 500;
  line-height: 12px;
  letter-spacing: 0em;
  text-align: left;
  color: #017ddd;
  padding: 0px 12px;
}

.section-table td {
  font-family: Poppins, sans-serif;
  font-size: 7px;
  font-weight: 400;
  line-height: 11px;
  letter-spacing: 0em;
  text-align: left;
  padding: 0px 12px;
  border: transparent;
}

.section {
  border: 1px solid #969696;
  border-radius: 5px;
}

.section-table thead {
  background-color: #eee;
}

table.table.table-content {
  margin: 0;
}

.row.header-sction div {
  margin: 10px;
  padding: 0;
}

.row {
  margin: 0;
}

.section-table tr {
  border: transparent;
}

.event-sec,
.section {
  margin: 10px;
}

hr {
  margin: 0;
}

.event-sec div.col-1 {
  max-width: 5%;
  padding-left: 0;
}

.row.event-header {
  align-items: center;
}

.footer.fixed-bottom p {
  text-align: center;
  background: #003963;
  color: #fff;
  padding: 10px;
}

a.disabled {
  pointer-events: none;
  cursor: default;
}

.disabledbookmark {
  pointer-events: none;
  cursor: default;
}

.disabledbookmark em {
  color: gray;
}
</style>
