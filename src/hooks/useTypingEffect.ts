import { useEffect, useState } from "react"

export default function useTypingEffect(text: string, speed: number = 50, delay: number = 500) {
        const [displayedText,setDisplayedText] = useState('')
        const [i,setI] = useState(0)

        useEffect(()=>{
            if(!text) return
            let timer: NodeJS.Timeout
            const startTyping = () =>{
                if(i < text.length){
                    setDisplayedText(prev => prev + text.charAt(i))
                    setI(prev => prev + 1)
                    timer = setTimeout(startTyping, speed)
                }
            }
            timer = setTimeout(startTyping, delay);
            return () => clearTimeout(timer);
            },[text, speed, delay, i])

        return displayedText
}