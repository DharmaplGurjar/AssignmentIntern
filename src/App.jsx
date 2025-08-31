import React from 'react'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import EditableSection from './components/EditableSection.jsx'


export default function App() {
return (
<div className="app">
<Header />
<main>
<HeroSection />


{/* Editable About section (Inline Edit + API POST) */}
<section className="section">
<div className="container">
<h2 className="section__title">About Me</h2>
<EditableSection
componentName="AboutSection"
fieldName="description"
initialValue={
`I'm a front-end developer focusing on clean UI, accessibility, and performance. ` +
`I enjoy building pixel-perfect interfaces and adding small interactions that feel delightful.`
}
/>
</div>
</section>


{/* Portfolio grid (static placeholders) */}
<section className="section section--muted">
<div className="container">
<h2 className="section__title">Selected Work</h2>
<div className="grid">
{[1,2,3,4,5,6].map((i) => (
<div key={i} className="card">
<div className="card__thumb" aria-hidden="true"></div>
<div className="card__body">
<h3 className="card__title">Project {i}</h3>
<p className="card__text">Short description of the project with 1–2 lines of context.</p>
<button className="btn btn--ghost">View Case Study</button>
</div>
</div>
))}
</div>
</div>
</section>
</main>


<footer className="footer">
<div className="container footer__inner">
<p>© {new Date().getFullYear()} Your Name — All rights reserved.</p>
</div>
</footer>
</div>
)
}