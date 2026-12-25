import Image from "next/image";

export default function FirstPage() {
    return (
        <div className="w-full h-screen flex">
            <Image
                src={"/logo-big.png"}
                className="w-4/5 h-auto mx-auto my-auto animate-pulse"
                alt=""
                width={150}
                height={250}
            />
        </div>
    )
}