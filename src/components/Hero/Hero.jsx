import { useState } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function toggleModal() {
    if (isModalOpen) {
      setIsModalOpen(false); // Se já estava aberto → fecha
    } else {
      setIsModalOpen(true);  // Se estava fechado → abre
    }
  }

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.subtitle}>OLÁ, EU SOU 👋</p>
        <h1 className={styles.title}>
          João <br /> Vitor
        </h1>
        <h2 className={styles.role}>
          Estudante <span>|</span> Programação
        </h2>
        <p className={styles.description}>
          Sou João Vitor, tenho 16 anos, estou cursando na PdA estudando
          Programação, sou muito prestativo, gosto de aprender coisas novas e
          estou sempre disposto para aprender.
        </p>

        <div className={styles.buttons}>
          <button onClick={toggleModal} className={styles.primaryBtn}>
            Fale Comigo
          </button>
          <a
            href="https://www.linkedin.com/in/joao-vitor-40742b374/"
            className={styles.secondaryBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Meu LinkedIn
          </a>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <img
          src="/foto.jpg"
          alt="João Vitor foto"
          className={styles.image}
        />
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Entre em contato</h3>
            <p>
              Email: <strong>joaovitorcruci555@gmail.com
                jao553vitor@gmail.com
              </strong>
            </p>
            <button onClick={toggleModal} className={styles.closeBtn}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
