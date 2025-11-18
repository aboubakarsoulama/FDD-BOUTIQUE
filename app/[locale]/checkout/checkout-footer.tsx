import useSettingStore from '@/hooks/use-setting-store'
import Link from 'next/link'
import React from 'react'

export default function CheckoutFooter() {
  const {
    setting: { site },
  } = useSettingStore()
  return (
    <div className='border-t-2 space-y-2 my-4 py-4'>
      <p>
        Contacter nous <Link href='/page/help'>pour vous aider</Link> {' '}
        <Link href='/page/contact-us'></Link>{' '}
      </p>
      <p>Pour un article commandé sur {site.name} : Lorsque vous cliquez sur le bouton « Passer votre commande », nous vous envoyons un e-mail accusant réception de votre commande. Votre contrat d’achat ne sera finalisé que lorsque nous vous enverrons un e-mail vous informant que l’article vous a été expédié. En passant votre commande, vous acceptez de {site.name}
        &apos;s <Link href='/page/privacy-policy'> notice</Link> 
        <Link href='/page/conditions-of-use'> conditions </Link>.
      </p>
      <p>
        Dans les 30 jours suivant la livraison, vous pouvez retourner un article neuf, non ouvert et dans son état d’origine. Des exceptions et des restrictions s’appliquent.{' '}
        <Link href='/page/returns-policy'>
          See {site.name}&apos;s Returns Policy.
        </Link>
      </p>
    </div>
  )
}
