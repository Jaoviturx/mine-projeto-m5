import { useState } from "react";
import Menu from "./components/Menu/Menu.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Projetos from "./components/Projetos/Projetos.jsx";

export default function App() {
  const [modalAberto, setModalAberto] = useState(false);

  const abrirModal = () => setModalAberto(true);
  const fecharModal = () => setModalAberto(false);

  // Função para scroll suave até a seção Projetos
  const scrollParaProjetos = () => {
    const element = document.getElementById("projetos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Menu */}
      <Menu abrirModal={abrirModal} />

      {/* Hero */}
      <Hero scrollParaProjetos={scrollParaProjetos} />

      {/* Projetos */}
      <div id="projetos">
        <Projetos />
      </div>

      {/* Modal de Contato */}
      {modalAberto && (
        <div className="modalOverlay" onClick={fecharModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Contato</h2>
            <p>Email: joaovitor@email.com</p>
            <button className="closeBtn" onClick={fecharModal}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
