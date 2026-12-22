import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // /admin ও /api বাদ, যাতে Payload আগের মতো কাজ করে
  matcher: '/((?!api|admin|_next|_vercel|.*\\..*).*)',
}