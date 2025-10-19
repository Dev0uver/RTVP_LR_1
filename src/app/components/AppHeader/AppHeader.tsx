import React from "react";
import { Link } from "react-router-dom";
import "./AppHeader.css";

const AppHeader = () => {
    return (
        <div className="header">
            <h1 className="title">Каталог предметов</h1>
            <nav className="nav">
            <Link to="/" className="nav-link">Главная</Link>
            <Link to="/update-item" className="nav-link">Добавить предмет</Link>
            </nav>
        </div>
    );
}

export default AppHeader;