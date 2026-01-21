'use client'
import React from 'react'

export default function TestWebSocket() {
    const [socket, setSocket] = React.useState<WebSocket | undefined>(undefined);
    // var socket: WebSocket | undefined = undefined;
    React.useEffect(() => {
       try{
        if (socket === undefined) {
            const _socket = new WebSocket('wss://isp.saas.cd/ws/user/');
            // Connection opened
            _socket.onopen = function (event) {
                console.log('WebSocket connected!');
                setSocket(_socket);
            };

            // Listen for messages
            _socket.onmessage = function (event) {
                // const data = JSON.parse(event.data);
                console.log('Message from server:', event.data);
            };

            // Connection closed
            _socket.onclose = function (event) {
                console.log('WebSocket closed:', event);
            };

            // Error handling
            _socket.onerror = function (error) {
                console.error('WebSocket error:', error);
            };
        }
       }catch(e){

       }
    }, [socket])

    const handleSendMessage = () => {
        if (socket === undefined) return;
        socket.send(JSON.stringify({ message: 'Le message que tu envoie' }))
    }

    return <div>
        <h1>We are in test Websocket</h1>
        {socket && <button onClick={handleSendMessage}>send message !</button>}

    </div>
}