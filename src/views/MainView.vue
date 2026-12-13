<script setup>
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
import PageHeader from "../components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
import PostList from "../components/PostList.vue";
import router from "@/router";

const store = useStore();
const posts = computed(() => store.state.posts);

onMounted(() => {
  store.dispatch("fetchPosts");
});

function handleLike(postId) {
  store.commit("likePost", postId);
}
function goToAddPost() {
  router.push("/post/new");
}

// function resetLikes() {
//   store.commit("resetLikes");
// }

console.log(posts.value);
</script>

<template>
  <div>
    <PageHeader activeTab="home" />
    <div class="content-center">
      <section id="post-list" class="post-list">
        <PostList
          v-for="post in posts"
          :key="post.id"
          :post="post"
          :likes="post.likes ?? 0"
          @like="handleLike"
        />
      </section>
      <div class="button-row">
        <!--     <button v-on:click="resetLikes">Reset likes</button>-->
        <button @click="goToAddPost">Add post</button>
        <button @click="store.dispatch('deleteAllPosts')">Delete all</button>
      </div>
    </div>
    <PageFooter></PageFooter>
  </div>
</template>
<style scoped>
@import "../assets/styles.css";
.post-list {
  display: flex;
  flex-direction: column;
  gap: 2em;
  width: 100%;
  max-width: 50em;
}

.content-center {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
