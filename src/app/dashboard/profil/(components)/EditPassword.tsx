'use client'

import React from 'react';
import { PageProps } from "@/lib/shared/types/config";
import { Modal, ModalBody, ModalContent, ModalHeader, Spinner } from '@nextui-org/react';
import api from '@/lib/network/api';
import cookies from '@/lib/shared/cookies';


export default function EditPassword(props: PageProps) {
    const [isOpen, setIsOpen] = React.useState(false)
    const [isSame, setIsSame] = React.useState<boolean | undefined>(undefined)
    const in_pass_1 = React.useRef<any>()
    const in_pass_2 = React.useRef<any>()
    const [isSaving, setIsSaving] = React.useState(false)
    const handleCheckPassword = () => {
        if (in_pass_1.current === undefined || in_pass_2.current === undefined) {
            console.log(`handleCheckPassword : Passwords Null`);
            console.log(in_pass_1.current)
            console.log(in_pass_2.current)
            return;
        };
        if (in_pass_1.current.value !== in_pass_2.current.value && in_pass_2.current.value !== ""){
            setIsSame(false);
            console.log(`handleCheckPassword : Passwords is Not Same`);
        }
        else setIsSame(true)
    }

    const handleSave = async () => {
        if (in_pass_1.current === undefined || in_pass_2.current === undefined) {
            console.log(`handleSave : Passwords Null`);
            return;
        }
        if (in_pass_1.current.value === undefined || in_pass_2.current.value === undefined) {
            console.log(`handleSave.value : Passwords Null`);
            return;
        }
        try {
            setIsSaving(true)
            await api(cookies).put(`/auth/me/`, {
                password: in_pass_1.current.value
            });
            setIsOpen(false)
        } catch (e) {
            alert("Une erreur est survenue lors de la modification des informations");
        }
        setIsSaving(false)
    }
    const [input_className, setInputClassName] = React.useState(`duration-300 border-0 outline-none border-b border-inherent focus:border-primary w-full pb-[2px] pt-[5px]`)
    return <>
        <div>
            <button onClick={()=>{
                setIsOpen(true);
            }} className="py-[4px] text-[13px] rounded text-white rounde bg-primary hover:bg-primary/60 duration-300 px-[15px]">Modifier le mot de passe</button>
        </div>
        <Modal size='2xl' isOpen={isOpen} onClose={() => {
            setIsOpen(false)
            setIsSame(undefined)
            if (in_pass_1.current === undefined || in_pass_2.current === undefined) return;
            in_pass_1.current.value = ""
            in_pass_2.current.value = ""

        }}>
            <ModalContent>
                <ModalHeader>
                    <p>Modifier votre mot de passe</p>
                </ModalHeader>
                <ModalBody>
                    <div>
                        <div>
                            <p className='text-[12px] text-gray-400'>Nouveau Mot de passe</p>
                            <input ref={in_pass_1} placeholder='' className={input_className} />
                        </div>
                        <div className='mt-[15px]'>
                            <p className='text-[12px] text-gray-400'>Confirmer le mot de passe <span className={`duration-300 text-red-700 ${isSame === false ? "opacity-1" : "opacity-0"}`}>(Les mots de passe ne correspondent pas !!)</span></p>
                            <input ref={in_pass_2} onKeyUp={handleCheckPassword} className={input_className} />
                        </div>
                        <div className='mt-[15px]'>
                            {
                                isSame === false && <p className='text-red-700 text-[13px]'>Les mots de passe ne correspondent pas</p>
                            }
                        </div>
                        <div className='mt-[15px] flex justify-end'>
                            {
                                isSaving === false ?
                                    <button onClick={handleSave} className="py-[4px] text-[13px] text-white rounded bg-primary hover:bg-primary/60 duration-300 px-[15px]">Modifier</button>
                                    : <Spinner size='sm' />
                            }
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    </>
}