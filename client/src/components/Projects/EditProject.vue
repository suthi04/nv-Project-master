<template>
  <div class="container">

    <h1>Edit Project</h1>

    <form @submit.prevent="editProject">

      <div class="mb-3">
        <label>Title</label>
        <input v-model="project.title" class="form-control">
      </div>

      <div class="mb-3">
        <label>Content</label>
        <textarea v-model="project.content" class="form-control"></textarea>
      </div>

      <div class="mb-3">
        <label>Category</label>
        <input v-model="project.category" class="form-control">
      </div>

      <div class="mb-3">
        <label>Status</label>
        <input v-model="project.status" class="form-control">
      </div>

      <button class="btn btn-primary">
        Update Project
      </button>

      <button
        type="button"
        class="btn btn-secondary"
        @click="$router.push('/projects')"
      >
        Back
      </button>

    </form>

  </div>
</template>

<script>
import ProjectsService from '../../services/ProjectsService'

export default {

  data () {
    return {
      project: {}
    }
  },

  async created () {

    const projectId = this.$route.params.projectId

    const res = await ProjectsService.show(projectId)

    this.project = res.data

  },

  methods: {

    async editProject () {

      await ProjectsService.put(this.project)

      this.$router.push('/projects')

    }

  }

}
</script>

<style scoped>
.container{
  max-width:600px;
}
</style>