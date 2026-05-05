//export default function Page() {
//  return (
//   <div>Page</div>
//  );
//}

import { Hobbies } from "../components/Hobbies";
import { MeuNome } from "../components/MeuNome";


const Page = () => {
  return <div>
    <MeuNome name="Zezé" age={32} birthDate={new Date(1997,10,12)} />
    <Hobbies/>
  </div>;
};

export  default Page;