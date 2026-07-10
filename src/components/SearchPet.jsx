import React from 'react'
import NavigationBar from './NavigationBar'

const SearchPet = () => {
    return (
        <div>
            <NavigationBar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <h2 style={{ color: "#2E7D32", textAlign: "center", fontFamily: "cursive" }}>
                            🐾 SEARCH PETS</h2>

                        <div className="row g-3">
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                                <label htmlFor="" className="from-label">Enter Pet ID</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                                <button className="btn btn-secondary">SEARCH</button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default SearchPet