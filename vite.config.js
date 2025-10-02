import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // ...other server options...
    allowedHosts: [
      'smooth-bees-fall.loca.lt'
    ]
  }
})
// import { defineConfig } from 'vite'

// export default defineConfig({
//   server: {
//     host: true, // allows external access
//     port: 5173, // make sure this matches your dev server port
//     allowedHosts: [
//       'afternoon-aaron-creativity-sustained.trycloudflare.com',
//       // You can also add '*' to allow all hosts (less secure)
//     ]
//   }
// })
