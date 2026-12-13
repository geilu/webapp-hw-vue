<script setup>
import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
</script>
<template>
  <div>
    <PageHeader />
    <main class="post-info-page">
      <div class="post-info-card">
        <h2 class="card-header">Post by {username}</h2>
        {img here if present}
        <p>{post body}</p>
        <div class="post-info-button-row">
          <button>Update</button>
          <button>Delete</button>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style>
@import "../assets/styles.css";
.post-info-page {
  display: flex;
  flex-direction: column;
  min-height: 80vh;
  align-items: center;
  justify-content: center;
}
.post-info-card {
  background-color: #c8e5fa;
  padding: 2em;
  border-radius: 8px;
  max-width: 24em;
  width: 100%;
  text-align: left;
}
.post-info-button-row {
  display: flex;
  width: 100%;
  flex-direction: row;
  row-gap: 1em;
  align-items: center;
  justify-content: space-evenly;
}
.card-header {
  margin: 0 0 0.5em;
}
</style>
