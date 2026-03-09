import styles from "./FooterList02.module.css"

function FooterList02(props) {

    const category = props.categoria

    return <div>
        <h3>{category.title}</h3>
        <ul>
            {category.links.map(link => {
                return <li key={link.id}><a href={link.href}>{link.name}</a></li>
            })}
        </ul>
    </div >

}

export default FooterList02;