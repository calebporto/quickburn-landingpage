import Image from "next/image";

export default function FirstPage() {
    return (
        <div className="w-full h-screen flex flex-col">
            <div className="w-full h-[90%] flex pt-4">
                <Image
                    src={"/logo-big.png"}
                    className="w-4/5 h-auto mx-auto my-auto animate-pulse"
                    alt=""
                    width={150}
                    height={250}
                />
            </div>
            <p className="w-full text-center text-white text font-bold">Em desenvolvimento...</p>
        </div>
    )
}