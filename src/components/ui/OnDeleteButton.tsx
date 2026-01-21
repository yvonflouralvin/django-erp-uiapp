'use client'
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';
import toastify from '@/lib/shared/toastify';
import { Modal, ModalBody, ModalContent, ModalHeader, Spinner } from '@nextui-org/react';
import { TrashIcon } from 'lucide-react';
import React from 'react';


interface Props {
    url: string
    message: string
    back_url: string
}
export default function OnDeleteButton(props: Props) {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false)

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            await api(cookies).delete(props.url);
            toastify("Suppréssion réussie !", { type: "success" })
            window.location.href = props.back_url;
        } catch (e) {

        }
        setIsDeleting(false)
    }
    return <>
        <div>
            <button onClick={() => setIsOpen(true)} className='text-[13px] flex gap-[7px] items-center py-[4px] px-[15px] text-white bg-red-700 rounded duration-300 hover:bg-red-400'><TrashIcon size={13} /> Supprimer</button>
        </div>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
            <ModalContent>
                <ModalHeader>Confirmer la suppression</ModalHeader>
                <ModalBody>
                    <p>{props.message}</p>
                    <div className='flex w-full items-center justify-end'>
                        {
                            isDeleting === false ?
                                <button onClick={handleDelete} className='text-[13px] flex gap-[7px] items-center py-[4px] px-[15px] text-white bg-red-700 rounded duration-300 hover:bg-red-400'><TrashIcon size={13} /> Supprimer</button>
                                : <Spinner size='sm' color='danger' />
                        }
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    </>
}