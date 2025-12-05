import Fastify from 'fastify'
import { trace } from '@opentelemetry/api'

const fastify = Fastify()

// Declare a route
fastify.get('/', async (request, reply) => {
  const currentSpan = trace.getActiveSpan()
  const traceId = currentSpan ? currentSpan.spanContext().traceId : 'no-trace-id'
  console.info({
    message: 'Hello World',
    traceId,
  })
  return { hello: 'world' }
})

// Run the server!
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
