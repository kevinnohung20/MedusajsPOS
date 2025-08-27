"use client"

import { useState } from "react";
import styles from "./login.module.css"
import { Input, Button } from "@medusajs/ui";
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  
  const [loginError, setLoginError] = useState('')
  const [formData, setFormData] = useState({
    username:'admin@medusa.com',
    password:'supersecret'
  })

  function handleSubmit(e) {
    e.preventDefault()
    console.log("POS Login - bypassing admin auth for store API")
    // For POS, we don't need admin authentication
    // Store API endpoints work with publishable API key
    router.push('/')
  }

  return (
    <main className={styles.main}>
        <form action="" method="post" onSubmit={handleSubmit}>
          <Input type="text" placeholder="Username" name="username" value={formData.username} onChange={e => {setFormData({...formData, username:e.currentTarget.value})}}/>
          <Input type="password" name="password" placeholder="Password" value={formData.password} onChange={e => {setFormData({...formData, password:e.currentTarget.value})}} />
          <Button>Log In</Button>
          {loginError && <span className={styles.errorMessage}>{loginError.message || loginError}</span>}
        </form>
    </main>
  );
}
