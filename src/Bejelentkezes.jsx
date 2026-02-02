import {useContext, useEffect, useState} from "react";
import {UserContext} from "./context.js";
import {UserContextProvider} from "./UserContextProvider.jsx";

export function Bejeletkezes(){

    const user = useContext(UserContext);

    const [bejeletkezve, setBejeletkezve] = useState(false);

    const [nev, setNev] = useState(null);



    useEffect(() => {
        fetch("http://localhost:3000/test")
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.error(err));
    },[])

    function BejeletkezesiAdatok(){
        setBejeletkezve(true);
        fetch("/api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name: "Anna" })
        });


    }
    fetch("/api/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: "Anna" })
    });


    return <>

        {bejeletkezve === false && <div>
            <h1>Bejelentkezés</h1>

            <div>
                <p>Felhasználó név</p>
                <input onChange={t => setNev(t.target.value)}/>
            </div>
            <div style={{"marginBottom":"20px"}}>
                <p>Jelszó</p>
                <input type="password"  />
            </div>

            <button onClick={BejeletkezesiAdatok} >Bejelentkezés</button>
        </div>}

        {bejeletkezve &&
            <div>
                <p>Üdvözöllek {nev == null ? "Iseretlen" : nev}</p>
            </div>

        }
    </>
}