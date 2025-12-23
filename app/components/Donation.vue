<script setup lang="ts">
const DONATION_AMOUNTS = [10, 25, 50, 100]

const selectedAmount = ref<number | null>(null)

const recentDonations = [
  { name: 'Anna van der Berg', amount: 50, time: '2 uur geleden', message: 'Succes met de tocht!' },
  { name: 'Pieter de Vries', amount: 25, time: '5 uur geleden', message: 'Geweldig initiatief!' },
  { name: 'Anoniem', amount: 100, time: '1 dag geleden', message: '' },
  { name: 'Lisa Jansen', amount: 30, time: '1 dag geleden', message: 'Sterkte onderweg!' },
]
</script>

<template>
  <section
    id="donate"
    class="py-24 bg-linear-to-b from-white via-orange-50 to-white relative overflow-hidden"
  >
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden opacity-30">
      <div class="absolute top-20 right-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl" />
    </div>

    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <div class="text-center mb-12">
        <div
          class="inline-flex items-center gap-2 bg-linear-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-full mb-4 shadow-md text-sm"
        >
          <LucideHeart class="w-4 h-4 fill-current" />
          <span>Steun de actie</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Help Mee in de Strijd<br>tegen Kanker
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Jouw donatie maakt écht verschil. 100% van de opbrengst gaat naar KWF Kankerbestrijding.
        </p>
      </div>

      <div class="grid max-w-3xl mx-auto lg:max-w-full lg:grid-cols-2 gap-8 items-start">
        <!-- Donation Form -->
        <div class="bg-white rounded-2xl shadow-lg p-8 border border-orange-100">
          <h3 class="text-2xl font-bold text-gray-900 mb-6">
            Doneer Nu
          </h3>

          <div class="space-y-5">
            <div>
              <label class="block text-gray-700 mb-2 text-sm">Kies een bedrag</label>
              <div class="grid grid-cols-2 gap-3">
                <button
                  v-for="amount in DONATION_AMOUNTS"
                  :key="amount"
                  class="border border-orange-200 hover:border-orange-500 hover:bg-orange-50 rounded-xl p-5 transition-all hover:scale-105 hover:shadow-md"
                  :class="{ 'border-orange-500 bg-orange-50 shadow-md': selectedAmount === amount }"
                  @click="selectedAmount = amount"
                >
                  <span class="text-2xl font-bold text-gray-900">€{{ amount }}</span>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-gray-700 mb-2 text-sm">Of voer een eigen bedrag in</label>
              <div class="relative">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">€</span>
                <input
                  v-model="selectedAmount"
                  type="number"
                  placeholder="50"
                  class="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-sm"
                >
              </div>
            </div>

            <div>
              <label class="block text-gray-700 mb-2 text-sm">Naam (optioneel)</label>
              <input
                type="text"
                placeholder="Jouw naam"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-sm"
              >
            </div>

            <div>
              <label class="block text-gray-700 mb-2 text-sm">Bericht (optioneel)</label>
              <textarea
                placeholder="Laat een bemoedigende boodschap achter..."
                rows="3"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none resize-none transition-colors text-sm"
              />
            </div>

            <button
              class="w-full bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-xl transition-all shadow-md hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 text-sm hover:[&>svg]:animate-heart"
            >
              <LucideHeart class="w-5 h-5 fill-current" />
              <span>Doneer via KWF</span>
            </button>

            <p class="text-xs text-gray-500 text-center">
              Je wordt doorgestuurd naar de veilige donatiepagina van KWF
            </p>
          </div>
        </div>

        <!-- Impact & Recent Donations -->
        <div class="space-y-6">
          <!-- Impact -->
          <div
            class="bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg p-8 text-white border border-orange-300"
          >
            <h3 class="text-xl font-bold mb-5">
              Jouw Impact
            </h3>
            <div class="space-y-3">
              <div class="flex items-start gap-3">
                <LucideAward class="w-5 h-5 mt-0.5 shrink-0" />
                <div>
                  <p class="font-bold text-sm">
                    €25
                  </p>
                  <p class="text-orange-100 text-xs">
                    Draagt bij aan onderzoek naar nieuwe behandelingen
                  </p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <LucideAward class="w-5 h-5 mt-0.5 shrink-0" />
                <div>
                  <p class="font-bold text-sm">
                    €50
                  </p>
                  <p class="text-orange-100 text-xs">
                    Helpt bij patiëntenvoorlichting en ondersteuning
                  </p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <LucideAward class="w-5 h-5 mt-0.5 shrink-0" />
                <div>
                  <p class="font-bold text-sm">
                    €100
                  </p>
                  <p class="text-orange-100 text-xs">
                    Financiert belangrijke wetenschappelijke studies
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Recent Donations -->
          <div class="bg-white rounded-2xl shadow-lg p-8 border border-orange-100">
            <div class="flex items-center gap-2 mb-5">
              <LucideUsers class="w-5 h-5 text-orange-500" />
              <h3 class="text-xl font-bold text-gray-900">
                Recente Donaties
              </h3>
            </div>
            <div class="space-y-3">
              <div
                v-for="(donation, idx) in recentDonations"
                :key="idx"
                class="border-b border-gray-100 pb-3 last:border-0"
              >
                <div class="flex justify-between items-start mb-1">
                  <span class="font-bold text-gray-900 text-sm">{{ donation.name }}</span>
                  <span class="text-orange-500 font-bold text-sm">€{{ donation.amount }}</span>
                </div>
                <p
                  v-if="donation.message"
                  class="text-xs text-gray-600 mb-1"
                >
                  "{{ donation.message }}"
                </p>
                <p class="text-xs text-gray-400">
                  {{ donation.time }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
