// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
   app: {
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css'
        },
         {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap'
        }
      ]
      
    }
  },
 modules: [
    'usebootstrap'
    ],
    css: [
    'bootstrap-icons/font/bootstrap-icons.css'
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
