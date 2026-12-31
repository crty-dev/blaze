import { useEffect, useRef } from "react"
import { ArrowRight, Box, Cpu, Layers, Monitor, Triangle, X } from "lucide-react"
import "./blaze-intro.css"

const INTRO_KEY = "blaze:intro-seen:v1"
export const INTRO_DURATION = 10_400

export function shouldPlayIntro() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
  try { return localStorage.getItem(INTRO_KEY) !== "1" }
  catch {
    try { return sessionStorage.getItem(INTRO_KEY) !== "1" }
    catch { return false }
  }
}

function rememberIntro() {
  try { localStorage.setItem(INTRO_KEY, "1") }
  catch { try { sessionStorage.setItem(INTRO_KEY, "1") } catch { /* Storage unavailable; skip automatic playback. */ } }
}

export default function BlazeIntro({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    rememberIntro()
    element.showModal()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const timer = window.setTimeout(() => closeRef.current(), INTRO_DURATION)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = oldOverflow
      if (element.open) element.close()
    }
  }, [])

  return (
    <dialog className="blaze-intro" ref={dialog} aria-label="Blaze introduction" onCancel={(event) => { event.preventDefault(); onClose() }}>
      <div className="intro-ambient" aria-hidden="true"/>
      <div className="intro-top"><span className="intro-wordmark"><img src="/flame-transparent-1024.png" alt="" width="26" height="26"/> blaze<span>.</span></span><button className="intro-skip" type="button" onClick={onClose}>Skip intro <X size={16}/></button></div>
      <div className="intro-stage" aria-hidden="true">
        <div className="intro-scene intro-ignite">
          <div className="intro-orbits"><i/><i/><i/></div>
          <div className="intro-flame-wrap"><img src="/flame-transparent-1024.png" alt=""/></div>
          <div className="intro-ignite-copy"><span>FROM AN IDEA TO A PIXEL</span><strong>Ignite your scene.</strong></div>
        </div>
        <div className="intro-scene intro-code">
          <p className="intro-eyebrow">01 / DEFINE</p><h2>One tiny API.</h2>
          <div className="intro-editor">
            <div className="intro-editor-head"><span><i/><i/><i/></span><code>triangle.rs</code></div>
            <div className="intro-code-lines"><code><b>use</b> blaze::Quality;</code><code><b>fn</b> main() -&gt; Result&lt;(), Box&lt;dyn std::error::Error&gt;&gt; {"{"}</code><code>    blaze::<em>run</em>(Quality::Standard,</code><code>        |scene| scene.<em>triangle</em>())</code><code>{"}"}</code></div>
            <div className="intro-editor-footer"><span/><code>cargo run --example triangle</code></div>
          </div>
        </div>
        <div className="intro-scene intro-render">
          <p className="intro-eyebrow">02 / RENDER</p><h2>See the geometry.</h2>
          <div className="intro-viewport">
            <span className="intro-viewport-label"><span/> BLAZE • RENDER CONCEPT</span>
            <div className="intro-floor"/>
            <div className="intro-triangle"><div/></div>
            <div className="intro-cube"><i/><i/><i/></div>
            <div className="intro-sphere"/>
            <span className="intro-viewport-caption">CAMERA / LIGHT / PBR</span>
          </div>
        </div>
        <div className="intro-scene intro-pipeline">
          <p className="intro-eyebrow">03 / ABSTRACT</p><h2>One scene. Native backends.</h2>
          <div className="intro-pipe-flow">
            <div className="intro-pipe-card"><img src="/flame-transparent-1024.png" alt=""/><strong>Blaze</strong></div>
            <ArrowRight className="intro-pipe-arrow"/>
            <div className="intro-pipe-card intro-pipe-wgpu"><Layers size={34}/><strong>wgpu</strong></div>
            <ArrowRight className="intro-pipe-arrow"/>
            <div className="intro-pipe-backends"><span><Monitor size={19}/> DX12</span><span><Triangle size={19}/> Vulkan</span><span><Cpu size={19}/> Metal</span></div>
          </div>
          <p className="intro-pipe-note"><Box size={15}/> Your scene stays the same.</p>
        </div>
        <div className="intro-scene intro-end">
          <div className="intro-end-brand"><img src="/flame-transparent-1024.png" alt=""/><span>blaze<span>.</span></span></div>
          <h2>Fast. Sharp. <span>Rust.</span></h2>
          <p>Simple graphics library in Rust — Built on wgpu.</p>
        </div>
      </div>
      <div className="intro-bottom"><span>Blaze · Motion introduction</span><div className="intro-progress" aria-hidden="true"><i/></div><span className="intro-duration">00:10</span></div>
    </dialog>
  )
}
