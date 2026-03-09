import styles from "./Footer.module.css"
import firstFooter from "../object/footLinks1"
import secondFooter from "../object/footLinks2"
import FooterList01 from "./FooterList01"
import FooterList02 from "./FooterList02"




function Footer() {



    return (
        <footer>

            <div className={styles.foot01}>
                <ul className={`${styles.dflex} ${styles.boxed} ${styles.footlist01}`}>
                    {firstFooter.map(link => {

                        return <FooterList01 voce={link} />

                    })}
                </ul>
            </div>
            <div className={styles.boxed}>
                <div className={`${styles.dflex} ${styles.foot02}`}>

                    {secondFooter.map(category => {

                        return <FooterList02 categoria={category} />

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