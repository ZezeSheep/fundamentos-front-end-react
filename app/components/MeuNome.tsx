import { FC } from "react";

export const MeuNome: FC<{ name: string, age: number, birthDate: Date }> = (props) => {
    return props.name === "Zezé" && <p>Meu nome é {props.name} e eu tenho {props.age} anos, porque nasci no dia {props.birthDate.toLocaleDateString("pt-BR")}</p>;
};