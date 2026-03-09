import styles from "../components/FooterList01.module.css"
function FooterList01(props) {

    const link = props.voce

    return <li className={styles.li01}><a href={link.href}><img src={link.icon} alt={link.altn} />{link.name}</a></li>

}

export default FooterList01