import Link from "next/link";
import { Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neo-bg pt-24 pb-12 px-4 md:px-8 relative z-10 bg-neo-grid border-t-8 border-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-24">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 border-4 border-black bg-neo-accent px-4 py-2 w-fit shadow-neo-sm -rotate-2">
            UIC<Star className="inline-block ml-2 w-12 h-12 fill-black" />
          </h2>
          <div className="border-4 border-black bg-neo-white p-6 shadow-neo-sm rotate-1 max-w-sm">
            <p className="font-bold uppercase tracking-widest text-sm leading-relaxed text-black">
              A digital identity architecture studio. Strategy, motion, and engineering for modern brands.
            </p>
          </div>
        </div>
        
        <div>
          <h4 className="font-black uppercase tracking-widest text-xl mb-6 border-b-4 border-black pb-4">Social</h4>
          <ul className="flex flex-col gap-4 font-bold uppercase text-sm tracking-widest">
            <li><Link href="#" className="hover:bg-neo-accent hover:border-black hover:px-2 border-4 border-transparent transition-all">Instagram</Link></li>
            <li><Link href="#" className="hover:bg-neo-accent hover:border-black hover:px-2 border-4 border-transparent transition-all">Twitter</Link></li>
            <li><Link href="#" className="hover:bg-neo-accent hover:border-black hover:px-2 border-4 border-transparent transition-all">LinkedIn</Link></li>
            <li><Link href="#" className="hover:bg-neo-accent hover:border-black hover:px-2 border-4 border-transparent transition-all">Awwwards</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-black uppercase tracking-widest text-xl mb-6 border-b-4 border-black pb-4">Office</h4>
          <ul className="flex flex-col gap-4 font-bold uppercase text-sm tracking-widest">
            <li>Digital Native</li>
            <li>Global Reach</li>
            <li className="mt-4">
              <Link href="mailto:hello@uic.studio" className="bg-neo-secondary border-4 border-black px-4 py-2 shadow-neo-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all block w-fit">
                HELLO@UIC.STUDIO
              </Link>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t-4 border-black font-bold text-xs uppercase tracking-widest bg-neo-white border-4 p-4 shadow-neo-sm">
        <p>© {new Date().getFullYear()} Unique Identity Creation. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="#" className="hover:bg-neo-accent px-2 py-1 border-2 border-transparent hover:border-black transition-all">Privacy</Link>
          <Link href="#" className="hover:bg-neo-accent px-2 py-1 border-2 border-transparent hover:border-black transition-all">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
