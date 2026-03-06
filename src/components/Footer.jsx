import styles from "./Footer.module.css"



function Footer() {

    return (
        <footer>

            <div className={styles.foot01}>
                <ul className={`${styles.dflex} ${styles.boxed} ${styles.footlist01}`}>
                    <li className={styles.li01}>
                        <img src="/buy-comics-digital-comics.png" alt="digital comics" />DIGITAL COMICS
                    </li>
                    <li className={styles.li01}><img src="/buy-comics-merchandise.png" alt="digital comics" />DC MERCHANDISE</li>
                    <li className={styles.li01}><img src="/buy-comics-subscriptions.png" alt="digital comics" />SUBSCRIPTION</li>
                    <li className={styles.li01}><img src="/buy-comics-shop-locator.png" alt="digital comics" />COMIC SHOP LOCATOR</li>
                    <li className={styles.li01}><img src="/buy-dc-power-visa.svg" alt="digital comics" />DC POWER VISA</li>
                </ul>
            </div>
            <div className={styles.boxed}>
                <div className={`${styles.dflex} ${styles.foot02}`}>
                    <ul>
                        <li>
                            <h3>DC COMICS</h3>
                        </li>
                        <li>Characters</li>
                        <li>Comics</li>
                        <li>Movies</li>
                        <li>TV</li>
                        <li>Games</li>
                        <li>Videos</li>
                        <li>News</li>
                    </ul>
                    <ul>
                        <li>
                            <h3>SHOP</h3>
                        </li>
                        <li>Shop DC</li>
                        <li>Shop DC Collectibles</li>
                    </ul>
                    <ul>
                        <li>
                            <h3>DC</h3>
                        </li>
                        <li>Terms Of Use</li>
                        <li>Privacy policy (New)</li>
                        <li>Ad Choices</li>
                        <li>Advertising</li>
                        <li>Jobs</li>
                        <li>Subscribtions</li>
                        <li>Talent Workshop</li>
                        <li>CPSC Certificates</li>
                        <li>Ratings</li>
                        <li>Shop Help</li>
                        <li>Contact Us</li>
                    </ul>
                    <ul>
                        <li>
                            <h3>SITES</h3>
                        </li>
                        <li>DC</li>
                        <li>MAD Magazine</li>
                        <li>DC Kids</li>
                        <li>DC Universe</li>
                        <li>DC Power Visa</li>
                    </ul>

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