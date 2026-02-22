import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const AuthOptions: NextAuthOptions = {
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
                    const response = await fetch(`${process.env.BASE_URL}/auth/signin`, {
                        method: 'POST',
                        body: JSON.stringify({
                            email: values?.email,
                            password: values?.password
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    });

                    const payload = await response.json();

                    // If the response is not 200-299, throw the backend error message
                    if (!response.ok) {
                        throw new Error(payload.message || payload.errors?.[0]?.msg || 'Authentication failed');
                    }

                    // Check for your specific success structure
                    if (payload.message === 'success' || payload.token) {
                        const decodedToken: { id: string } = jwtDecode(payload.token);
                        return {
                            id: decodedToken.id,
                            user: payload.user, // Ensure this matches your backend response shape
                            token: payload.token
                        };
                    }

                    return null;
                } catch (error: any) {
                    // This error message will be available in the frontend as 'response.error'
                    console.error('Auth Logic Error:', error.message);
                    throw new Error(error.message);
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
            session.user = token.user;
            session.token = token.token; // Optional: send token to client if needed
            return session;
        }
    }
};