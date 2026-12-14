import Link from "next/link";
import GarmentArt from "@/components/GarmentArt";

export default function NotFound() {
  return (
    <section className="container grid min-h-[80vh] place-items-center pt-24 text-center">
      <div>
        <div className="relative mx-auto h-56 w-56 animate-[float_4s_ease-in-out_infinite]"><GarmentArt kind="tee" color="#FFC21A" tint="#F6C7D0" /></div>
        <p className="h-display mt-6 text-8xl">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold">This page went out of style</h1>
        <p className="mt-2 opacity-70">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn-dark">Back home</Link><Link href="/shop" className="btn-line">Visit the shop</Link></div>
      </div>
      <style>{`@keyframes float{50%{transform:translateY(-14px) rotate(-4deg)}}`}</style>
    </section>
  );
}
