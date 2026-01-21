'use client'
import toastify from '@/lib/shared/toastify';
import { Modal, ModalBody, ModalContent, ModalHeader, Spinner } from '@nextui-org/react'; 
import React from 'react';


interface Props { 
    message: string | React.ReactNode
    color: string
    icon?: React.ReactNode
    onAction: ()=> Promise<any>
    btnTitle?: string
    popupTitle: string
    renderActionButton?: ()=> React.ReactNode
    open?: boolean
    onClose?: ()=> any
    successMessage?: string
    errorMessage?: string
}
export default function OnActionButton(props: Props) {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isConfirming, setIsConfirming] = React.useState(false)

    const handleConfirm = async () => {
        setIsConfirming(true);
        try {
            await props.onAction();
            toastify(props.successMessage || "Action réussie !", { type: "success" }) 
            setIsOpen(false)
            props.onClose?.()
        } catch (e) {
            toastify(props.errorMessage || "Action échouée !", { type: "warning" }) 
        }
        setIsConfirming(false)
    }
    return <>
        {
            props.renderActionButton ? props.renderActionButton() : <>
                {
                    props.btnTitle && <button onClick={() => setIsOpen(true)} className={`text-[13px] flex gap-[7px] items-center py-[4px] px-[15px] text-white ${props.color} rounded duration-300`}>{props.icon} {props.btnTitle}</button>
                }
            </>
        } 
        <Modal isOpen={props.open !== undefined ? props.open : isOpen} onClose={props.onClose !== undefined ? props.onClose : () => setIsOpen(false)}>
            <ModalContent>
                <ModalHeader>{props.popupTitle}</ModalHeader>
                <ModalBody>
                    <div>{props.message}</div>
                    <div className='flex w-full items-center justify-end'>
                        {
                            isConfirming === false ?
                                <button onClick={handleConfirm} className={`text-[13px] flex gap-[7px] items-center py-[4px] px-[15px] text-white ${props.color} rounded duration-300`}>{props.icon} Continuer</button>
                                : <Spinner size='sm' color='danger' />
                        }
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    </>
}