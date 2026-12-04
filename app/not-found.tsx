import Link from 'next/link';
import { Header, Footer } from '@/components/ui';
export default function NotFound(){return <div id="top"><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" className="shell not-found"><h1>This page wandered off.</h1><p>The analysis you’re looking for may have moved. You can find all three projects on the home page.</p><Link className="button primary" href="/">Back to the portfolio</Link></main><Footer/></div>;}
