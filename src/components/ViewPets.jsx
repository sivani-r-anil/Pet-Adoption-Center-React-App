import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewPets = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json").then(
            (response) => {
                changeData(response.data)
            }
        ).catch()
    }

    useEffect(
        () => {
            fetchData()
        }, []
    )
    return (
        <div>
            <NavigationBar />
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                        <h2 style={{ color: "#2E7D32", textAlign: "center", fontFamily: "cursive" }}>
                            🐾 VIEW ALL PETS</h2>

                        <div className="row g-3">
                            {data.map(
                                (value, index) => {
                                    return (
                                        <div className="col col-12 col-sm-6 col-md-6 col-lg-3 col-xl-3 col-xxl-3">

                                            <div class="card h-100">
                                                <ul class="list-group list-group-flush">
                                                    <li class="list-group-item border-0">
                                                        <img src={value.image} class="card-img-top" alt="..." height="300px" /></li>
                                                    <li class="list-group-item"><h5 class="card-title">Name:{value.petName}</h5></li>
                                                    <li class="list-group-item border-0">Species:{value.species}</li>
                                                    <li class="list-group-item border-0">Breed:{value.breed}</li>
                                                    <li class="list-group-item border-0">Age:{value.age}</li>
                                                    <li class="list-group-item border-0">Gender:{value.gender}</li>
                                                    <li class="list-group-item border-0">Adoption Fee:{value.adoptionFee}</li>

                                                </ul>
                                            </div>

                                        </div>
                                    )
                                }
                            )}
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default ViewPets