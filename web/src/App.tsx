import { lazy, Suspense, useState, useSyncExternalStore, type ComponentProps } from "react"
import { ArrowRight, ArrowUpRight, Box, Camera, Check, ChevronRight, Code2, Copy, Cpu, Layers, Menu, Monitor, Play, Sun, Terminal as TerminalIcon, Triangle, X, Zap } from "lucide-react"
import { AuroraText } from "@/components/ui/aurora-text"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { shouldPlayIntro } from "@/lib/intro-state"

const RetroGrid = lazy(() => import("@/components/ui/retro-grid").then(m => ({ default: m.RetroGrid })))
const BorderBeam = lazy(() => import("@/components/ui/border-beam").then(m => ({ default: m.BorderBeam })))
const AnimatedTerminal = lazy(() => import("@/components/AnimatedTerminal"))
const BlazeIntro = lazy(() => import("@/components/BlazeIntro"))
const liteQuery = "(max-width: 767px), (pointer: coarse), (prefers-reduced-motion: reduce)"
const liteMotion = () => window.matchMedia(liteQuery).matches
function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(liteQuery)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}
function MotionBeam({ enabled, ...props }: ComponentProps<typeof BorderBeam> & { enabled: boolean }) {
  return enabled ? <Suspense fallback={null}><BorderBeam {...props}/></Suspense> : null
}
function StaticGrid() { return <div className="hero-grid static-grid" aria-hidden="true"/> }
function StaticTerminal({ commands }: { commands: string }) {
  return <div className="static-terminal"><pre><code>{commands.split("\n").map(cmd => <span key={cmd} className="terminal-command">$ {cmd}</span>)}</code></pre></div>
}

const repo = "https://github.com/crty-dev/blaze"
const source = (path: string) => `${repo}/blob/main/${path}`
const rustCode = `use blaze::Quality;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    blaze::run(Quality::Standard, |scene| scene.triangle())
}`
const commands = "git clone https://github.com/crty-dev/blaze.git\ncd blaze\ncargo run --example triangle"
const links = [["Quick start", "#quick-start"], ["Features", "#features"], ["Architecture", "#architecture"], ["Roadmap", "#roadmap"]]

function Github({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
}

function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState("Copy")
  async function copy() {
    try { await navigator.clipboard.writeText(value); setStatus("Copied"); window.setTimeout(() => setStatus("Copy"), 1800) }
    catch { setStatus("Select text to copy") }
  }
  return <button type="button" className="copy-button" onClick={copy} aria-label={status}><span aria-live="polite">{status}</span>{status === "Copied" ? <Check size={14}/> : <Copy size={14}/>}</button>
}

function App() {
  const [menu, setMenu] = useState(false)
  const lite = useSyncExternalStore(subscribeMotion, liteMotion)
  const [introOpen, setIntroOpen] = useState(() => !liteMotion() && shouldPlayIntro())
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  return <>
    {introOpen && <Suspense fallback={null}><BlazeIntro onClose={() => setIntroOpen(false)} /></Suspense>}
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="brand" aria-label="Blaze home"><img src="/flame-64.webp" alt="" width="34" height="34"/><span>blaze<span className="brand-dot">.</span></span></a>
        <nav className={`nav ${menu ? "open" : ""}`} aria-label="Main navigation">{links.map(([label,href]) => <a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
        <div className="header-right"><a className="github-link" href={repo} aria-label="Blaze on GitHub"><Github size={18}/><span>GitHub</span><ArrowUpRight size={13}/></a><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button></div>
      </div>
    </header>
    <main id="main">
      <section className="hero">
        {lite ? <StaticGrid/> : <Suspense fallback={<StaticGrid/>}><RetroGrid className="hero-grid" angle={68} opacity={0.28} cellSize={62} darkLineColor="#ff6b0070" lightLineColor="#ff6b0070" aria-hidden="true"/></Suspense>}
        <div className="hero-glow" aria-hidden="true"/>
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="release"><span className="release-dot"/> EARLY DEVELOPMENT <span className="release-divider"/> v0.1.0 source</div>
            <h1>Fast. Sharp.<br/>{lite ? <span className="static-rust">Rust.</span> : <AuroraText colors={["#ffb36a","#ff6b00","#ff3d00","#ffc081"]} speed={0.6}>Rust.</AuroraText>}</h1>
            <p className="hero-subtitle">Simple graphics library in Rust — Built on wgpu <span>(DX12 · Vulkan · Metal)</span></p>
            <p className="hero-note">Build native desktop graphics with a small, approachable API. Leave the low-level setup to Blaze.</p>
            <div className="hero-actions">
              <ShimmerButton className="cta primary-cta" background="linear-gradient(110deg,#ff6b00,#ff3d00)" shimmerColor="#fff1c7" borderRadius="10px" onClick={()=>{window.location.hash="quick-start"}}>Get Started <ArrowRight size={17}/></ShimmerButton>
              <ShimmerButton className="cta secondary-cta" background="#111622" shimmerColor="#ff8a49" borderRadius="10px" shimmerDuration="5s" onClick={()=>{window.location.assign(repo)}}><Github size={18}/> GitHub <ArrowUpRight size={14}/></ShimmerButton>
            </div>
            <p className="hero-foot"><span>Open source</span><span>Native graphics</span><span>Rust + WGSL</span>{!reduced && <button type="button" className="intro-replay" onClick={() => setIntroOpen(true)}><Play size={13} fill="currentColor"/> Watch intro</button>}</p>
          </div>
          <div className="hero-art">
            <div className="orbital-ring ring-one"/><div className="orbital-ring ring-two"/><div className="flame-halo"/>
            <img className="hero-flame" src="/flame-512.webp" srcSet="/flame-320.webp 320w, /flame-512.webp 512w, /flame-768.webp 768w" sizes="(max-width: 640px) 65vw, (max-width: 900px) 36vw, 425px" width="512" height="512" alt="Blaze's orange flame logo" fetchPriority="high"/>
            <div className="floating-code"><span className="small-dot"/> <code>scene.triangle()</code></div>
            <span className="art-label"><span/> BLAZE GRAPHICS / WGPU</span>
          </div>
        </div>
        <div className="container backend-strip"><span className="backend-label">GRAPHICS BACKENDS</span><div className="backend-items"><span><Layers size={19}/> wgpu</span><span><Monitor size={19}/> DirectX 12</span><span><Triangle size={19}/> Vulkan</span><span><Cpu size={19}/> Metal</span></div><p>Windows tested; Linux and macOS verification pending.</p></div>
      </section>
      <section className="section container" id="quick-start">
        <div className="section-heading"><span className="section-kicker"><Code2 size={15}/> QUICK START</span><h2>From Rust to <span>your first pixel.</span></h2><p>A native window and a triangle. No renderer setup in your application code.</p></div>
        <div className="quick-grid">
          <div className="code-panel">
            <div className="panel-header"><span><span className="file-icon">RS</span> examples/triangle.rs</span><CopyButton value={rustCode}/></div>
            <pre className="rust-code"><code><span className="line-number">1</span><span className="syntax-purple">use</span> blaze::<span className="syntax-gold">Quality</span>;{"\n"}<span className="line-number">2</span>{"\n"}<span className="line-number">3</span><span className="syntax-purple">fn</span> <span className="syntax-blue">main</span>() -&gt; <span className="syntax-gold">Result</span>&lt;(), Box&lt;dyn std::error::Error&gt;&gt; {"{"}{"\n"}<span className="line-number">4</span>    blaze::<span className="syntax-blue">run</span>(Quality::<span className="syntax-gold">Standard</span>, |scene| scene.<span className="syntax-blue">triangle</span>()){"\n"}<span className="line-number">5</span>{"}"}</code></pre>
            <div className="panel-footer"><span><span className="small-dot"/> Real example from the repository</span><a href={source("examples/triangle.rs")}>View source <ArrowUpRight size={14}/></a></div>
            <MotionBeam enabled={!lite} size={110} duration={11} colorFrom="#ff6b00" colorTo="#ff3d00" />
          </div>
          <div className="run-panel">
            <div className="panel-header"><span><TerminalIcon size={17}/> Terminal</span><CopyButton value={commands}/></div>
            {lite ? <StaticTerminal commands={commands}/> : <Suspense fallback={<StaticTerminal commands={commands}/>}><AnimatedTerminal commands={commands}/></Suspense>}
            <p className="run-hint"><Monitor size={16}/> Requires Rust and a native GPU backend. The sample does not run inside this browser.</p>
            <a className="text-link" href="https://rustup.rs">Install Rust <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="banner-panel"><img src="/banner-640.webp" srcSet="/banner-640.webp 640w, /banner-1280.webp 1280w" sizes="(max-width: 900px) calc(100vw - 40px), min(1180px, calc(100vw - 72px))" decoding="async" alt="Blaze banner — Fast. Sharp. Rust." width="1280" height="320" loading="lazy"/></div>
      </section>
      <section className="section container" id="features">
        <div className="section-heading"><span className="section-kicker"><Zap size={15}/> IN THE SOURCE</span><h2>Small API. <span>Real graphics.</span></h2><p>Implemented in the local source tree. Features are experimental and may change before a release.</p></div>
        <BentoGrid className="feature-grid">
          <BentoCard className="feature-card feature-wide" name="A scene in a few lines" description="One run function, scene commands, native window management and quality selection." Icon={Code2} href={source("src/lib.rs")} cta="Read the API" background={<div className="feature-visual api-visual"><code>blaze::run(quality, |scene| { '{' }<br/> &nbsp; scene.triangle()<br/>{'}'})</code><MotionBeam enabled={!lite} size={100} duration={12} colorFrom="#ff6b00" colorTo="#ff3d00"/></div>}/>
          <BentoCard className="feature-card" name="Quality presets & MSAA" description="UltraLite uses one sample; Lite, Standard and Plus target 4× MSAA, with GPU fallback." Icon={Layers} href={source("src/quality.rs")} cta="Quality source" background={<div className="feature-visual quality-visual">{["UltraLite","Lite","Standard","Plus"].map((q,i)=><span key={q} style={{opacity:.45+i*.18}}>{q}</span>)}</div>}/>
          <BentoCard className="feature-card" name="Perspective & 3D" description="Perspective camera, depth buffer, 3D triangles and rotating cube." Icon={Camera} href={source("src/camera.rs")} cta="Camera source" background={<div className="feature-visual visual-center"><Box size={100} strokeWidth={0.65}/></div>}/>
          <BentoCard className="feature-card" name="Textures & filtering" description="RGBA8 sRGB textures, generated mipmaps and quality-dependent anisotropic filtering." Icon={Layers} href={source("src/texture.rs")} cta="Texture source" background={<div className="feature-visual texture-visual"/>}/>
          <BentoCard className="feature-card" name="Lighting & PBR" description="Directional Lambert lighting and Cook–Torrance PBR for opaque materials." Icon={Sun} href={source("src/material.rs")} cta="Material source" background={<div className="feature-visual visual-center"><div className="material-sphere"/></div>}/>
          <BentoCard className="feature-card" name="Shadow mapping" description="Directional depth map, quality-based PCF and depth/normal bias." Icon={Triangle} href={source("src/shadow.rs")} cta="Shadow source" background={<div className="feature-visual visual-center"><div className="shadow-demo"><div/><span/></div></div>}/>
          <BentoCard className="feature-card feature-wide" name="HDR & tone mapping" description="Optional floating-point intermediate rendering, exposure, ACES approximation and Reinhard for SDR output." Icon={Monitor} href={source("src/hdr.rs")} cta="HDR source" background={<div className="feature-visual hdr-visual"><div/><div/><div/><div/><div/><div/></div>}/>
        </BentoGrid>
      </section>
      <section className="section container" id="architecture">
        <div className="section-heading"><span className="section-kicker"><Cpu size={15}/> ARCHITECTURE</span><h2>Focus on your scene.<br/><span>Blaze handles the layers.</span></h2><p>A thin graphics layer built on wgpu, winit, pollster and WGSL.</p></div>
        <div className="architecture"><MotionBeam enabled={!lite} duration={14} size={130} colorFrom="#ff6b00" colorTo="#ff3d00"/><div className="arch-node"><Code2 size={22}/><strong>Your Rust application</strong><small>Scene commands</small></div><ChevronRight className="arch-arrow"/><div className="arch-node arch-highlight"><img src="/flame-64.webp" alt="" width="40" height="40"/><strong>Blaze</strong><small>Scene · Renderer · Quality</small></div><ChevronRight className="arch-arrow"/><div className="arch-node"><Layers size={22}/><strong>wgpu</strong><small>Graphics abstraction</small></div><ChevronRight className="arch-arrow"/><div className="arch-node"><Cpu size={22}/><strong>GPU</strong><small>DX12 · Vulkan · Metal</small></div></div>
      </section>
      <section className="section container" id="roadmap">
        <div className="section-heading"><span className="section-kicker"><Triangle size={15}/> ROADMAP</span><h2>Built in the open.</h2><p>Blaze is in early development. No published crate or stable API yet.</p></div>
        <div className="roadmap"><div><h3><Check size={18}/> Implemented</h3>{["Native window and triangle","Scene API, camera and MSAA","Textures and lighting","PBR, shadows and HDR pipeline"].map(x=><p key={x}><Check size={16}/>{x}</p>)}</div><div><h3><span className="roadmap-dot"/> Next steps</h3>{["glTF model loading","Linux and macOS runtime validation","Visual comparison of four quality presets","Frame-time measurement"].map(x=><p key={x}><span className="roadmap-circle"/>{x}</p>)}</div></div>
        <a className="text-link roadmap-link" href={source("TODO.md")}>Read the project roadmap <ArrowUpRight size={15}/></a>
      </section>
      <section className="container closing"><img src="/flame-320.webp" alt="" width="75" height="75"/><div><h2>Your next scene starts here.</h2><p>Explore the source, try an example, or help shape Blaze.</p></div><a className="closing-button" href={repo}><Github size={19}/> Explore on GitHub <ArrowUpRight size={16}/></a></section>
    </main>
    <footer className="container footer"><a className="brand" href="#"><img src="/flame-64.webp" alt="" width="28" height="28"/> blaze<span className="brand-dot">.</span></a><p>Rust graphics library · Early development</p><div><a href={source("README.md")}>README</a><a href={source("ARCHITECTURE.md")}>Architecture</a><a href={repo}>GitHub</a></div></footer>
  </>
}
export default App
