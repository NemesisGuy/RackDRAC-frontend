<template>
  <div class="login">
    <h2>Login</h2>
    <form @submit.prevent="onSubmit">
      <div class="field">
        <label for="username">Username</label>
        <input id="username" v-model="credentials.username" type="text" required />
      </div>
      <div class="field">
        <label for="password">Password</label>
        <input id="password" v-model="credentials.password" type="password" required />
      </div>
      <button type="submit" class="btn">Login</button>
    </form>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/store/auth';

const auth = useAuthStore();
const credentials = ref({ username: '', password: '' });
const errorMessage = ref('');

async function onSubmit() {
  try {
    await auth.login(credentials.value);
    errorMessage.value = '';
  } catch (e) {
    errorMessage.value = 'Login failed. Please check your credentials.';
  }
}
</script>

<style scoped>
.login {
  max-width: 400px;
  margin: 2rem auto;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.field {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
}
input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.btn {
  width: 100%;
  padding: 0.75rem;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.error {
  color: #d32f2f;
  margin-top: 1rem;
}
</style>
