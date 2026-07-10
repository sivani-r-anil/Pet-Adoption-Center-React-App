import React from 'react'
import { Link } from 'react-router-dom'

const NavigationBar = () => {
    return (
        <div>

            <nav
                className="navbar navbar-expand-lg shadow"
                style={{ background: "linear-gradient(to right, #2E7D32, #66BB6A)" }}
            >
                <div className="container-fluid">
                    <a className="navbar-brand text-white fw-bold fs-4" href="#">
                        🐾 PET ADOPTION CENTER
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNavAltMarkup"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav ms-auto">
                            <Link className="nav-link text-white px-3 fw-semibold" to="/">Add Pets</Link>
                            <Link className="nav-link text-white px-3 fw-semibold" to="/search">Search Pets</Link>
                            <Link className="nav-link text-white px-3 fw-semibold" to="/delete">Delete Pets</Link>
                            <Link className="nav-link text-white px-3 fw-semibold" to="/view">View Pets</Link>
                        </div>
                    </div>
                </div>
            </nav>


        </div>
    )
}

export default NavigationBar