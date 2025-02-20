'use client'

import React, { useEffect } from 'react';
import { NextUIProvider } from "@nextui-org/react";
import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import cookies from '@/lib/shared/cookies';
import WebSocketProvider from './WebSocketProvider';
import { ToastContainer, toast } from 'react-toastify';


interface AppProvidersProps {
    children: React.ReactNode
}
export default function AppProviders(props: AppProvidersProps) {

    useEffect(() => {
        cookies.set("hostname", `${window.location.host}`);
    }, []);

    return <Provider store={store}>
        <NextUIProvider>
            <>
                <WebSocketProvider>
                    {props.children}
                </WebSocketProvider>
                <ToastContainer />
            </>

        </NextUIProvider>
    </Provider>

}