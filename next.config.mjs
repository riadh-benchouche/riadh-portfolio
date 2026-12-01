/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The contact route reads this template at runtime through a path the
    // bundler cannot infer, so it has to be traced into the function
    // bundle explicitly. Without this the file is missing in production.
    outputFileTracingIncludes: {
      '/api/contact': ['./src/templates/**'],
    },
  },
}

export default nextConfig
