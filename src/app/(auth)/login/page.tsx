'use client'
import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import { useForm } from 'react-hook-form'
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Button } from '@/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoginSchema, LoginType } from '@/schema/auth.schema'
import { toast } from 'sonner'
import Link from 'next/link'
import { signIn } from 'next-auth/react'

export default function Login() {
  const [isPassword, setIsPassword] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const myForm = useForm<LoginType>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(LoginSchema),
    mode: 'all'
  });

  async function handelLogin(values: LoginType) {
    setIsLoading(true);
    try {
      const response = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (response?.ok) {
        toast.success('Logged In Successfully');
        // window.location.href ensures the auth state is fully refreshed
        setTimeout(() => { window.location.href = '/' }, 1000);
      } else {
        // response.error is the string we 'threw' in the authorize function
        toast.error(response?.error || "Login Failed", { position: 'top-center' });
      }
    } catch (err) {
      toast.error("A network error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='w-full max-w-md mx-auto my-10 p-8 border rounded-xl shadow-md bg-white dark:bg-zinc-950'>
      <h1 className='text-3xl font-bold mb-6'>Login</h1>
      <Form {...myForm}>
        <form onSubmit={myForm.handleSubmit(handelLogin)} className='space-y-4'>
          <FormField control={myForm.control} name='email' render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="name@company.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={myForm.control} name='password' render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <div className='relative'>
                  <Input {...field} type={isPassword ? 'password' : 'text'} />
                  <button
                    type="button"
                    className="absolute right-3 top-2.5 text-gray-500"
                    onClick={() => setIsPassword(!isPassword)}
                  >
                    {isPassword ? <i className="fa-regular fa-eye"></i> : <i className="fa-regular fa-eye-slash"></i>}
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className='flex items-center justify-between'>
            <Button
              type="submit"
              disabled={isLoading}
              className='w-1/3 bg-primary text-white'
            >
              {isLoading ? 'Loading...' : 'Login'}
            </Button>
            <Link href='/forgetPassword' title='Reset' className='text-sm text-blue-600 hover:underline'>
              Forgot Password?
            </Link>
          </div>

          <p className='text-center text-sm text-gray-500 mt-4'>
            Don't have an account? <Link href='/register' className='text-blue-600 font-bold'>Sign up</Link>
          </p>
        </form>
      </Form>
    </div>
  )
}