<template>
  <div>
    <PageHeader activeTab="contacts" />

    <main class="contacts-page">
      <h1>Contact us</h1>

      <section class="contacts-card">
        <p>If you have any questions, you can contact us on Slack or:</p>

        <div class="contact-row">
          <strong>Email</strong>
          <a href="mailto:OurTotallyAwesomeWebsite@Team.ee"
            >OurTotallyAwesomeWebsite@Team.ee</a
          >
        </div>

        <div class="contact-row">
          <strong>Phone</strong>
          <a href="tel:+372 5140332">+372 5140332</a>
        </div>
      </section>
    </main>

    <PageFooter />
  </div>
</template>

<script>
import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";

export default {
  components: {
    PageHeader,
    PageFooter,
  },
};
</script>

<style>
.contacts-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 80vh;
  justify-content: center;
}

.contacts-card {
  background-color: #c8e5fa;
  padding: 2em;
  border-radius: 8px;
  max-width: 24em;
  width: 100%;
}

.contact-row {
  display: flex;
  gap: 1em;
  margin-top: 1em;
}

.contact-row a {
  color: #375482;
}
</style>
