import styles from "../components/HeaderNav.module.css"

function HeaderNav(props) {

    const link = props.voce
    let btnactive = link.active ? styles.active : ""
    return <li><a href={link.href} key={link.id} className={btnactive} >{link.name}</a></li>
}

export default HeaderNav;