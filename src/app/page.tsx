import Image from "next/image";
import styles from "./page.module.css";
import CharactersCardApp from "@/components/charactersCardApp/charactersCardApp";

export default function Home() {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "30px 0px",
        }}>
        <Image
          className={styles.logo}
          src="/images/logoRickAndMorty.webp"
          alt="Rick and Morty logo"
          style={{ transform: "translate(calc(100%))", height: "100px" }}
          width={300}
          height={0}
        />
      </div>

      <Image
        className={styles.rickAndMortyCharacters}
        src="/images/rickAndMorty.webp"
        alt="Rick and Morty"
        width={300}
        height={0}
      />
      <div className={styles.GreenRectangle}></div>

      <CharactersCardApp />
    </>
  );
}
