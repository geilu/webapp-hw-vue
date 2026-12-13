<script setup>
import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
</script>
<template>
  <div>
    <PageHeader />
    <main class="card-page">
      <div class="card">
        <h2>Add a post</h2>
        <div class="add-post-form-row">
          <p>Body</p>
          <textarea class="body-textarea" />
        </div>
        <button class="add-post-button">Add</button>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style>
@import "../assets/styles.css";
.add-post-form-row {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  gap: 1em;
}
.body-textarea {
  width: 100%;
  height: 6em;
  font-size: 1rem;
}
.add-post-button {
  align-self: flex-end;
}
</style>
