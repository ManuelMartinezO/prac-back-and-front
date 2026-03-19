interface IProps {
    value: string;
    click: () => void;
}

export default function Boton({value, click}: IProps) {
    return(
        <div className="boton">
            <button className="boton-boton" onClick={click}>{value}</button>
        </div>
    );
}