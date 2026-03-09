import styles from "./Header.module.css";
import links from "../object/navLinks"
import HeaderNav from "../components/HeaderNav"

function Header() {



    return (
        <header>
            <div className={`${styles.boxed} ${styles.dflex} ${styles.headerPositioning}`}>
                <img src="/public/dc-logo.png" alt="logo1" />
                <nav>
                    <ul>

                        {links.map(link => {

                            return <HeaderNav voce={link} />

                        })}
                    </ul>
                </nav>
            </div>


        </header>
    );
}

export default Header;