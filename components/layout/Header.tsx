import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-black/80 text-white p-2">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="font-semibold  flex items-center gap-1">
          <Image
            src="/logo.jpg"
            alt="logo"
            width={60}
            height={60}
            className="scale-110 hover:contrast-125"
          />
          <span>CoinPulse</span>
        </Link>

        <nav>
          <Link className="navlink" href={"/"}>
            Home
          </Link>
          <Link className="navlink" href={"/coins"}>
            All Coins
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
