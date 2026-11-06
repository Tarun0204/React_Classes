import "./css/header.css";

const Header = () => {
    const name = "Header Component";
    const description = "This is a simple header component for the React application.";

    return (
        <header className="header">
            <h1>{name}</h1>
            <p>{description}</p>
        </header>
    )
}

export default Header;