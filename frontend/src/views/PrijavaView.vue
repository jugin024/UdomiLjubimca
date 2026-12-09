<script setup>
import { ref } from 'vue'

const email = ref('')
const lozinka = ref('')
const greska = ref('')
const info = ref('')

function prijava() {
  greska.value = ''
  info.value = ''

  const cistiEmail = email.value.trim()

  if (cistiEmail === '' || lozinka.value === '') {
    greska.value = 'Upišite email i lozinku.'
    return
  }
  if (!cistiEmail.includes('@')) {
    greska.value = 'Email nije ispravan.'
    return
  }

  console.log('Prijava:', cistiEmail)
  info.value = 'NE RADI JOS'
}
</script>

<template>
  <div class="max-w-md mx-auto bg-white shadow rounded-lg p-6">
    <h2 class="text-2xl font-bold mb-4">Prijava</h2>

    <p v-if="greska" class="bg-red-100 text-red-700 p-2 rounded mb-4">{{ greska }}</p>
    <p v-if="info" class="bg-blue-100 text-blue-700 p-2 rounded mb-4">{{ info }}</p>

    <form @submit.prevent="prijava" novalidate>
      <label class="block mb-1">Email</label>
      <input v-model="email" type="email" class="w-full border rounded p-2 mb-4" />

      <label class="block mb-1">Lozinka</label>
      <input v-model="lozinka" type="password" class="w-full border rounded p-2 mb-4" />

      <button
        type="submit"
        class="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700"
      >
        Prijavi se
      </button>
    </form>

    <p class="mt-4 text-center">
      Nemaš račun?
      <RouterLink to="/registracija" class="text-emerald-700 underline">Registriraj se</RouterLink>
    </p>
  </div>
</template>
