import { Button, cn } from "@heroui/react";

export default function ThirdPage() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-black/90 via-red-950/90 via-70% to-orange-700/90 pt-8 px-2">
            <p className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] w-full mx-auto text-xl text-start font-medium text-white mb-6">
                Características do <span className="text-2xl font-black">QUICK BURN</span>:
            </p>
            <ul className="text-white space-y-2 list-none">
                {[
                    "Treinos curtos de 10 a 20 minutos",
                    "Exercícios aeróbicos multiarticulares de alta intensidade",
                    "Adaptável a todos os níveis de condicionamento e biotipo",
                    "Pensado para ser feito em qualquer espaço da casa",
                    "Aulas fáceis e didáticas",
                    "Portfólio de dietas adaptadas ao estado físico do aluno *",
                    "Resultados já na primeira semana **"
                ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <span className="text-orange-500">✅</span>
                        {item}
                    </li>
                ))}
            </ul>
            <div className="w-full flex flex-col z-50 mt-12">
                <p className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] w-5/6 mx-auto text-xl text-center font-medium text-white">
                    Saia do sedentarismo!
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
                <p className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] w-5/6 mx-auto text-xl text-center font-medium text-white">
                    para entrar para a pré lista de lançamento do
                </p>
                <p className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-4xl w-full text-center font-black">QUICK BURN</p>
            </div>
        </div>
    )
}