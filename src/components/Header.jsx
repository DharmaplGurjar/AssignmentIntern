import React from 'react'


export default function Header() {
return (
<header className="header">
<div className="container header__inner">
<a href="#" className="logo" aria-label="Home">
<span className="logo__dot" />
<span className="logo__text">Portfolio</span>
</a>
<nav className="nav" aria-label="Primary">
<a className="nav__link" href="#work">Work</a>
<a className="nav__link" href="#about">About</a>
<a className="nav__link" href="#contact">Contact</a>
</nav>
</div>
</header>
)
}