<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
import { createPost } from "../../server/api/posts";

const router = useRouter();

const body = ref("");
const error = ref("");
const saving = ref(false);

const POSTER_ID = 1;

async function addPost() {
  error.value = "";

  if (!body.value.trim()) {
    error.value = "Post body can't be empty.";
    return;
  }

  saving.value = true;
  try {
    await createPost({
      poster_id: POSTER_ID,
      image_url: null,
      post_content: body.value,
    });
    router.push("/"); // home view refetches posts when it mounts
  } catch (e) {
    error.value = e.message;
  } finally {
    saving.value = false;
  }
}
</script>
<template>
  <div>
    <PageHeader />
    <main class="card-page">
      <div class="card">
        <h2>Add a post</h2>
        <div class="add-post-form-row">
          <p>Body</p>
          <textarea v-model="body" class="body-textarea" />
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <button class="add-post-button" :disabled="saving" @click="addPost">
          {{ saving ? "Adding..." : "Add" }}
        </button>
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
