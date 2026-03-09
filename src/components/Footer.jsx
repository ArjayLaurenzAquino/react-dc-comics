import styles from "./Footer.module.css"
import firstFooter from "../object/footLinks1"
import secondFooter from "../object/footLinks2"

function Footer() {



    return (
        <footer>

            <div className={styles.foot01}>
                <ul className={`${styles.dflex} ${styles.boxed} ${styles.footlist01}`}>
                    {firstFooter.map(link => {
                        return <li className={styles.li01}><a href={link.href}><img src={link.icon} alt={link.altn} />{link.name}</a></li>

                    })}
                </ul>
            </div>
            <div className={styles.boxed}>
                <div className={`${styles.dflex} ${styles.foot02}`}>
                    {secondFooter.map(category => {
                        return <div className={styles.column}>
                            <h3>{category.title}</h3>
                            <ul>
                                {category.links.map(link => {
                                    return <li className={styles.li02} key={link.id}><a href={link.href}>{link.name}</a></li>
                                })}
                            </ul>
                        </div>
                    })}
                </div>
            </div>
            <div className={styles.foot03}>
                <div className={`${styles.boxed} ${styles.dflex} ${styles.foot031}`}>
                    <button className={styles.btnsu}>SIGN-UP NOW!</button>
                    <div className={`${styles.dflex} ${styles.foot032}`}>
                        <h3>FOLLOW US</h3>
                        <img src="/footer-facebook.png" alt="Facebook" />
                        <img src="/footer-twitter.png" alt="Twitter" />
                        <img src="/footer-youtube.png" alt="YouTube" />
                        <img src="/footer-pinterest.png" alt="Pinterest" />
                        <img src="/footer-periscope.png" alt="Periscope" />
                    </div>

                </div>
            </div>




        </footer>
    )
}

export default Footer;