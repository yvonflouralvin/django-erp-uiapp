'use client'
import { useEffect } from 'react';
import eventsReducer from './eventsReducer';
import { useAppDispatch, useAppSelector } from '@/lib/store';
import { Event } from '@/lib/shared/types';

const {
    addEventInPipe,
    dropEvent
} = eventsReducer.actions;

export default function useEvent(callback?: (eventId: string, payload: any) => void, listenIds: any[] = []) {

    const appDispatch = useAppDispatch();
    const {
        events
    } = useAppSelector(state => state.eventsReducer);

    const dispatch = (eventId: string, payload: {}) => {
        appDispatch(addEventInPipe({
            eventId,
            payload
        }))
    }

    useEffect(() => { 
        events.map((event: Event) => { 
            if (listenIds === undefined || listenIds.length == 0) { 
                if (callback !== undefined) {
                    callback(event.eventId, event.payload);
                }
                setTimeout(() => {
                    appDispatch(dropEvent(event.eventId)); 
                }, 1000)
            } else {
                listenIds.map(id => { 
                    if (event.eventId == id) {
                        if (callback !== undefined) {
                            callback(id, event.payload);
                        }
                        setTimeout(() => {
                            appDispatch(dropEvent(event.eventId)); 
                        }, 1000)
                    }
                })
            }
        })
    }, [events]);
    return {
        dispatch
    }
}