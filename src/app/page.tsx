
import { About } from "./_components/about";
import { Sobre } from "./_components/sobremim";
import { Project } from "./_components/projects";
import { Tecnologias } from "./_components/tecnologias";
import {Contato} from "./_components/contact" 
import Footer from "./_components/footer";


export default async function Home() {
  return (
   <div>
    
    <About />
    <Sobre />
    <Project/>
    <Tecnologias />
    <Contato />
    <Footer />
   </div>
  );
}
