import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { resumes } from '@/lib/projects';
import { ThemeToggle } from './theme-toggle';
export function Header({ home = false }: { home?: boolean }) { return <header className="site-header shell"><Link className="wordmark" href="/" aria-label="Victor Adegbulugbe home">Victor Adegbulugbe<span>.</span></Link><nav aria-label="Main navigation"><Link href={home ? '#work' : '/#work'}>Work</Link><Link href={home ? '#about' : '/#about'}>About</Link><Link href={home ? '#contact' : '/#contact'}>Contact</Link><a className="mobile-resume" href={resumes.scientist} download>Resume</a></nav><div className="header-actions"><a className="nav-resume" href={resumes.scientist} download>Resume <Download size={15}/></a><ThemeToggle/></div></header>; }
export function Arrow({ down = false }: { down?: boolean }) { return down ? <ArrowDown size={19} aria-hidden="true"/> : <ArrowUpRight size={19} aria-hidden="true"/>; }
export function Footer() { return <footer className="shell footer"><span>© {new Date().getFullYear()} Victor Adegbulugbe</span><a href="#top">Back to top <Arrow/></a></footer>; }

