<script setup>
import { ref } from 'vue'

const ime = ref('')
const prezime = ref('')
const email = ref('')
const lozinka = ref('')
const ponovljenaLozinka = ref('')
const greska = ref('')
const info = ref('')

function registracija() {
  greska.value = ''
  info.value = ''

  // "  "
  const cistoIme = ime.value.trim()
  const cistoPrezime = prezime.value.trim()
  const cistiEmail = email.value.trim()

  if (cistoIme === '' || cistoPrezime === '' || cistiEmail === '') {
    greska.value = 'Ispuni sva polja.'
    return
  }
  if (!cistiEmail.includes('@') || !cistiEmail.includes('.')) {
    greska.value = 'Email nije ispravan.'
    return
  }
  if (lozinka.value.length < 8) {
    greska.value = 'Lozinka mora imati barem 8 znakova.'
    return
  }
  if (!/[0-9]/.test(lozinka.value)) {
    greska.value = 'Lozinka mora imati barem jedan broj.'
    return
  }
  if (lozinka.value !== ponovljenaLozinka.value) {
    greska.value = 'Lozinke se ne podudaraju.'
    return
  }

  console.log('Registracija:', cistoIme, cistoPrezime, cistiEmail)
  info.value = ' REGISTRACIJA NE RADI '
}
</script>

<template>
  <div class="max-w-md mx-auto bg-white shadow rounded-lg p-6">
    <h2 class="text-2xl font-bold mb-4">Registracija</h2>

    <p v-if="greska" class="bg-red-100 text-red-700 p-2 rounded mb-4">{{ greska }}</p>
    <p v-if="info" class="bg-blue-100 text-blue-700 p-2 rounded mb-4">{{ info }}</p>

    <form @submit.prevent="registracija" novalidate>
      <label class="block mb-1">Ime</label>
      <input v-model="ime" type="text" class="w-full border rounded p-2 mb-4" />

      <label class="block mb-1">Prezime</label>
      <input v-model="prezime" type="text" class="w-full border rounded p-2 mb-4" />

      <label class="block mb-1">Email</label>
      <input v-model="email" type="email" class="w-full border rounded p-2 mb-4" />

      <label class="block mb-1">Lozinka</label>
      <input v-model="lozinka" type="password" class="w-full border rounded p-2 mb-4" />

      <label class="block mb-1">Ponovi lozinku</label>
      <input v-model="ponovljenaLozinka" type="password" class="w-full border rounded p-2 mb-4" />

      <button
        type="submit"
        class="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700"
      >
        Registriraj se
      </button>
    </form>

    <p class="mt-4 text-center">
      Već imaš račun?
      <RouterLink to="/prijava" class="text-emerald-700 underline">Prijavi se</RouterLink>
    </p>
  </div>
</template>
