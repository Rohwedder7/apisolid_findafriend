import 'dotenv/config'
import { app } from './app.js'

app.listen({ host: '0.0.0.0', port: 3333 }, (err, address) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
  console.log(`Server running at ${address}`)
})
