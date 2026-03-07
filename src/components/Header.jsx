import styles from "./Header.module.css";



function Header() {


    const links = [

        {
            id: 1,
            name: "CHARACTER",
            href: "#",
            active: false
        },
        {
            id: 2,
            name: "COMICS",
            href: "#",
            active: true
        },
        {
            id: 3,
            name: "MOVIES",
            href: "#",
            active: false
        },
        {
            id: 4,
            name: "TV",
            href: "#",
            active: false
        },
        {
            id: 5,
            name: "GAMES",
            href: "#",
            active: false
        },
        {
            id: 6,
            name: "COLLECTIBLES",
            href: "#",
            active: false
        },
        {
            id: 7,
            name: "VIDEOS",
            href: "#",
            active: false
        },
        {
            id: 8,
            name: "FANS",
            href: "#",
            active: false
        },
        {
            id: 9,
            name: "NEWS",
            href: "#",
            active: false
        },
        {
            id: 10,
            name: "SHOP",
            href: "#",
            active: false
        }

    ]
    return (
        <header>
            <div className={`${styles.boxed} ${styles.dflex} ${styles.headerPositioning}`}>
                <img src="/public/dc-logo.png" alt="logo1" />
                <nav>
                    <ul>

                        {links.map(link => {
                            let btnactive = link.active ? styles.active : ""
                            return <li><a href={link.href} key={link.id} className={btnactive} >{link.name}</a></li>
                        })}
                    </ul>
                </nav>
            </div>


        </header>
    );
}

export default Header;