<script setup>
import { ref, onMounted } from "vue";
import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
import { useRoute, useRouter } from "vue-router";
import { getPost, updatePost, deletePost } from "../../server/api/posts";

const route = useRoute();
const router = useRouter();
const id = route.params.id;

const post = ref(null);
const body = ref("");
const error = ref("");
const loading = ref(true);

onMounted(async () => {
  try {
    post.value = await getPost(id);
    body.value = post.value.content; // editable copy of the text
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});

async function update() {
  error.value = "";
  if (!body.value.trim()) {
    error.value = "Post body can't be empty.";
    return;
  }
  try {
    await updatePost(id, {
      post_content: body.value,
      image_url: post.value.imageUrl, // pass the existing value through unchanged
    });
    router.push("/");
  } catch (e) {
    error.value = e.message;
  }
}

async function remove() {
  error.value = "";
  try {
    await deletePost(id);
    router.push("/");
  } catch (e) {
    error.value = e.message;
  }
}

// todo: read post info using its id, sub placeholders with its data
// eslint-disable-next-line no-unused-vars
</script>
<template>
  <div>
    <PageHeader />
    <main class="card-page">
      <div class="post-info-card">
        <p v-if="loading">Loading...</p>
        <p v-if="error" class="error">{{ error }}</p>
        <template v-if="post">
          <h2 class="card-header">Post by {{ post.author.username }}</h2>
          <textarea v-model="body" class="body-textarea" />
          <div class="post-info-button-row">
            <button @click="update">Update</button>
            <button @click="remove">Delete</button>
          </div>
        </template>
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
.body-textarea {
  width: 100%;
  height: 6em;
  font-size: 1rem;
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
