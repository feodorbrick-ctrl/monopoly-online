import React from 'react';
import cl from './button.module.css'

const Button = ({name, callback, styles = {}}) => {
    return (
        <button style={styles} className={cl.button} onClick={callback}>{name}</button>
    );
};

export default Button;