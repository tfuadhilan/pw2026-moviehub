/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
        remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org" },
      // Poster yang diunggah admin ke Supabase Storage.
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
      },
};

export default nextConfig;
