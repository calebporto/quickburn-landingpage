"use client"

import { gerarRespostas, RespostaOpcao } from "@/app/utils/functions";
import { Button, Checkbox, CheckboxGroup, cn, Description, Label } from "@heroui/react";
import { useState } from "react";

export default function FourthPage() {
    const [onChecking, setOnChecking] = useState<boolean>(false)
    const [result, setResult] = useState<RespostaOpcao[] | null>(null)
    const [selected, setSelected] = useState<string[]>([])

    function checkResult() {
        setOnChecking(true)

        const checkedResults = gerarRespostas(selected)
        console.log(checkedResults)
        setResult(checkedResults)

        setOnChecking(false)
    }

    return (
        <div className="h-auto w-full flex flex-col">
            <div className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] px-2 pt-8 bg-gradient-to-b from-orange-700/90 via-red-950/90 via-30% to-gray-950/90 min-h-screen w-full flex flex-col">
                <p className="bg-gray-900/60 p-2 rounded w-full mx-auto text-3xl text-center font-medium text-white mb-6">
                    Vamos testar se o QUICK BURN é para você.
                </p>

                <CheckboxGroup className="px-4" name="teste" value={selected} onChange={setSelected}
                >
                    <Label className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-xl">Marque as opções que se encaixam com você:</Label>
                    <Checkbox value="sobrepeso">
                        <Checkbox.Content className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-lg">
                            <Checkbox.Control className="before:bg-orange-600">
                                <Checkbox.Indicator />
                            </Checkbox.Control>
                            Estou acima do peso ideal
                        </Checkbox.Content>
                        <Description className="text-gray-300">Independente do grau de obesidade</Description>
                    </Checkbox>
                    <Checkbox value="tempo">
                        <Checkbox.Content className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-lg">
                            <Checkbox.Control className="before:bg-orange-600">
                                <Checkbox.Indicator />
                            </Checkbox.Control>
                            Não tenho tempo para treinar
                        </Checkbox.Content>
                        <Description className="text-gray-300">Motivo: Trabalho, filhos, casa, etc</Description>
                    </Checkbox>
                    <Checkbox value="sedentario">
                        <Checkbox.Content className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-lg">
                            <Checkbox.Control className="before:bg-orange-600">
                                <Checkbox.Indicator />
                            </Checkbox.Control>
                            Sou sedentário
                        </Checkbox.Content>
                        <Description className="text-gray-300">Não pratica atividades físicas regulares</Description>
                    </Checkbox>
                    <Checkbox value="dinheiro">
                        <Checkbox.Content className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-lg">
                            <Checkbox.Control className="before:bg-orange-600">
                                <Checkbox.Indicator />
                            </Checkbox.Control>
                            Não tenho dinheiro para mensalidade de academia
                        </Checkbox.Content>
                        <Description className="text-gray-300">Precisa de um valor acessível</Description>
                    </Checkbox>
                    <Checkbox value="naogostamusculacao">
                        <Checkbox.Content className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-lg">
                            <Checkbox.Control className="before:bg-orange-600">
                                <Checkbox.Indicator />
                            </Checkbox.Control>
                            Não gosto de musculação
                        </Checkbox.Content>
                        <Description className="text-gray-300"></Description>
                    </Checkbox>
                    <Checkbox value="saude">
                        <Checkbox.Content className="[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] text-white text-lg">
                            <Checkbox.Control className="before:bg-orange-600">
                                <Checkbox.Indicator />
                            </Checkbox.Control>
                            Estou com as taxas alteradas
                        </Checkbox.Content>
                        <Description className="text-gray-300">Colesterol, glicose, triglicerídeos, etc</Description>
                    </Checkbox>
                </CheckboxGroup>
                <Button
                    onClick={checkResult}
                    className={
                        cn(
                            "bg-gradient-to-r from-red-700 via-orange-500 to-yellow-400",
                            "mx-auto my-8 w-full text-lg font-bold",
                            "[text-shadow:2px_2px_4px_rgba(0,0,0,0.8)]",
                            "animate-[soft-pulse_2s_ease-in-out_infinite]"
                        )
                    }
                    size="lg"

                >
                    Resultado do teste
                </Button>
            </div>

        </div>
    )
}