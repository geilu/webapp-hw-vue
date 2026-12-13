<script setup>
import PageHeader from "../components/PageHeader.vue";
import { ref } from "vue";
import { useRouter } from "vue-router";
import PageFooter from "@/components/PageFooter.vue";

const router = useRouter();
const email = ref("");
const username = ref("");
const password = ref("");
const error = ref("");
const serverError = ref("");

async function onSubmit() {
  serverError.value = "";
  error.value = validatePassword(password.value);
  if (error.value) {
    return;
  }

  const ok = await signup();
  if (ok) {
    router.push(".");
  }
}

async function signup() {
  try {
    const res = await fetch("http://localhost:3000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
        username: username.value,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      serverError.value = data.error || "Something went wrong";
      return false;
    }

    localStorage.setItem("token", data.token);
    return true;
  } catch (err) {
    // backend down, network error, or non-JSON response
    serverError.value = "Could not reach the server";
    return false;
  }
}

function validatePassword(password) {
  // specific length 8 <= pw <= 15
  if (password.length < 8 || password.length > 15) {
    return "length should be between 8 and 15";
  }
  // start with an uppercase char (also covers at least 1)
  if (!password.match(/^[A-Z]/)) {
    return "should start with an uppercase character";
  }
  // at least two lowercase chars
  const lowercaseCount = (password.match(/[a-z]/g) || []).length;
  if (lowercaseCount < 2) {
    return "should include at least two lowercase characters";
  }
  // at least one numeric value
  const digitCount = (password.match(/\d/g) || []).length;
  if (digitCount < 1) {
    return "should include at least one number";
  }
  // includes "_"
  if (!password.includes("_")) {
    return "should include an underscore";
  }

  return "";
}
</script>

<template>
  <div>
    <PageHeader activeTab="signup" />
    <div class="card-page">
      <h1>Create an account</h1>
      <form class="sl-form" @submit.prevent="onSubmit">
        <div class="sl-form-row">
          <p>Email</p>
          <input
            v-model="email"
            type="email"
            placeholder="user@example.com"
            class="sl-input"
            required
          />
        </div>
        <div class="sl-form-row">
          <p>Username</p>
          <input
            v-model="username"
            type="text"
            placeholder="johndoe"
            class="sl-input"
            @keydown.space.prevent
            required
          />
        </div>
        <div class="sl-password-container">
          <div class="sl-form-row">
            <p>Password</p>
            <input
              v-model="password"
              type="password"
              placeholder="Password"
              class="sl-input"
              required
            />
          </div>
          <p v-if="error" class="error">Password invalid - {{ error }}</p>
        </div>
        <p v-if="serverError" class="error">{{ serverError }}</p>
        <button type="submit" class="sl-button">Sign up</button>
        <div class="requirements-container">
          <h3>Password requirements</h3>
          <ul class="requirements-list">
            <li>
              <p>Must be between 8 and 15 characters</p>
            </li>
            <li>
              <p>Must include at least one uppercase character</p>
            </li>
            <li>
              <p>Must include at least two lowercase characters</p>
            </li>
            <li>
              <p>Must include at least one number</p>
            </li>
            <li>
              <p>Must begin with an uppercase character</p>
            </li>
            <li>
              <p>Must include an underscore "_"</p>
            </li>
          </ul>
        </div>
      </form>
    </div>
    <PageFooter></PageFooter>
  </div>
</template>

<style>
@import "../assets/styles.css";
.requirements-container {
  display: flex;
  flex-direction: column;
  align-self: start;
}
.requirements-container h3 {
  text-align: left;
  margin: 0;
  padding: 0;
}
.error {
  color: red;
  text-align: right;
  font-size: 14px;
  margin: 0;
}
.requirements-list {
  margin-left: 1em;
  margin-top: 0;
  padding: 0;
}
.requirements-list li {
  text-align: left;
}
</style>
