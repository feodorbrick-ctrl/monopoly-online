import React from 'react';
import cl from './input.module.css'

const Input = ({placeholder, value, callback}) => {
    return (
        <input className={cl.input} placeholder={placeholder} value={value} onChange={(e) => callback(e.target.value)} />
    );
};

export default Input;