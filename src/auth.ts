import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const AuthOptions: NextAuthOptions = {
    // IMPORTANT: Ensure NEXTAUTH_SECRET is in your production Env Variables
    secret: process.env.NEXTAUTH_SECRET,
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: '/login'
    },
    providers: [
        Credentials({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            authorize: async (values) => {
                try {
                    const apiUrl = process.env.BASE_URL;

                    if (!apiUrl) {
                        console.error("PROD ERROR: BASE_URL is not defined in environment variables.");
                        throw new Error("Server configuration error: Missing API URL");
                    }

                    const response = await fetch(`${apiUrl}/auth/signin`, {
                        method: 'POST',
                        body: JSON.stringify({
                            email: values?.email,
                            password: values?.password
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    });

                    // 1. Check if the server actually responded
                    if (!response) {
                        throw new Error("Could not connect to the authentication server.");
                    }

                    const payload = await response.json();

                    // 2. Handle non-200 responses (401, 400, 500) from your backend
                    if (!response.ok) {
                        console.error("Backend Auth Error Status:", response.status);
                        throw new Error(payload.message || 'Invalid email or password');
                    }

                    // 3. Success logic
                    if (payload.token) {
                        const decodedToken: any = jwtDecode(payload.token);
                        return {
                            id: decodedToken.id || payload.user?._id,
                            user: payload.user,
                            token: payload.token
                        };
                    }

                    return null;
                } catch (error: any) {
                    // This logs to your PRODUCTION server logs (e.g., Vercel Dashboard)
                    console.error('--- AUTHENTICATION FAILURE ---');
                    console.error('Reason:', error.message);
                    throw new Error(error.message || 'Internal Server Error');
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }: any) {
            if (user) {
                token.user = user.user;
                token.token = user.token;
            }
            return token;
        },
        async session({ session, token }: any) {
            if (token) {
                session.user = token.user;
                (session as any).token = token.token;
            }
            return session;
        }
    }
};