import styles from "./Header.module.css";
import links from "../object/navLinks"


function Header() {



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