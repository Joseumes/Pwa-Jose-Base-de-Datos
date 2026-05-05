import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { VitePWA } from "vite-plugin-pwa"


export default defineConfig({
  plugins: [
    tailwindcss(), 
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["image.png", "image.png"],
      manifest: {
        name: "PWA Base de Datos",
        short_name: "PWA Base de Datos",
        description: "PWA Base de Datos",
        theme_color: "#eaff00",
        background_color: "#ff0000",
        display: "standalone",
        scope: "/",
        start_url: "/",
        orientation: "portrait",
        icons: [
          {
            src: "image.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "image.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,ico}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            
          
          }
        ]
      }
    })
  ],
  
})