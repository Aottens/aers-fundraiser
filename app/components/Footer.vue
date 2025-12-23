<script lang="ts" setup>

</script>

<template>
  <footer class="bg-gray-900 text-white py-16">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid md:grid-cols-3 gap-8 mb-8">
        <!-- About -->
        <div>
          <div class="flex items-center gap-2 mb-3">
            <LucideHeart class="w-5 h-5 fill-current text-orange-500" />
            <span class="text-lg font-bold">Sneek → Omaha Beach</span>
          </div>
          <p class="text-gray-400 leading-relaxed text-sm">
            Een fietstocht van 1.100 km om geld in te zamelen voor KWF Kankerbestrijding.
            Elke kilometer telt in de strijd tegen kanker.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-bold mb-3 text-sm">
            Quick Links
          </h3>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>
              <a
                href="#journey"
                class="hover:text-orange-500 transition-colors"
              >
                De Reis
              </a>
            </li>
            <li>
              <a
                href="#donate"
                class="hover:text-orange-500 transition-colors"
              >
                Doneer
              </a>
            </li>
            <li>
              <a
                href="#blog"
                class="hover:text-orange-500 transition-colors"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="https://www.kwf.nl"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-orange-500 transition-colors"
              >
                Over KWF
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact & Social -->
        <div>
          <h3 class="font-bold mb-3 text-sm">
            Contact & Social
          </h3>
          <div class="space-y-3">
            <a
              href="mailto:info@sneek-omaha.nl"
              class="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors text-sm"
            >
              <LucideMail class="w-4 h-4" />
              info@sneek-omaha.nl
            </a>
            <div class="flex gap-2 pt-2">
              <a
                href="#"
                class="bg-gray-800 hover:bg-orange-500 p-2 rounded-full transition-colors"
              >
                <LucideFacebook class="w-4 h-4" />
              </a>
              <a
                href="#"
                class="bg-gray-800 hover:bg-orange-500 p-2 rounded-full transition-colors"
              >
                <LucideInstagram class="w-4 h-4" />
              </a>
              <a
                href="#"
                class="bg-gray-800 hover:bg-orange-500 p-2 rounded-full transition-colors"
              >
                <LucideTwitter class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div
        class="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400"
      >
        <p>
          © {{ new Date().getFullYear() }} Sneek naar Omaha Beach. Alle rechten voorbehouden.
        </p>
        <p>
          Gemaakt met
          <LucideHeart class="w-3 h-3 inline fill-current text-orange-500" /> voor KWF Kankerbestrijding
        </p>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped></style>
