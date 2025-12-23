<script setup lang="ts">
interface BlogPost {
  id: number
  title: string
  date: string
  location: string
  excerpt: string
  image: string
  content: string
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'De Voorbereidingen Zijn Begonnen!',
    date: '10 december 2024',
    location: 'Sneek, Nederland',
    excerpt: 'De eerste stappen zijn gezet. De route is uitgezocht, de fiets is klaar en mijn motivatie is groter dan ooit...',
    image: 'https://images.unsplash.com/photo-1708682665604-305c5d9b41df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXRoZXJsYW5kcyUyMGxhbmRzY2FwZSUyMHdpbmRtaWxsfGVufDF8fHx8MTc2NTg3NzY5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    content: `De eerste stappen zijn gezet. De route is uitgezocht, de fiets is klaar en mijn motivatie is groter dan ooit.
    
Waarom doe ik dit? Kanker heeft zoveel mensen om mij heen geraakt. Vrienden, familie, mensen die ik ken en van wie ik hou. Deze tocht is mijn manier om iets terug te doen, om te vechten voor een wereld waarin kanker geen doodvonnis meer hoeft te zijn.

De route van Sneek naar Omaha Beach is meer dan alleen kilometers afleggen. Het is een reis van hoop, doorzettingsvermogen en solidariteit. Elke pedaalslag is er één voor iedereen die vecht of heeft gevochten tegen kanker.

De komende weken zal ik hier regelmatig updates plaatsen over mijn voorbereidingen, training en natuurlijk de tocht zelf. Bedankt aan iedereen die deze reis mogelijk maakt door te doneren en te delen!`,
  },
  {
    id: 2,
    title: 'Eerste Trainingsrit: 100 km door Friesland',
    date: '5 december 2024',
    location: 'Friesland, Nederland',
    excerpt: 'Vandaag heb ik mijn eerste lange trainingsrit gemaakt. 100 kilometer door het prachtige Friese landschap...',
    image: 'https://images.unsplash.com/photo-1762178103168-58472e27126e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwdG91cmluZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjU4Nzc2OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    content: `Vandaag was een bijzondere dag. Mijn eerste echte trainingsrit van 100 kilometer door het mooie Friesland.

Het weer was perfect - een beetje fris maar helder. Ik ben door kleine dorpjes gereden, langs kanalen en door weilanden. Het gaf me tijd om na te denken over waarom ik dit doe en wat het betekent.

Onderweg dacht ik aan alle mensen die dagelijks vechten tegen kanker. Zij kunnen niet stoppen als het zwaar wordt. Dat geeft mij de kracht om door te gaan, ook als mijn benen pijn doen of de wind tegen zit.

De fiets rijdt geweldig en ik voel me steeds sterker. Nog een paar weken trainen en dan begint het echte avontuur!`,
  },
  {
    id: 3,
    title: 'Route Planning: Van Nederland naar Normandië',
    date: '28 november 2024',
    location: 'Sneek, Nederland',
    excerpt: 'Ik heb urenlang over de kaart gebogen gezeten om de perfecte route uit te stippelen. 1.100 kilometer...',
    image: 'https://images.unsplash.com/photo-1759532161029-62deaf07980c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwcm9hZCUyMGpvdXJuZXl8ZW58MXx8fHwxNzY1ODc3Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    content: `1.100 kilometer - dat klinkt als een hele uitdaging, en dat is het ook! Maar met de juiste planning en voorbereiding ga ik het zeker redden.

De route voert door drie landen: Nederland, België en Frankrijk. Ik begin natuurlijk in Sneek, mijn thuisbasis, en rijd naar het zuiden. Door België via Antwerpen en Gent, en dan Frankrijk in via Rijsel.

Het laatste stuk door Normandië naar Omaha Beach wordt waarschijnlijk het meest emotioneel. Deze plek staat symbool voor moed en opoffering - waarden die ook belangrijk zijn in de strijd tegen kanker.

Ik zal onderweg zoveel mogelijk foto's en updates delen zodat jullie mee kunnen reizen!`,
  },
  {
    id: 4,
    title: 'Eerste Trainingsrit: 100 km door Friesland',
    date: '5 december 2024',
    location: 'Friesland, Nederland',
    excerpt: 'Vandaag heb ik mijn eerste lange trainingsrit gemaakt. 100 kilometer door het prachtige Friese landschap...',
    image: 'https://images.unsplash.com/photo-1762178103168-58472e27126e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwdG91cmluZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjU4Nzc2OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    content: `Vandaag was een bijzondere dag. Mijn eerste echte trainingsrit van 100 kilometer door het mooie Friesland.

Het weer was perfect - een beetje fris maar helder. Ik ben door kleine dorpjes gereden, langs kanalen en door weilanden. Het gaf me tijd om na te denken over waarom ik dit doe en wat het betekent.

Onderweg dacht ik aan alle mensen die dagelijks vechten tegen kanker. Zij kunnen niet stoppen als het zwaar wordt. Dat geeft mij de kracht om door te gaan, ook als mijn benen pijn doen of de wind tegen zit.

De fiets rijdt geweldig en ik voel me steeds sterker. Nog een paar weken trainen en dan begint het echte avontuur!`,
  },
]

const selectedPost = ref<BlogPost | null>(null)
</script>

<template>
  <section
    id="blog"
    class="py-24 bg-white"
  >
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Reis Updates
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Volg mijn avontuur van Sneek naar Omaha Beach. Elke kilometer, elke uitdaging, elk moment.
        </p>
      </div>

      <!-- Full Blog Post View -->
      <div
        v-if="selectedPost"
        class="max-w-4xl mx-auto"
      >
        <button
          class="flex items-center gap-2 text-orange-500 hover:text-orange-600 mb-6 transition-colors text-sm"
          @click="selectedPost = null"
        >
          <LucideChevronRight class="w-4 h-4 rotate-180" />
          Terug naar overzicht
        </button>

        <article class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <img
            :src="selectedPost.image"
            :alt="selectedPost.title"
            class="w-full h-80 object-cover"
          >
          <div class="p-8 md:p-10">
            <div class="flex flex-wrap gap-4 mb-4 text-xs text-gray-600">
              <div class="flex items-center gap-2">
                <LucideCalendar class="w-3.5 h-3.5" />
                {{ selectedPost.date }}
              </div>
              <div class="flex items-center gap-2">
                <LucideMapPin class="w-3.5 h-3.5" />
                {{ selectedPost.location }}
              </div>
            </div>

            <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              {{ selectedPost.title }}
            </h1>

            <div class="prose max-w-none text-gray-700 whitespace-pre-line leading-relaxed text-sm">
              {{ selectedPost.content }}
            </div>
          </div>
        </article>
      </div>

      <!-- Blog Posts Grid -->
      <div
        v-else
        class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <article
          v-for="post in blogPosts"
          :key="post.id"
          class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group border border-gray-100"
          @click="selectedPost = post"
        >
          <div class="relative h-56 overflow-hidden">
            <img
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            >
          </div>
          <div class="p-5">
            <div class="flex flex-wrap gap-3 mb-2 text-xs text-gray-600">
              <div class="flex items-center gap-1">
                <LucideCalendar class="w-3.5 h-3.5" />
                {{ post.date }}
              </div>
              <div class="flex items-center gap-1">
                <LucideMapPin class="w-3.5 h-3.5" />
                {{ post.location }}
              </div>
            </div>

            <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors">
              {{ post.title }}
            </h3>

            <p class="text-sm text-gray-600 mb-3 line-clamp-3">
              {{ post.excerpt }}
            </p>

            <div class="flex items-center gap-2 text-orange-500 text-sm font-bold group-hover:gap-3 transition-all">
              Lees meer
              <LucideChevronRight class="w-4 h-4" />
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
