import { FC } from "react";

type MeuNomeProps = { name: string, age: number, birthDate: Date };
export const MeuNome: FC<MeuNomeProps> = (props) => {
    return <p>Meu nome é {props.name} e eu tenho {props.age} anos, porque nasci no dia {props.birthDate.toLocaleDateString("pt-BR")}</p>;
};