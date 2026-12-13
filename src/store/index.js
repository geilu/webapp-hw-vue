import { createStore } from "vuex";
import { getPosts, deleteAllPosts } from "../../server/api/posts";

export default createStore({
  state: {
    posts: [],
    postsLoading: false,
    postsError: "",
  },

  getters: {
    postIndexes: (state) => state.posts.map((_, index) => index),
    postAtIndex: (state) => (index) => state.posts[index],
  },

  mutations: {
    setPosts(state, posts) {
      state.posts = posts;
    },
    setPostsLoading(state, loading) {
      state.postsLoading = loading;
    },
    setPostsError(state, error) {
      state.postsError = error;
    },
    likePost(state, postId) {
      const post = state.posts.find((p) => p.id === postId);
      if (post) post.likes = (post.likes ?? 0) + 1;
    },
    resetLikes(state) {
      state.posts.forEach((p) => {
        p.likes = 0;
      });
    },
  },

  actions: {
    async fetchPosts({ commit }) {
      commit("setPostsLoading", true);
      commit("setPostsError", "");

      try {
        const posts = await getPosts();
        commit(
          "setPosts",
          posts.map((p) => ({ ...p, likes: 0 }))
        );
      } catch (error) {
        commit("setPostsError", error.message || "Could not load posts.");
      } finally {
        commit("setPostsLoading", false);
      }
    },
    async deleteAllPosts({ commit }) {
      try {
        await deleteAllPosts();
        commit("setPosts", []);
      } catch (error) {
        commit("setPostsError", error.message || "Could not delete posts.");
      }
    },
  },

  modules: {},
});
