import {notFound} from 'next/navigation'
import {routes} from '../../../public/content.mjs'
import {page} from '../../features/pages.mjs'
type Props = {params:Promise<{path?:string[]}>}
export function generateStaticParams(){return routes.map(route=>({path:route.split('/').filter(Boolean)}))}
export async function generateMetadata({params}:Props){
 const {path=[]}=await params
 return {robots:{index:!['primality','cubic-root'].includes(path[0])}}
}
export default async function Route({params}:Props){
 const route='/'+((await params).path??[]).join('/')
 if(!routes.includes(route))notFound()
 // Templates locaux exclusivement. Aucune entrée utilisateur dans ce HTML.
 return <div dangerouslySetInnerHTML={{__html:page(route)}}/>
}
