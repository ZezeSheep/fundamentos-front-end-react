import Link from "next/link";
import { Hobbies } from "../../components/Hobbies";
import { Imagem } from "../../components/Imagem";
import { MeuNome } from "../../components/MeuNome";

type PageProps = {
  params: Promise<{ name: string }>;
}

const Page = async ({ params }: PageProps) => {
  const { name } = await params;
  return <div className=" p-4 grid gap-y-4">
    <MeuNome name={name} age={32} birthDate={new Date(1997,10,12)} />
    <Hobbies/>
    <div>
      <p>Gosto de:</p>
      <Imagem/>
    </div>
    <Link href="/nivel-0" className="underline">Voltar</Link>
  </div>;
};

export  default Page;