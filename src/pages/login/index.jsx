import React from 'react'
import GoogleButton from '../../components/login/google-button'
import LoginForm from '../../components/login/login-form'

const Login = () => {
  return (
    <div className='h-screen bg-dark text-white grid place-items-center px-4!'>
        <div className='bg-black py-17! px-28! rounded-lg flex flex-col gap-10 sm:w-[80%] max-w-137.5'>
            <div className='flex justify-center'>
                <img src="x-logo.webp" alt="x" className='h-15'/>
            </div>

            <h1 className='text-xl md:text-2xl font-bold text-center'>Twitter'a Giriş Yap</h1>

            <GoogleButton/>

            <LoginForm/>
        </div>
    </div>
  )
}

export default Login