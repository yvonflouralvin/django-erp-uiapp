'use client'
import toastify from '@/lib/shared/toastify';
import { Modal, ModalBody, ModalContent, ModalHeader, Spinner } from '@nextui-org/react'; 
import React from 'react';


interface Props { 
    message: string 
    color: string
    icon?: React.ReactNode
    onAction: ()=> Promise<any>
    btnTitle: string
    popupTitle: string
}
export default function OnActionButton(props: Props) {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isConfirming, setIsConfirming] = React.useState(false)

    const handleConfirm = async () => {
        setIsConfirming(true);
        try {
            await props.onAction();
            toastify("Action réussie !", { type: "success" }) 
            setIsOpen(false)
        } catch (e) {
            toastify("Action échouée !", { type: "warning" }) 
        }
        setIsConfirming(false)
    }
    return <>
        <div>
            <button onClick={() => setIsOpen(true)} className={`text-[13px] flex gap-[7px] items-center py-[4px] px-[15px] text-white ${props.color} rounded duration-300`}>{props.icon} {props.btnTitle}</button>
        </div>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
            <ModalContent>
                <ModalHeader>{props.popupTitle}</ModalHeader>
                <ModalBody>
                    <p>{props.message}</p>
                    <div className='flex w-full items-center justify-end'>
                        {
                            isConfirming === false ?
                                <button onClick={handleConfirm} className={`text-[13px] flex gap-[7px] items-center py-[4px] px-[15px] text-white ${props.color} rounded duration-300`}>{props.icon} Supprimer</button>
                                : <Spinner size='sm' color='danger' />
                        }
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    </>
}