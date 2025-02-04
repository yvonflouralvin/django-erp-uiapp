'use client'
import React from 'react';
import { User } from "@/lib/shared/types";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@nextui-org/react";
import { Input } from "../../ui/input";
import { Button } from '../../ui/button';
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';

interface Props {
    user: User;
    setUser: (user: User) => any
}

export default function EditUserModal(props: Props) { 

    const [isOpen, setIsOpen] = React.useState(false);
    const onClose = () => {
        setIsOpen(false);
    }
    const handleSubmit = (e: any) => {
        e.preventDefault();
        const name: any = document.getElementById("name");
        const firstName: any = document.getElementById("firstName");
        const email : any = document.getElementById("email");

        api(cookies).post(`/graphql/core_user/put`, {
            set_values: {
                last_name: name.value,
                first_name: firstName.value,
                email: email.value
            },
            condition: `id = %s`,
            condition_values: [props.user.id]
        }).then(response => {
            onClose();
            props.setUser({...props.user, last_name: name.value, first_name: firstName.value, email: email.value });
        });
    }

    return <>
        <p className='cursor-pointer text-[12px] flex gap-[5px] text-gray-400 font-semibold' onClick={() => setIsOpen(true)}>Modifier</p>
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalContent>
                <ModalHeader>
                    <p>Modifier l'utilisateur</p>
                </ModalHeader>
                <form onSubmit={handleSubmit}>
                    <ModalBody>
                        <div>
                            {/* Display user details here */}
                            <p>Nom: {props.user.last_name}</p>
                            <p>Prénom: {props.user.first_name}</p>
                            <p>Email: {props.user.email}</p>
                        </div>
                        {/* Add form to edit user details */}
                        <div className='flex flex-col gap-[5px]'>
                            <Input type="text" placeholder="Prénom" name='firstName' id='firstName' defaultValue={props.user.first_name}/>
                            <Input type="text" placeholder="Nom" name='name' id='name' defaultValue={props.user.last_name} />
                            <Input type="email" placeholder="Email" name='email' id='email' defaultValue={props.user.email}/>
                        </div>
                    </ModalBody>
                    <ModalFooter>
                        <div className='flex items-center gap-[15px]'>
                            <button onClick={onClose} className='text-gray-400'>Annuler</button>
                            <Button type='submit'>Modifier</Button>
                        </div>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    </>
}