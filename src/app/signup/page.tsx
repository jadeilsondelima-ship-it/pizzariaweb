import Image from "next/image"
import Link from "next/link"
import styles from '../page.module.scss'
import logoImg from '@/assets/logo.svg'
import { api } from '@/services/api'
import { redirect } from 'next/navigation'


export default function Signup(){
    
    async function handleRegister(formdata: FormData){
        'use server'

        const name = formdata.get("name")
        const email = formdata.get("email")
        const password = formdata.get("password")

        if( name === "" || email === "" || password === ""){
            console.log("Preencha todos os campos!")
            return
        }

        try{
            await api.post("/users", {
                name,
                email,
                password
            } )
        }catch(err){
            console.log("error")
            console.log(err)
        }

        redirect("/")
    }

    return(
        <>
          <div className={styles.conatainerCenter}>
      <Image
        src={logoImg}
        alt="Logo da pizzaria"
      />

      <section className={styles.login}>
        <h1>Criando sua conta</h1>
          <form action={handleRegister}>
            <input 
              type="text"
              required
              name='name'
              placeholder='Digite seu nome...'
              className={styles.input}
            />
            <input 
              type="email"
              required
              name='email'
              placeholder='Digite seu email...'
              className={styles.input}
            />

            <input 
              type="password"
              required
              name='password'
              placeholder='********'
              className={styles.input}
            />

            <button type='submit'>
                Cadastrar
            </button>

          </form>
          <Link href="/" className={styles.text}>
            Já possui uma conta? Faça o login!
          </Link>
      </section>

    </div>  
        </>
    )
}