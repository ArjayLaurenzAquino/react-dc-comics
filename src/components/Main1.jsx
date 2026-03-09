import styles from "./Main1.module.css";
import comics from "../object/comics";

function Main1() {

    return (
        <main>
            <div className={styles.contents}>
                <div className={styles.bgc}>
                    <div className={`$ ${styles.boxed}`}>
                        <ul className={`${styles.dflex} ${styles.columns}`}>
                            {comics.map(comic => {
                                return <li className={`${styles.comicBox}`}>
                                    <div>
                                        <img src={comic.thumb} alt="" />
                                        <h4>{comic.title}</h4>
                                    </div>
                                </li>
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main1;