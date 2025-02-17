'use client'
import React from 'react';

interface Props {
    children: React.ReactNode
    onSubmit: (e: any) => any
}
export default function Form(props: Props) {
    return <form onSubmit={props.onSubmit}>
        {props.children}
    </form>
}