'use client'
import React from 'react'
import useEvent from '@/lib/hooks/useEvent';
interface Props {
    children: React.ReactNode
}
export default function WebSocketProvider(props: Props) {
    const socket = React.useRef<WebSocket | undefined>();
    const { dispatch } = useEvent()

    const init = React.useCallback(() => {
        if (socket.current === undefined) {
            try {
                const ws = new WebSocket('/ws/user/');

                // Connection opened
                ws.onopen = function (event) {
                    // console.log('WebSocket connected!');
                    socket.current = ws;
                    // Listen for messages
                    ws.onmessage = function (event) {
                        // const data = JSON.parse(event.data);
                        const data = JSON.parse(event.data)
                        console.log(data);
                        dispatch(`ws-${data?.message?.jobId}`, data?.message?.payload)
                        // dispatch(`websocket`, data)
                    };

                    // Connection closed
                    ws.onclose = function (event) {
                        // console.log('WebSocket closed:', event);
                    };

                    // Error handling
                    ws.onerror = function (error) {
                        // console.error('WebSocket error:', error);
                    };

                };
            } catch (e) {
                console.error(e)
            }


        }
    }, [])

    React.useEffect(() => {
        init()
        console.log("Le init est appelé combien de fois ?")
    }, [])
    return props.children
}