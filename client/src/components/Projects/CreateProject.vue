<template>
  <div class="container">
    <h1>Create Project</h1>
    <form v-on:submit.prevent="createProject">
      <div class="mb-3">
        <label class="form-label">Title:</label>
        <input type="text" v-model="project.title" class="form-control" placeholder="Enter project title">
      </div>

      <div class="mb-3">
        <label class="form-label">Upload Images:</label>
        <upload-image @uploaded="onUploaded"></upload-image>
      </div>

      <div class="mb-3">
        <label class="form-label">Thumbnail:</label>
        <transition name="fade">
          <div class="thumbnail-pic" v-if="project.thumbnail != 'null'">
            <img :src="BASE_URL + project.thumbnail" alt="thumbnail">
          </div>
        </transition>
      </div>

      <div class="mb-3">
        <transition-group tag="ul" name="fade" class="pictures">
          <li v-for="picture in pictures" :key="picture.id">
            <div class="img-wrapper">
              <img :src="BASE_URL + picture.name" alt="picture image">
            </div>
            <div class="btn-wrapper">
              <button class="btn btn-sm btn-info me-1" v-on:click.prevent="useThumbnail(picture.name)">Thumbnail</button>
              <button class="btn btn-sm btn-danger" v-on:click.prevent="delFile(picture)">Delete</button>
            </div>
          </li>
        </transition-group>
        <div class="clearfix"></div>
      </div>

      <div class="mb-3 editor-wrapper">
        <label class="form-label">Content:</label>
        <ckeditor :editor="editor" v-model="project.content" :config="editorConfig"></ckeditor>
      </div>

      <div class="mb-3">
        <label class="form-label">Category:</label>
        <input type="text" v-model="project.category" class="form-control">
      </div>

      <div class="mb-3">
        <label class="form-label">Status:</label>
        <input type="text" v-model="project.status" class="form-control">
      </div>

      <button type="submit" class="btn btn-primary">Create Project</button>
    </form>
  </div>
</template>

<script>
import ProjectsService from '../../services/ProjectsService'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import UploadService from '../../services/UploadService'
import UploadImage from '../Utils/Upload.vue'

export default {
  components: {
    UploadImage
  },
  data() {
    return {
      editor: ClassicEditor,
      editorConfig: {
        licenseKey: 'GPL',
        toolbar: ['heading', 'bold', 'italic', '|', 'link', 'bulletedList', 'numberedList', 'blockQuote']
      },
      project: {
        title: '',
        thumbnail: 'null',
        pictures: 'null',
        content: '',
        category: '',
        status: 'saved'
      },
      pictures: [],
      pictureIndex: 0,
      BASE_URL: 'http://localhost:8081/assets/uploads/'
    }
  },
  methods: {
    onUploaded(fileData) {
      this.pictureIndex++
      const pictureJSON = {
        id: this.pictureIndex,
        name: fileData.filename
      }
      this.pictures.push(pictureJSON)
    },

    useThumbnail(filename) {
      this.project.thumbnail = filename
    },

    async delFile(picture) {
      let result = confirm("Want to delete?")
      if (result) {
        try {
          await UploadService.delete(picture.name)
          this.pictures = this.pictures.filter(p => p.id !== picture.id)
        } catch (err) {
          console.log(err)
        }
      }
    },

   async createProject() {

  // ถ้ามีรูปให้แปลงเป็น JSON
  if (this.pictures.length > 0) {
    this.project.pictures = JSON.stringify(this.pictures)
  } else {
    this.project.pictures = null
  }

  // ถ้าไม่มี thumbnail
  if (!this.project.thumbnail || this.project.thumbnail === 'null') {
    this.project.thumbnail = null
  }

  try {

    await ProjectsService.post(this.project)

    // ไปหน้า projects
    this.$router.push('/projects')

  } catch (err) {

    console.log(err)
    alert("Create project failed")

  }

}
  }
}
</script>

<style scoped>
.editor-wrapper {
  text-align: left;
}

:deep(.ck-editor__editable) {
  min-height: 300px;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
}

.thumbnail-pic img {
  width: 200px;
  border: 1px solid #ddd;
  padding: 5px;
  margin-bottom: 10px;
}

ul.pictures {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
}

ul.pictures li {
  margin-right: 20px;
  margin-bottom: 20px;
  border: 1px solid #eee;
  padding: 10px;
  text-align: center;
}

ul.pictures li img {
  max-width: 180px;
  height: auto;
  margin-bottom: 5px;
}

.clearfix {
  clear: both;
}
</style>