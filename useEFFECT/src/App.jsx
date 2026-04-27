import styles from "./App.module.css";
import ContadorTitulos from "./components/ContadorTitulos";
import ValidadorCupom from "./components/ValidadorCupom";
import Cronometro from "./components/Cronometro";

function App() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Exercícios useEffect</h1>

      <div className={styles.card}>
        <ContadorTitulos />
      </div>

      <div className={styles.card}>
        <ValidadorCupom />
      </div>

      <div className={styles.card}>
        <Cronometro />
      </div>
    </div>
  );
}

export default App;