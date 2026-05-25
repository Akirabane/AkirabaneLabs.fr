import Nav from "../../components/interactive/Nav";
import Footer from "../../components/sections/Footer";
import ChatBot from "../../components/interactive/ChatBot";
import { SITE_CONFIG } from "../../lib/content";

export default function SubPagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav logo={SITE_CONFIG.logo as "slash"} base="/" />
      <main className="page-layout">
        {children}
      </main>
      <Footer logo={SITE_CONFIG.logo as "slash"} base="/" />
      {SITE_CONFIG.showChatbot && <ChatBot />}
    </>
  );
}
