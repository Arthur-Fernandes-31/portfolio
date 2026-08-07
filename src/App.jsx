import "./App.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";

function App() {
  const projetos = [
    {
      nome: "TechPet",
      descricao:
        "Sistema para cadastro de animais utilizando QR Code para acesso rápido às informações do pet.",
      tecnologias: "React • PHP • MySQL",
      imagem: "src/assets/pet.webp",
      github: "#",
      demo: "#",
    },
    {
      nome: "CRUD PHP",
      descricao:
        "Sistema completo com cadastro, edição, exclusão e listagem de dados utilizando PHP e MySQL.",
      tecnologias: "PHP • MySQL • HTML • CSS",
      imagem: "src/assets/crud.png",
      github: "#",
      demo: "#",
    },
    {
      nome: "Hack The City",
      descricao:
        "Jogo desenvolvido em Unity com exploração, puzzles e mecânicas de hacking.",
      tecnologias: "Unity • C#",
      imagem: "src/assets/game.png",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <div className="container">
      {/* NAVBAR */}

      <nav className="navbar">
        <h2>
          Arthur <span>Peyer</span>
        </h2>

        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#skills">Skills</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>

      {/* HERO */}

      <section className="hero">
        <div className="hero-left">
          <span className="badge">Disponível para estágio</span>

          <h1>
            Arthur <span>Peyer</span>
          </h1>

          <h2>Desenvolvedor Backend</h2>

          <p>
            Desenvolvedor Full Stack focado em Backend utilizando PHP,
            Python, Java e MySQL. Também possuo experiência em React e
            desenvolvimento de jogos utilizando Unity.
          </p>

          <div className="hero-buttons">
            <a
              href="https://github.com/Arthur-Fernandes-31"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/arthur-peyer-409522387/"
              target="_blank"
              rel="noreferrer"
              className="btn outline"
            >
              <FaLinkedin />
              LinkedIn
            </a>


          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://via.placeholder.com/350"
            alt="Arthur"
          />
        </div>
      </section>

      {/* SOBRE */}

      <section className="sobre" id="sobre">
        <h2>Sobre Mim</h2>

        <p>
          Sou estudante do Ensino Médio Técnico em Desenvolvimento Web,
          apaixonado por desenvolvimento backend. Tenho experiência com
          PHP, Java, Python, React e MySQL e estou constantemente
          aprimorando meus conhecimentos em APIs, bancos de dados e boas
          práticas de desenvolvimento.
        </p>

        <div className="cards-info">
          <div className="info-card">
            <h3>🎓 Formação</h3>
            <p>Ensino Médio Técnico em Desenvolvimento Web.</p>
          </div>

          <div className="info-card">
            <h3>💻 Especialidade</h3>
            <p>Backend utilizando PHP, Java, Python e MySQL.</p>
          </div>

          <div className="info-card">
            <h3>📂 Projetos</h3>
            <p>Aplicações Web, Sistemas CRUD e Jogos em Unity.</p>
          </div>

          <div className="info-card">
            <h3>🚀 Objetivo</h3>
            <p>Conseguir uma oportunidade como desenvolvedor backend.</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section className="skills-section" id="skills">
        <h2>Tecnologias</h2>

        <div className="skills-grid">
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">JavaScript</div>
          <div className="skill">React</div>
          <div className="skill">PHP</div>
          <div className="skill">Python</div>
          <div className="skill">MySQL</div>
          <div className="skill">Git</div>
          <div className="skill">GitHub</div>
        </div>
      </section>

      {/* PROJETOS */}

      <section className="projetos" id="projetos">
        <h2>Projetos</h2>

        <div className="cards-projetos">
          {projetos.map((projeto) => (
            <div className="projeto-card" key={projeto.nome}>
              <img src={projeto.imagem} alt={projeto.nome} />

              <div className="conteudo-card">
                <h3>{projeto.nome}</h3>

                <p>{projeto.descricao}</p>

                <span>{projeto.tecnologias}</span>

                <div className="projeto-buttons">

                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTATO */}

      <section className="contato" id="contato">
        <h2>Contato</h2>

        <div className="contato-links">
          <a href="mailto:arthur.p.fernandes.31@gmail.com">
            <FaEnvelope />
            arthur.p.fernandes.31@gmail.com
          </a>

          <a
            href="https://github.com/Arthur-Fernandes-31"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/arthur-peyer-409522387/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Arthur Peyer • Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;