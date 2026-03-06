import styles from "./Header.module.css";


function Header() {

    return (
        <header>
            <div className={`${styles.boxed} ${styles.dflex} ${styles.headerPositioning}`}>
                <img src="/public/dc-logo.png" alt="logo1" />
                <nav>
                    <ul>
                        <li><a href="">CHARACTER</a></li>
                        <li><a href="">COMICS</a></li>
                        <li><a href="">MOVIES</a></li>
                        <li><a href="">TV</a></li>
                        <li><a href="">GAMES</a></li>
                        <li><a href="">COLLECTIBLES</a></li>
                        <li><a href="">VIDEOS</a></li>
                        <li><a href="">FANS</a></li>
                        <li><a href="">NEWS</a></li>
                        <li><a href="">SHOP</a></li>
                    </ul>
                </nav>
            </div>


        </header>
    );
}

export default Header;