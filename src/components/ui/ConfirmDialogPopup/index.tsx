'use client'

import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@nextui-org/react"
import React from "react"

interface ConfirmDialogPopupProps {
    label: string
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full"
    title: string
    children: string|React.ReactNode
    onConfirm?: ()=> any
    onCancel?: ()=> any
}
export default function ConfirmDialogPopup(props: ConfirmDialogPopupProps){
    const [isOpen, setIsOpen] = React.useState(false);

    return <>
        <button onClick={() => setIsOpen(true)} className='py-[4px] px-[15px] rounded bg-primary text-[13px] text-white hover:bg-primary/60 duration-300'>{props.label}</button>
        <Modal isOpen={isOpen} onClose={()=>setIsOpen(false)} size={props.size}>
            <ModalContent>
                <ModalHeader>
                    <p>{props.title}</p>
                </ModalHeader>
                <ModalBody>
                    {props.children}
                </ModalBody>
                <ModalFooter className='flex items-center justify-end gap-[10px]'>
                    <p className='text-gray-400 text-[13px] cursor-pointer' onClick={()=>{
                        setIsOpen(false)
                        if(props.onCancel) props.onCancel();
                    }}>Annuler</p>
                    <p className='text-white bg-primary hover:bg-primary/60 duration-300 py-[4px] rounded px-[15px] text-[13px] cursor-pointer' onClick={()=>{
                        setIsOpen(false)
                        if (props.onConfirm) props.onConfirm()
                    }}>Continuer</p>
                </ModalFooter>
            </ModalContent>
        </Modal>
    </>
}