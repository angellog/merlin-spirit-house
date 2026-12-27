import ConditionalSanityLive from "@/components/ConditionalSanityLive";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import ConversionTracking from "@/components/ConversionTracking";
import GateRoot from "@/components/gate/GateRoot";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <GateRoot>
      <div className="flex min-h-screen flex-col">
        <Analytics />
        <ConversionTracking />
        <Navbar />
        {/*
          The dock sits over the foot of the page on a phone, so the last
          section needs room to clear it.
        */}
        <main className="flex-1 pb-20 xl:pb-0">{children}</main>
        <Footer />
        <ConditionalSanityLive />
      </div>
    </GateRoot>
  );
}
