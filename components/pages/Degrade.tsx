export default function Degrade(props: {
    variant: "bottom" | "top"
}) {
    if (props.variant == "bottom") {
        return (
            <div id="degrade" className="w-full h-[10vh] bg-linear-to-t from-gray-950/10 via-gray-950/50 to-gray-950/90"></div>
        )
    }
    return (
        <div id="degrade" className="w-full h-[10vh] bg-linear-to-b from-gray-950/10 via-gray-950/50 to-gray-950/90"></div>
    )
}