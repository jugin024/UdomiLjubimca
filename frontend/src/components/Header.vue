<template>
  <header class="bg-emerald-700 text-white">
    <nav class="max-w-5xl mx-auto flex items-center gap-6 p-4">
      <RouterLink to="/" class="text-xl font-bold">UdomiLjubimca</RouterLink>
      <RouterLink to="/zivotinje" class="hover:underline">Životinje</RouterLink>

      <div class="ml-auto flex gap-4">
        <RouterLink to="/prijava" class="hover:underline">Prijava</RouterLink>
        <RouterLink to="/registracija" class="hover:underline">Registracija</RouterLink>
      </div>
    </nav>
  </header>
</template>
