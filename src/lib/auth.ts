import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing");
}

if (!process.env.BETTER_AUTH_SECRET) {
  throw new Error("BETTER_AUTH_SECRET is missing");
}

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  throw new Error("Google OAuth credentials are missing");
}

const client = new MongoClient(mongoUri);
const db = client.db(process.env.DATABASE_NAME || "booknook");

export const auth = betterAuth({
  database: mongodbAdapter(db),

  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  plugins: [
    jwt({
      jwt: {
        issuer: process.env.BETTER_AUTH_ISSUER,
        audience: process.env.BETTER_AUTH_AUDIENCE,
        expirationTime: "1d",

        definePayload: ({ user }) => ({
          email: user.email,
          name: user.name,
        }),
      },
    }),
  ],
});

// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { betterAuth } from "better-auth";
// import { jwt } from "better-auth/plugins";
// import { db, mongoClient } from "mongodb";

// const googleClientId =
//   process.env.BETTER_AUTH_GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;
// const googleClientSecret =
//   process.env.BETTER_AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET;

// if (!process.env.BETTER_AUTH_SECRET) {
//   throw new Error("BETTER_AUTH_SECRET is missing");
// }

// if (!googleClientId || !googleClientSecret) {
//   throw new Error("Google OAuth credentials are missing");
// }

// export const auth = betterAuth({
//   baseURL: process.env.BETTER_AUTH_URL,

//   database: mongodbAdapter(db, {
//     client: mongoClient,
//   }),

//   emailAndPassword: {
//     enabled: true,
//   },

//   socialProviders: {
//     google: {
//       clientId: googleClientId,
//       clientSecret: googleClientSecret,
//     },

//     ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
//       ? {
//           github: {
//             clientId: process.env.GITHUB_CLIENT_ID,
//             clientSecret: process.env.GITHUB_CLIENT_SECRET,
//           },
//         }
//       : {}),
//   },

//   account: {
//     accountLinking: {
//       trustedProviders: ["google", "github"],
//     },
//   },

//   plugins: [
//     jwt({
//       jwt: {
//         issuer: process.env.BETTER_AUTH_ISSUER,
//         audience: process.env.BETTER_AUTH_AUDIENCE,
//         expirationTime: "1d",

//         definePayload: ({ user }) => ({
//           email: user.email,
//           name: user.name,
//         }),
//       },
//     }),
//   ],
// });