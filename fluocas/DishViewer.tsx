'use client'
import { Canvas } from '@react-three/fiber'
import { useGLTF, OrbitControls, Center, Clone } from '@react-three/drei'
import { Suspense } from 'react'

type DishId = `${'A' | 'B'}${1 | 2 | 3 | 4 | 5}`
function Model({id}: {id: DishId}) {
  const {scene} = useGLTF('/glb/' + id + '.glb')
  return <Center key={id}><Clone object={scene} /></Center>
}
export default function DishViewer({id}: {id: DishId}) {
  return <div style={{height:380}}>
    <Canvas camera={{position:[0,2.7,3.2], fov:34}} dpr={[1,2]} frameloop="demand">
      <hemisphereLight args={['#fffefa','#dccbbf',1.65]} />
      <directionalLight position={[-3,5,3]} intensity={2.2} />
      <Suspense fallback={null}><Model id={id} /></Suspense>
      <OrbitControls enablePan={false} minDistance={2} maxDistance={7}/>
    </Canvas>
  </div>
}
