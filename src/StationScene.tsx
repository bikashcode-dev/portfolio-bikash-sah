import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Cloud, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

function Track() {
  const sleepers = useMemo(()=>Array.from({length:38},(_,i)=>-i*1.65),[])
  return <group>
    {[-.78,.78].map(x=><mesh key={x} position={[x,.08,-28]}><boxGeometry args={[.13,.16,70]}/><meshStandardMaterial color="#65747a" metalness={.8}/></mesh>)}
    {sleepers.map(z=><mesh key={z} position={[0,-.015,z]}><boxGeometry args={[2.45,.12,.28]}/><meshStandardMaterial color="#473b32"/></mesh>)}
    <mesh position={[0,-.14,-28]}><boxGeometry args={[3.1,.12,72]}/><meshStandardMaterial color="#252d30"/></mesh>
  </group>
}
function Train({progress}:{progress:number}) {
  const ref=useRef<THREE.Group>(null)
  useFrame((_,delta)=>{if(ref.current)ref.current.position.z=THREE.MathUtils.damp(ref.current.position.z,THREE.MathUtils.lerp(10,-15,progress),1.5,delta)})
  return <group ref={ref} position={[0,.04,10]}>
    <mesh position={[0,1.2,0]}><boxGeometry args={[3.1,2.05,8.4]}/><meshStandardMaterial color="#132c38" metalness={.65} roughness={.28}/></mesh>
    <mesh position={[0,1.95,0]}><boxGeometry args={[2.82,.12,7.8]}/><meshStandardMaterial color="#d9a75d" metalness={.55}/></mesh>
    {[-1.1,1.1].map(x=>[-2.8,2.8].map(z=><mesh key={x+'-'+z} position={[x,.38,z]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.38,.38,.22,24]}/><meshStandardMaterial color="#11191d" metalness={.8}/></mesh>))}
    <mesh position={[0,.65,4.34]}><boxGeometry args={[.42,.22,.06]}/><meshStandardMaterial color="#f7d79a" emissive="#ffb65b" emissiveIntensity={2.2}/></mesh>
    <pointLight position={[0,1.3,5.1]} color="#ffc779" intensity={2.5} distance={12}/>
  </group>
}
function Platforms() {
  return <group>{[-3.2,3.2].map(x=><group key={x} position={[x,0,0]}>
    <mesh position={[0,.05,-7]}><boxGeometry args={[2.2,.35,38]}/><meshStandardMaterial color="#59676a"/></mesh>
    {[-20,-12,-4,4].map(z=><group key={z} position={[0,0,z]}><mesh position={[0,3.3,0]}><boxGeometry args={[.12,6.5,.12]}/><meshStandardMaterial color="#344a50"/></mesh><mesh position={[0,6.55,0]}><boxGeometry args={[2.7,.13,.16]}/><meshStandardMaterial color="#c28a4d"/></mesh><pointLight position={[0,5.8,0]} color="#eebd79" intensity={1.1} distance={8}/></group>)}
  </group>)}</group>
}
function Mountains() {
  const peaks=useMemo(()=>Array.from({length:15},(_,i)=>({x:(i-7)*8.2,z:-34-(i%3)*7,h:9+(i%5)*2.6,r:7+(i%4)*1.8})),[])
  return <group>{peaks.map((p,i)=><mesh key={i} position={[p.x,p.h/2-1.4,p.z]}><coneGeometry args={[p.r,p.h,5]}/><meshStandardMaterial color={i%2?'#243f43':'#304c4d'} flatShading/></mesh>)}
    <mesh position={[0,-.65,-35]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[180,100]}/><meshStandardMaterial color="#173c3b"/></mesh>
    <mesh position={[0,-.48,-29]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[8,72]}/><meshStandardMaterial color="#236b73" metalness={.42} roughness={.18}/></mesh>
    <mesh position={[0,.05,-30]}><boxGeometry args={[13,.35,1.2]}/><meshStandardMaterial color="#75634e" metalness={.5}/></mesh>
  </group>
}
function Person(){return <group position={[-2.3,.3,1.1]}><mesh position={[0,1.05,0]}><capsuleGeometry args={[.25,.75,5,10]}/><meshStandardMaterial color="#17232a"/></mesh><mesh position={[0,1.68,0]}><sphereGeometry args={[.22,18,18]}/><meshStandardMaterial color="#9c7054"/></mesh><mesh position={[0,.36,0]}><boxGeometry args={[.44,.7,.34]}/><meshStandardMaterial color="#243c49"/></mesh></group>}
function Sign(){return <group position={[0,4.4,-10]}><mesh><boxGeometry args={[8.8,1.7,.24]}/><meshStandardMaterial color="#0b1a20" metalness={.55}/></mesh><pointLight position={[0,0,1.3]} color="#6dd5cf" intensity={2.2} distance={12}/></group>}
function Contents({progress}:{progress:number}) {
 return <>
  <color attach="background" args={['#091923']}/><fog attach="fog" args={['#0b2028',16,65]}/>
  <ambientLight intensity={.7}/><directionalLight position={[-8,14,8]} intensity={2.1} color="#ffd6a0"/><directionalLight position={[8,9,-18]} intensity={1.4} color="#78b8bd"/>
  <Stars radius={90} depth={45} count={1100} factor={2.2} saturation={.25} fade speed={.25}/><Sparkles count={80} scale={[24,9,40]} size={1.6} speed={.2} color="#e4c18e"/>
  <Mountains/><Track/><Platforms/><Train progress={progress}/><Person/><Sign/>
  <Cloud position={[-14,14,-36]} opacity={.2} speed={.08}/><Cloud position={[15,12,-43]} opacity={.16} speed={.06}/>
 </>}
export default function StationScene({progress}:{progress:number}) {
 return <Canvas dpr={[1,1.6]} camera={{position:[0,5.2,16],fov:52,near:.1,far:160}} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}} onCreated={({camera})=>camera.lookAt(0,2,-12)}><Contents progress={progress}/></Canvas>
}