import "./Footer.css";

export function Footer() {
    const year = new Date().getFullYear();
    return (
        <div className="Footer">
            <p>All rights Reserved © {year} </p>
        </div>
    );
}
