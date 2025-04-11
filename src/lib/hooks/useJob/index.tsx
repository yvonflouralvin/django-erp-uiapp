'use client'
import React from 'react'
import useEvent from '../useEvent'


interface Props {
    onTrigger : (e: any) => Promise<string|undefined>
    callback: <T>(payload: {jobId: string, payload: T})=> any
}

export default function useJob(props: Props){ 

    const [isRunning, setIsRunning] = React.useState<boolean>(false);
    const jobID = React.useRef<string>()
    
    useEvent((eventId, payload)=>{
        console.log("Event : ", payload)
        console.log("jobID", jobID.current, eventId, (eventId === jobID.current))
        if(eventId === `ws-${jobID.current}`){
            props.callback({
                ...payload, 
                jobId: jobID.current
            })
        }
    })

    const handleTrigger = async (e: any)=>{
        setIsRunning(true)
        try{
            const _jobID = await props.onTrigger(e);
            jobID.current = _jobID;
        }catch(e1){
            console.log(e1)
        }
        setIsRunning(false)
    }

    return {
        trigger: handleTrigger,
        running: isRunning
    }
}