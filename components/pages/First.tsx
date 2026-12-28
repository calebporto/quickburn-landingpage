import { Button, cn } from "@heroui/react";
import Image from "next/image";

export default function FirstPage() {
    return (
        <div className="w-full min-h-screen lg:h-screen flex flex-col bg-gray-950/95">
            <div className="w-full h-2/3 flex pt-4 relative">
                <Image
                    src={"/igor2.png"}
                    className="h-full w-auto mx-auto rounded-full"
                    width={1200}
                    height={4000}
                    alt="Igor"
                />
                {/* <Image
                    src={"/logo-big.png"}
                    className="w-full lg:w-auto h-auto lg:h-4/5 mx-auto my-auto animate-pulse"
                    alt=""
                    width={450}
                    height={750}
                    loading="eager"
                />
                <Image
                    src={"/igor.png"}
                    width={1200}
                    height={4000}
                    alt=""
                    className="w-1/2 h-auto z-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                /> */}
            </div>
            <div className="w-full flex flex-col -mt-8 z-50">
                <p className="w-5/6 mx-auto text-xl text-center font-medium text-white">
                    Se você chegou até aqui é porque decidiu <span className="font-black text-2xl">mudar de vida</span>, e eu sei <span className="font-black text-2xl">exatamente</span> como te ajudar!
                </p>
                <Button
                    className={
                        cn(
                            "bg-gradient-to-r from-red-700 via-orange-500 to-yellow-400",
                            "mx-auto my-4 w-1/2 text-lg font-bold",
                            "[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)]",
                            "animate-[soft-pulse_2s_ease-in-out_infinite]"
                        )
                    }
                    size="lg"
                    
                >
                    Clique Aqui
                </Button>
                <p className="w-5/6 mx-auto text-xl text-center font-medium text-white">
                    para entrar para a pré lista de lançamento do
                </p>
                <p className="text-white text-4xl w-full text-center font-black">QUICK BURN</p>
            </div>
        </div>
    )
}