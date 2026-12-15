import './globals.css';
import './brand.css';
import './workforce.css';
import './secure.css';
import './demo.css';
export const metadata={
  title:'Ash8raf 3D HQ — Interactive portfolio demo',
  description:'An interactive 3D workforce and task-management showcase by Achraf Chibane. No accounts or API keys needed.',
  icons:{icon:(process.env.NEXT_PUBLIC_DEMO_BASE_PATH||'')+'/brand/ash8raf-mascot.webp'}
};
export default function RootLayout({children}){return <html lang="en"><body>{children}</body></html>}
