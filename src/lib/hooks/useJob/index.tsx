'use client'
import React from 'react'
import useEvent from '../useEvent'


interface Props {
    onTrigger : () => Promise<string>
    callback: (payload: any)=> any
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

    const handleTrigger = async ()=>{
        setIsRunning(true)
        try{
            const _jobID = await props.onTrigger();
            jobID.current = _jobID;
        }catch(e){

        }
        setIsRunning(false)
    }

    return {
        trigger: handleTrigger,
        running: isRunning
    }
}