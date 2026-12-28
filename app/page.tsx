import Degrade from "@/components/pages/Degrade";
import FirstPage from "@/components/pages/First";
import FourthPage from "@/components/pages/Fourth";
import SecondPage from "@/components/pages/Second";
import ThirdPage from "@/components/pages/Third";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="w-full h-screen fixed inset-0 z-0 bg-black flex flex-col items-center justify-center">
        <Image
          src={"/logo-big.png"}
          className="w-full lg:w-auto h-auto lg:h-4/5 mx-auto my-auto animate-pulse"
          alt=""
          width={450}
          height={750}
          loading="eager"
        />
      </div>
      <div className="fixed inset-0 z-10 overflow-y-auto overflow-x-hidden">
        <div className="lg:w-1/2 lg:mx-auto">
          <FirstPage />
          <SecondPage />
          <ThirdPage />
          <FourthPage />
        </div>
      </div>
    </div>
  );
}
