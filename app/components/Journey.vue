<script setup lang="ts">
import { motion } from 'motion-v'
</script>

<template>
  <div
    id="journey"
    class="relative bg-linear-to-b from-blue-50 to-white py-24"
  >
    <div class="max-w-4xl mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Volg de Route
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Van de groene weiden van Friesland naar de historische kusten van Normandië
        </p>
      </div>

      <!-- Route Timeline -->
      <div class="space-y-24 relative">
        <!-- Vertical connecting line - visual only -->
        <div
          class="before:absolute before:w-4 before:h-4 before:rounded-full before:block before:-translate-x-1/2 before:bg-green-500 after:absolute after:w-4 after:h-4 after:rounded-full after:block after:-translate-x-1/2 after:bg-orange-400 after:bottom-0 absolute left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-green-200 via-orange-200 to-orange-400 -translate-x-1/2  opacity-40"
        />

        <!-- Start - Sneek -->
        <div class="relative">
          <div class="md:ml-auto md:w-1/2 md:pl-12">
            <motion.div
              :initial="{ x: 80, opacity: 0 }"
              :while-in-view="{ x: 0, opacity: 1, transition: { duration: 0.64 } }"
              :in-view-options="{ once: true, amount: 0.8 }"
              class="bg-white rounded-2xl shadow-lg p-6 border border-green-100"
            >
              <div>
                <div class="flex items-center gap-3 mb-3">
                  <div
                    class="w-12 h-12 bg-linear-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-md"
                  >
                    <lucideMapPin class="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-900">
                      Sneek
                    </h3>
                    <p class="text-sm text-green-600">
                      Start van de reis
                    </p>
                  </div>
                </div>
                <div
                  class="h-48 bg-cover bg-center rounded-xl mb-3"
                  :style="{ backgroundImage: 'url(https://images.unsplash.com/photo-1610119539555-9521fadfe127?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXRoZXJsYW5kcyUyMGNvdW50cnlzaWRlJTIwY3ljbGluZ3xlbnwxfHx8fDE3NjU5Nzg5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)' }"
                />
                <p class="text-sm text-gray-700 leading-relaxed">
                  Het avontuur begint in mijn thuisstad Sneek. Met een fiets vol energie en een hart vol motivatie start
                  ik richting het zuiden.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <!-- Waypoint 1 - België -->
        <div class="relative">
          <div class="md:mr-auto md:w-1/2 md:pr-12">
            <motion.div
              :initial="{ x: -80, opacity: 0 }"
              :while-in-view="{ x: 0, opacity: 1, transition: { duration: 0.64 } }"
              :in-view-options="{ once: true, amount: 0.8 }"
              class="bg-white rounded-2xl shadow-lg p-6 border border-green-100"
            >
              <div class="flex items-center gap-3 mb-3">
                <div
                  class="w-12 h-12 bg-linear-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md"
                >
                  <lucideCoffee class="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-gray-900">
                    België
                  </h3>
                  <p class="text-sm text-orange-600">
                    Dag 2-3
                  </p>
                </div>
              </div>
              <p class="text-sm text-gray-700 leading-relaxed mb-2">
                Door de vlakke polders van Nederland, over de grens naar België. Elke kilometer brengt me dichter bij
                het doel.
              </p>
              <div class="flex items-center gap-2 text-gray-500 text-sm">
                <lucideMountain class="w-4 h-4" />
                <span>~400 km</span>
              </div>
            </motion.div>
          </div>
        </div>

        <!-- Waypoint 2 - Frankrijk -->
        <div class="relative">
          <div class="md:ml-auto md:w-1/2 md:pl-12">
            <motion.div
              :initial="{ x: 80, opacity: 0 }"
              :while-in-view="{ x: 0, opacity: 1, transition: { duration: 0.64 } }"
              :in-view-options="{ once: true, amount: 0.8 }"
              class="bg-white rounded-2xl shadow-lg p-6 border border-green-100"
            >
              <div class="flex items-center gap-3 mb-3">
                <div
                  class="w-12 h-12 bg-linear-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md"
                >
                  <lucideShip class="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-gray-900">
                    Frankrijk
                  </h3>
                  <p class="text-sm text-orange-600">
                    Dag 4
                  </p>
                </div>
              </div>
              <p class="text-sm text-gray-700 leading-relaxed mb-2">
                De Franse landwegen brengen nieuwe uitdagingen en prachtige vergezichten. De finish komt in zicht.
              </p>
              <div class="flex items-center gap-2 text-gray-500 text-sm">
                <lucideMountain class="w-4 h-4" />
                <span>~850 km</span>
              </div>
            </motion.div>
          </div>
        </div>

        <!-- End - Omaha Beach -->
        <div class="relative">
          <div class="md:mr-auto md:w-1/2 md:pr-12">
            <motion.div
              :initial="{ x: -80, opacity: 0 }"
              :while-in-view="{ x: 0, opacity: 1, transition: { duration: 0.64 } }"
              :in-view-options="{ once: true, amount: 0.8 }"
              class="bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg p-6 border border-orange-300 text-white"
            >
              <div class="flex items-center gap-3 mb-3">
                <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                  <lucideFlag class="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 class="text-2xl font-bold">
                    Omaha Beach
                  </h3>
                  <p class="text-sm text-orange-100">
                    Finish - Dag 5
                  </p>
                </div>
              </div>
              <div
                class="h-48 bg-cover bg-center rounded-xl mb-3"
                :style="{ backgroundImage: 'url(https://images.unsplash.com/photo-1685299102134-d054445b0215?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JtYW5keSUyMGJlYWNoJTIwZnJhbmNlfGVufDF8fHx8MTc2NTk3ODk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)' }"
              />
              <p class="text-sm text-white leading-relaxed mb-2">
                Aankomst bij de iconische stranden van Normandië. Een historische plek die symbool staat voor moed en
                doorzettingsvermogen - perfect voor deze uitdaging tegen kanker.
              </p>
              <div class="flex items-center gap-2 text-sm">
                <lucideMountain class="w-4 h-4" />
                <span class="font-bold">1.100 km - Voltooid!</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <!-- Statistics -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-24">
        <div class="bg-white rounded-xl p-5 shadow-md text-center border border-orange-100">
          <Counter
            class="text-3xl font-bold text-orange-600 mb-1"
            :amount="1100"
          />
          <div class="text-sm text-gray-600">
            Kilometers
          </div>
        </div>
        <div class="bg-white rounded-xl p-5 shadow-md text-center border border-orange-100">
          <Counter
            class="text-3xl font-bold text-orange-600 mb-1"
            :amount="5"
            :delay="300"
          />
          <div class="text-sm text-gray-600">
            Dagen
          </div>
        </div>
        <div class="bg-white rounded-xl p-5 shadow-md text-center border border-orange-100">
          <Counter
            class="text-3xl font-bold text-orange-600 mb-1"
            :amount="220"
            :delay="600"
          />
          <div class="text-sm text-gray-600">
            KM per dag
          </div>
        </div>
        <div class="bg-white rounded-xl p-5 shadow-md text-center border border-orange-100">
          <Counter
            class="text-3xl font-bold text-orange-600 mb-1"
            :amount="1"
            :delay="900"
          />
          <div class="text-sm text-gray-600">
            Missie
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
