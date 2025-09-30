import styles from "./Projetos.module.css";

export default function Projetos() {
  const projetos = [
    {
      id: 1,
      titulo: "Rick and Morty Quiz",
      descricao: "um jogo de quiz.",
      imagem: "/quiz.jpg", // coloque essa imagem na pasta public
      link: "https://github.com/Fenrir-777/proj.fn.M2.git"
    },
    {
      id: 2,
      titulo: "busca de cep",
      descricao: "site de busca de cep.",
      imagem: "/brinquedos.jpg",
      link: "https://github.com/Jaoviturx/mine-projeto-m4"
    },
    {
      id: 3,
      titulo: "cardapio de um restaurante",
      descricao: "site de cardapio de um restaurante.",
      imagem: "/restaurante.jpg",
      link: "https://github.com/lulumalta/projeto-cardapio-3.0.git"
    }
  ];

  return (
    <section className={styles.projetos}>
      <h2 className={styles.titulo}>Meus Projetos</h2>
      <div className={styles.grid}>
        {projetos.map(proj => (
          <div key={proj.id} className={styles.card}>
            <img src={proj.imagem} alt={proj.titulo} className={styles.imagem} />
            <h3>{proj.titulo}</h3>
            <p>{proj.descricao}</p>
            <a href={proj.link} target="_blank" rel="noopener noreferrer">
              Ver no GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
