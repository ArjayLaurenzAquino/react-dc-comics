import styles from "./Main1.module.css";
import comics from "../object/comics";
import Main1Comics from "./Main1Comics";

function Main1() {

    return (
        <main>
            <div className={styles.contents}>
                <div className={styles.bgc}>
                    <div className={`$ ${styles.boxed}`}>
                        <ul className={`${styles.dflex} ${styles.columns}`}>
                            {comics.map(comic => {

                                return <Main1Comics fumetto={comic} />

                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main1;