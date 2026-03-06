<template>
  <div>

    <h2>Get all projects</h2>

    <p>
      <button @click="logout">
        Logout
      </button>
    </p>

    <h4>จำนวน project {{ projects.length }}</h4>

    <p>
      <button @click="navigateTo({ name: 'projects-create' })">
        สร้าง project
      </button>
    </p>

    <div v-for="project in projects" :key="project.id">

      <p>id: {{ project.id }}</p>

      <p>title: {{ project.title }}</p>

      <p>content: {{ project.content }}</p>

      <p>category: {{ project.category }}</p>

      <p>status: {{ project.status }}</p>

      <p>

        <button
          @click="navigateTo({ name: 'project', params: { projectId: project.id } })"
        >
          ดู project
        </button>

        <button
          @click="navigateTo({ name: 'project-edit', params: { projectId: project.id } })"
        >
          แก้ไข project
        </button>

        <button
          @click="deleteProject(project.id)"
        >
          ลบข้อมูล
        </button>

      </p>

      <hr>

    </div>

  </div>
</template>

<script>
import ProjectsService from '../../services/ProjectsService'

export default {

  data () {
    return {
      projects: []
    }
  },

  async created () {
    this.refreshData()
  },

  methods: {

    logout () {

      this.$store.dispatch('setToken', null)
      this.$store.dispatch('setBlog', null)

      this.$router.push({ name: 'login' })

    },

    navigateTo (route) {

      this.$router.push(route)

    },

    async deleteProject (id) {

      if (!confirm('Want to delete?')) return

      try {

        console.log("DELETE ID:", id)

        await ProjectsService.delete(id)

        this.refreshData()

      } catch (err) {

        console.error(err)
        alert('Delete failed')

      }

    },

    async refreshData () {

      try {

        const res = await ProjectsService.index()

        this.projects = res.data

        console.log('projects:', this.projects)

      } catch (err) {

        console.error(err)

      }

    }

  }

}
</script>

<style scoped>
</style>