<template>
  <div class="f2f-wrapper attendees-panel">
    <Nav />
    <div class="100vh">
      <div class="f2f-main">
        <Sidebar />
        <div class="f2f-content-wrapper">
          <div class="f2f-page-bar">
            <ul class="breadcrumb">
              <li class="breadcrumb-item">
                <a href="javascript:;">Dashboard </a>
              </li>
              <li class="breadcrumb-item">Company Profile</li>
            </ul>
          </div>
          <div class="f2f-content-main">
            <div class="company-details">
              <div class="row">
                <div class="col-sm-12 col-md-8 col-lg-9">
                  <div class="company-content">
                    <!-- <div class="banner">
                      <img
                        class="img-fluid"
                        :src="
                          baseURL +
                            '/Images/Company/Cover/' +
                            selectedCompanyCover
                        "
                        alt=""
                      />
                    </div> -->
                    <div class="companyBox">
                      <div class="social">
                        <ul>
                          <li>
                            <a href="javascript:;"
                              ><img src="static/images/facebook-icon.png" alt=""
                            /></a>
                          </li>
                          <li>
                            <a href="javascript:;"
                              ><img src="static/images/twitter-icon.png" alt=""
                            /></a>
                          </li>
                          <li>
                            <a href="javascript:;"
                              ><img src="static/images/linkdin-icon.png" alt=""
                            /></a>
                          </li>
                        </ul>
                      </div>
                      <div class="company-logo">
                        <a href="javascript:;"
                          ><img
                            class="img-fluid"
                            :src="
                              baseURL +
                                'Images/Company/Logo/' +
                                selectedCompanyLogo
                            "
                            alt=""
                        /></a>
                      </div>
                      <div class="company-info">
                        <h4>{{ companyName }}</h4>
                        <ul>
                          <li>
                            <a href="mailto:info@ceva.com">
                              <em class="fas fa-envelope"></em>
                              <span>{{ headQuartersEmailAddress }}</span>
                            </a>
                          </li>
                          <li>
                            <a :href="website" target="_blank">
                              <em class="fas fa-globe"></em>
                              <span>{{ website }}</span>
                            </a>
                          </li>
                          <li>
                            <a href="callto:123456789">
                              <em class="fas fa-phone-alt"></em>
                              <span>{{ headQuarterPhone }}</span>
                            </a>
                          </li>
                          <li>
                            <a href="callto:123456789">
                              <em class="fas fa-fax"></em>
                              <span>{{ regionalOfficePhone }}</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div class="company-text">
                        <p>{{ companyDescription }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="company-tabs">
                    <ul class="nav nav-tabs" id="myTab" role="tablist">
                      <li>
                        <a
                          class="active"
                          data-toggle="tab"
                          href="#Documents"
                          role="tab"
                          >Documents</a
                        >
                      </li>
                    </ul>
                    <div class="tab-content" id="myTabContent">
                      <div
                        class="tab-pane fade"
                        id="Countries"
                        role="tabpanel"
                      ></div>
                      <div class="tab-pane fade" id="Services" role="tabpanel">
                        <div class="servicesBox">
                          <div
                            class="services-content"
                            v-for="service in services"
                            :key="service.id"
                            v-bind:value="service.id"
                          >
                            <h4>{{ service.name }}</h4>
                          </div>
                        </div>
                      </div>
                      <div
                        class="tab-pane fade active show"
                        id="Documents"
                        role="tabpanel"
                      >
                        <div class="documentBox">
                          <div class="row">
                            <div
                              class="col-sm-12 col-md-6 col-lg-3"
                              v-for="specialization in listSpecializations"
                              :key="specialization.id"
                              v-bind:value="specialization.id"
                            >
                              <div class="document-detalis">
                                <img
                                  class="img-fluid"
                                  src="static/images/document-Image.png"
                                  alt=""
                                />
                                <ol>
                                  <li>
                                    <a
                                      target="_blank"
                                      :href="
                                        baseURL +
                                          'Images/Company/Company_Document/' +
                                          specialization.url
                                      "
                                      ><img
                                        class="img-fluid"
                                        src="static/images/download-icon.png"
                                        alt=""
                                    /></a>
                                  </li>
                                </ol>
                                <a
                                  :href="
                                    baseURL +
                                      'Images/Company/Company_Document/' +
                                      specialization.url
                                  "
                                  >{{ specialization.name }}</a
                                >
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-12 col-md-4 col-lg-3">
                  <div class="location">
                    <h6>Location and Time</h6>
                    <iframe
                      :src="location"
                      title="location"
                      width="100%"
                      height="100%"
                      style="border:0;"
                      allowfullscreen=""
                      aria-hidden="false"
                      tabindex="0"
                    ></iframe>
                    <span>{{ headQuarterAddress }}</span>
                  </div>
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
import Nav from "../components/Layouts/Nav";
import Sidebar from "../components/Layouts/Sidebar";
import axios from "axios";
export default {
  components: { Nav, Sidebar },
  name: "CompanyProfile",
  data() {
    return {
      currentCompanies: "",
      selectedCompanyLogo: "",
      selectedCompanyCover: "",
      selectedCompanyLogoSet: "",
      selectedCompanyCoverSet: "",
      categories: [],
      services: [],
      selectedServices: [],
      listSpecializations: [],
      specializations: {
        name: "",
        doc: ""
      },
      companyName: "",
      companyCategory: "",
      comapnyWebsite: "",
      freightManagementSystem: "",
      networks: "",
      credentials: "",
      companyDescription: "",
      headQuarterAddress: "",
      headquartersPhone: "",
      headquartersEmailAddress: "",
      regionalOfficeAddress: "",
      regionalOfficePhone: "",
      whatsapp: "",
      wechat: "",
      microsoftTeams: "",
      linkedIn: "",
      facebook: "",
      location: "",
      email: "",
      baseURL: ""
    };
  },
  beforeCreate() {
    let app = this;
    var a = JSON.parse(localStorage.getItem("user"));
    axios
      .get(
        axios.defaults.baseURL + "/attendee/get/companydetail/" + a.companyId
      )
      .then(function(response) {
        console.log(response);
        var data = response.data.data;
        app.companyCategory = data.categoryId;
        app.selectedCompanyCover = data.cover;
        app.companyDescription = data.description;
        app.documentId = data.documentId;
        app.email = data.email;
        app.facebook = data.facebook;
        app.fax = data.fax;
        app.freightManagementSystem = data.fms;
        app.headQuarterAddress = data.headQuarterAddress;
        app.headQuarterPhone = data.headQuarterPhone;
        app.headQuartersEmailAddress = data.headQuartersEmailAddress;
        app.isActive = data.isActive;
        app.linkedIn = data.linkedIn;
        app.selectedCompanyLogo = data.logo;
        app.microsoftTeams = data.microsoftTeams;
        app.companyName = data.name;
        app.network = data.network;
        app.HeadquartersPhone = data.phone;
        app.regionalOfficeAddress = data.regionalOfficeAddress;
        app.regionalOfficePhone = data.regionalOfficePhone;
        app.serviceId = data.serviceId;
        app.twitterLink = data.twitterLink;
        app.users = data.users;
        app.weChat = data.weChat;
        app.website = data.website;
        app.whatsapp = data.whatsapp;
        app.services = data.services;
        app.listSpecializations = data.specialization;
        app.specializationCount = data.specialization.length;
        app.location =
          "https://maps.google.com/maps/embed?q=" +
          data.headQuarterAddress.replace(/\s/g, "+");
        app.baseURL = axios.defaults.baseURL + "/";
      });
  }
};
</script>
