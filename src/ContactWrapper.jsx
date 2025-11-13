// src/ContactWrapper.jsx
import React, { useEffect, useRef } from "react";
import ContactFormApp from "./App.svelte";

const ContactWrapper = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const app = new ContactFormApp({
            target: containerRef.current,
            props: {},
        });

        return () => {
            app.$destroy();
        };
    }, []);

    return <div ref={containerRef}></div>;
};

export default ContactWrapper;
