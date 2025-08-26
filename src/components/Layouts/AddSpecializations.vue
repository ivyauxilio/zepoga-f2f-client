<template>
  <div class="row">
    <div class="col-sm-6 col-md-7 col-lg-8">
      <div class="form-group">
       <label>Specializations</label>
       <input type="text" class="form-control" placeholder=""
       v-model="name"
       @change="Change('name')"
       >
       <span class="error" v-if="nameError">Please enter</span>
      </div>
    </div>
    <!--<div class="col-sm-6 col-md-5 col-lg-4">
      <div class="form-group">
        <label>Upload Documents</label>
        <div class="custom-file">
          <input type="file" class="custom-file-input" id="docName"
            @change="onFileChange"
          >
          <label v-if="docName === ''" class="custom-file-label" for="docName">Upload Documents</label>
          <label v-else class="custom-file-label" for="docName">{{docName}}</label>
        </div>
      </div>
        <span class="error" v-if="docError">Please select</span>
    </div>-->
  </div>
</template>

<script>
export default {
  data: function () {
    return {
      name: '',
      doc: '',
      docName: '',
      oridoc: '',
      nameError: false,
      docError: false
    }
  },
  name: 'AddSpecializations',
  props: ['method', 'dataspe'],
  mounted() {
    this.$on('checkvalidation', this.checkvalidation)
    if (this.dataspe != null) {
      this.docName = this.dataspe.documentName
      this.name = this.dataspe.name
    }
  },
  //  watch: {
  //   specdata: function (newValue, oldValue) {
  //     this.docName = newValue.documentName
  //     this.name = newValue.name
  //   }
  // },
  methods: {
    closeDialog () {
      this.method()
    },
    OnChangespecializations() {
      var data = {name: this.name, doc: this.oridoc}
      this.$emit('changespecializations', data)
    },
    checkvalidation () {
      if (this.name.trim() === '') {
        this.nameError = true
      }
      if (this.doc.trim() === '') {
        this.docError = true
      }
      if (!this.nameError && !this.docError) {
          this.OnChangespecializations()
      }
    },
    onFileChange(e) {
      var files = e.target.files || e.dataTransfer.files
      if (!files.length) {
        return
        }
      this.createImage(files[0])
      this.oridoc = files[0]
    },
    createImage(file) {
      var reader = new FileReader()
      var vm = this
      reader.onload = (e) => {
        vm.doc = e.target.result
      }
      reader.readAsDataURL(file)
      vm.docName = file.name
      vm.docError = false
    },
    Change (Type) {
      if (Type === 'name') {
          if (this.nameError !== '') {
            this.nameError = false
          }
      } else if (Type === 'doc') {
          if (this.doc !== '') {
            this.docError = false
          }
      }
    }
  }
}
</script>
