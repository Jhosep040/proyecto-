import "../style/Header.css";
export default function Header() 
{
    return (
        <header className="header">
            <div>
                <nav className="nav">
                    <div className="contenedortitulo">
                      <span className="titulo">Store Cesde</span>  
                    </div>
                <ul className="enlaces">
                    <li><a>Catálogo</a></li>
                    <li><a>Nosotros</a></li>
                    <li><a>Historia</a></li>
                </ul>
                <button type="button" className="comprar">comprar</button>
                </nav>
            </div>
        </header>
    )
}