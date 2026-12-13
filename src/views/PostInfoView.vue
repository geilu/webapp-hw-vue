<script setup>
import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
import { useRoute } from "vue-router";

const route = useRoute();

// todo: read post info using its id, sub placeholders with its data
// eslint-disable-next-line no-unused-vars
const id = route.params.id; // string, e.g. "42"
</script>
<template>
  <div>
    <PageHeader />
    <main class="card-page">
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
