import styles from "../components/Main1Comics.module.css"

function Main1Comics(props) {

    const comic = props.fumetto
    let imgsize = comic.img_size_standard ? "" : styles.imgSize

    return <li className={styles.comicBox}>
        <div>

            <img className={imgsize} src={comic.thumb} alt="" />
            <h4>{comic.title}</h4>
        </div>
    </li>

}

export default Main1Comics;