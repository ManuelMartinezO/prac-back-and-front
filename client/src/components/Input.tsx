import React from "react";
import style from './Input.module.scss';

interface IProps {
    type: 'text' | 'number' | 'password';
    label?: string;
    value?: string | number;
    funcition?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({ type, label, value, funcition }: IProps) {
    return (
        <div className={style['input-container']}>
            {label && <label className={style['input-label']}>{label}</label>}
            <input className={`${style.input} ${style.center}`} type={type} value={value} onChange={funcition}/>
        </div>
    );
}