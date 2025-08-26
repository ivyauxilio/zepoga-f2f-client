<template>
    <div class="row">
                                <div class="col-sm-6 col-md-4 col-lg-3">
                                    <div class="form-group">
                                        <label>Sponsor name*</label>
                                        <input v-model="SponsorName" type="text" class="form-control" placeholder="Sponsor name*" v-on:keyup="onSponsorNameChange">
                                    </div>
                                </div>
                                <div class="col-sm-6 col-md-4 col-lg-3">
                                    <div class="form-group">
                                        <label>Sponsor logo</label>
                                        <div class="custom-file">
                                            <input ref="file" type="file" v-on:change="onEventSponsorLogoChange($event)" class="custom-file-input" id="sponsorLogo">
                                            <label class="custom-file-label" for="inputGroupFile01">Sponsor logo</label>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-sm-6 col-md-4 col-lg-3">
                                    <div class="form-group">
                                        <label>Website URL*</label>
                                        <input type="text" v-on:keyup="onSponsorUrlChange" class="form-control" v-model="SponsorUrl" placeholder="Website URL*">
                                    </div>
                                </div>
                                <div class="col-sm-6 col-md-4 col-lg-3">
                                    <div class="form-group">
                                        <a href="javascript:;" v-on:click="closeDialog()" class="delete">Delete</a>
                                    </div>
                                </div>
                            </div>
</template>

<script>
export default {
  data: function () {
    return {
      SponsorLogo: '',
      SponsorName: '',
      SponsorUrl: ''
    }
  },
  name: 'AddEventSponsor',
  props: ['method'],
  methods: {
    closeDialog () {
      this.method()
    },
    onEventSponsorLogoChange (e) {
      this.SponsorLogo = e.target.files[0]
      this.$emit('changeSponsorLogo', this.SponsorLogo)
    },
    onSponsorNameChange (e) {
      this.$emit('changeSponsorName', this.SponsorName)
    },
    onSponsorUrlChange (e) {
      this.$emit('changeSponsorUrl', this.SponsorUrl)
    }
  }
}
</script>
