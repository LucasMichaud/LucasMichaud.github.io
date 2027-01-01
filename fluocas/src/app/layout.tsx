import type {ReactNode} from 'react'
import Script from 'next/script'
import './styles.css'
export const metadata={icons:{icon:"/assets/Wali.png"},title:'Fluocas · Lucas Michaud',description:'Portfolio de Lucas Michaud, Cubic Root et Primality.'}
export default function Layout({children}:{children:ReactNode}){
 return <html lang="fr"><head><link rel="stylesheet" href="/fluocas.css" /></head><body>{children}<Script type="module" src="/start.js" strategy="afterInteractive" /></body></html>
}
