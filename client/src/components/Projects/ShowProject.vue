<template>
  <div v-if="project">

    <h1>Show Project</h1>

    <p>id: {{ project.id }}</p>

    <p>title: {{ project.title }}</p>

    <p>content: {{ project.content }}</p>

    <p>category: {{ project.category }}</p>

    <p>status: {{ project.status }}</p>

    <p>

      <button
        @click="navigateToEdit(project.id)"
      >
        แก้ไข project
      </button>

      <button
        @click="navigateTo('/projects')"
      >
        กลับ
      </button>

    </p>

  </div>
</template>

<script>
import ProjectsService from '../../services/ProjectsService'

export default {

  data () {
    return {
      project: null
    }
  },

  async created () {

    try {

      const projectId = this.$route.params.projectId

      const res = await ProjectsService.show(projectId)

      this.project = res.data

    } catch (error) {

      console.log(error)

    }

  },

  methods: {

    navigateTo (route) {

      this.$router.push(route)

    },

    navigateToEdit (id) {

      this.$router.push({
        name: 'project-edit',
        params: { projectId: id }
      })

    }

  }

}
</script>

<style scoped>
</style>