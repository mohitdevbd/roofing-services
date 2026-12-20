import type {Metadata} from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Elite Roofing & Siding | Strong, Reliable Roofing You Can Trust',
  description: 'Serving homeowners across the USA with expert roofing and siding solutions. Get your free estimate today.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="font-inter antialiased"><aside style={{position:"fixed",bottom:6,right:6,zIndex:9999,color:"white",background:"#171d29",padding:6,fontSize:12,pointerEvents:"none"}}>Illustrative content</aside>{children}</body>
    </html>
  );
}
