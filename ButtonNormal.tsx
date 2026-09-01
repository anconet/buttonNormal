export default function ButtonNormal({ styling, isSelected, text, action, buttonType = "button" }: {
    styling?: "Normal" | "Caution"
    isSelected?: boolean,
    text: string,
    action: () => void,
    buttonType?: "button" | "submit" | "reset"
}) {

    let TempClassName: string
    switch (styling) {
        case "Caution":
            TempClassName = `
            h-8 w-24 
            flex-row rounded-md
            text-pink-400 bg-slate-800
            hover:text-slate-200 hover:bg-pink-600 
            active:text-slate-200 active:bg-pink-700
            `
            break;

        default:
            TempClassName = `
            h-8 w-24 
            flex-row rounded-md
            text-slate-200 
            hover:bg-teal-500
            active:bg-teal-600
            ${(isSelected) ? "bg-slate-700 shadow-md shadow-black" : "bg-slate-800"}
            `
            break;
    }

    return <button
        className={TempClassName}
        type={buttonType}
        onClick={() => action()}>{text}
    </button>

}

