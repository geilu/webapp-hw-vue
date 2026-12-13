<script setup>
import PageHeader from "../components/PageHeader.vue";
import { useRouter } from "vue-router";
import PageFooter from "@/components/PageFooter.vue";

const router = useRouter();

function onSubmit() {
  router.push(".");
}
</script>

<template>
  <div>
    <PageHeader activeTab="login" />
    <div class="card-page">
      <h1>Log in</h1>
      <form class="sl-form" @submit.prevent="onSubmit">
        <div class="sl-form-row">
          <p>Email</p>
          <input
            type="email"
            placeholder="user@example.com"
            class="sl-input"
            required
          />
        </div>
        <div class="sl-password-container">
          <div class="sl-form-row">
            <p>Password</p>
            <input
              type="password"
              placeholder="Password"
              class="sl-input"
              required
            />
          </div>
        </div>
        <div class="login-buttons-row">
          <button type="submit" class="sl-button">Log in</button>
          <p>or</p>
          <a class="signup-button" href="/#/signup">Sign up</a>
        </div>
      </form>
    </div>
    <PageFooter></PageFooter>
  </div>
</template>

<style>
@import "../assets/styles.css";
.login-buttons-row {
  display: flex;
  width: 100%;
  flex-direction: row;
  row-gap: 1em;
  align-items: center;
  justify-content: space-evenly;
}
.signup-button {
  display: block;
  background-color: var(--button-cta);
  text-decoration: none;
  color: white;
  padding: 0.5em 1em;
  font-size: 16px;
  border-radius: 6px;
  font-weight: 800;
  cursor: pointer;
}
.signup-button:hover {
  background-color: var(--button-cta-hover);
}
</style>
