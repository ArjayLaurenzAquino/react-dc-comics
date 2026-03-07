import styles from "./Footer.module.css"



function Footer() {
    const firstFooter = [
        {
            id: 1,
            name: "DIGITAL COMICS",
            icon: "/buy-comics-digital-comics.png",
            altn: "digital comics",
            href: "#"
        },
        {
            id: 2,
            name: "DC MERCHANDISE",
            icon: "/buy-comics-merchandise.png",
            altn: "merchandise",
            href: "#"
        },
        {
            id: 3,
            name: "SUBSCRIPTION",
            icon: "/buy-comics-subscriptions.png",
            altn: "subscriptions",
            href: "#"
        },
        {
            id: 4,
            name: "COMIC SHOP LOCATOR",
            icon: "/buy-comics-shop-locator.png",
            altn: "shop locator",
            href: "#"
        },
        {
            id: 5,
            name: "DC POWER VISA",
            icon: "/buy-dc-power-visa.svg",
            altn: "dc power visa",
            href: "#"
        }
    ]
    const secondFooter = [
        {
            title: "DC COMICS",
            links: [
                { id: 11, name: "Character", href: "#" },
                { id: 12, name: "Comics", href: "#" },
                { id: 13, name: "Movies", href: "#" },
                { id: 14, name: "TV", href: "#" },
                { id: 15, name: "Games", href: "#" },
                { id: 16, name: "Videos", href: "#" },
                { id: 17, name: "News", href: "#" }
            ]
        },
        {
            title: "SHOP",
            links: [
                { id: 18, name: "Shop", href: "#" },
                { id: 19, name: "Shop DC Collectibles", href: "#" },
            ]
        },
        {
            title: "DC",
            links: [
                { id: 20, name: "Terms Of Use", href: "#" },
                { id: 21, name: "Privacy policy (New)", href: "#" },
                { id: 22, name: "Ad Choices", href: "#" },
                { id: 23, name: "Advertising", href: "#" },
                { id: 24, name: "Jobs", href: "#" },
                { id: 25, name: "Subscriptions", href: "#" },
                { id: 26, name: "Talent Workshop", href: "#" },
                { id: 27, name: "CPSC Certificates", href: "#" },
                { id: 28, name: "Ratings", href: "#" },
                { id: 29, name: "Shop Help", href: "#" },
                { id: 30, name: "Contact Us", href: "#" }
            ]
        },
        {
            title: "SITES",
            links: [
                { id: 31, name: "DC", href: "#" },
                { id: 32, name: "MAD Magazine", href: "#" },
                { id: 33, name: "DC Kids", href: "#" },
                { id: 34, name: "DC Universe", href: "#" },
                { id: 35, name: "DC Power Visa", href: "#" }
            ]
        }
    ]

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