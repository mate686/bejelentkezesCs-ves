import { useState } from 'react'
import './App.css'


function App() {




    const [bejeletkezve, setBejeletkezve] = useState(false);

    const [nev, setNev] = useState("");
    const [reg, setReg] = useState(false);
    const [jelszo, setJelszo] = useState("");
    const [email, setEmail] = useState("");
    const [szul, setSzul] = useState("");
    const [adatok, setAdatok] = useState([]);

    const [hibak, setHibak] = useState({ nev: false, jelszo: false, email: false, szul: false });

    const [bnev, setBnev] = useState("");
    const [bjelszo, setbjelszo] = useState("");

    function adatokEll(){
        let index = -1;
        //const darab = [];
        for (let i = 0; i<adatok.length; i++){
            const darab = adatok[i].split("|");
            if (darab[0] === bnev){
                index = i;
            }
            if (index !== -1){
                if(darab[1] === bjelszo){
                    setBejeletkezve(true)
                    setbjelszo("")
                    setbjelszo("")
                    setNev(darab[0])
                    setJelszo(darab[1])
                    setEmail(darab[2])
                    setSzul(darab[3])
                    return;
                }
                else {
                    index = -1;
                    setbjelszo("")
                    setbjelszo("")
                    alert("Hibás jelszó")
                    return;
                }
            }
        }
        alert("Nincs ilyen felhasználó név")
    }

    function TobbFel(){

        const ujHibak = {
            nev: nev.trim() === "",
            jelszo: jelszo.trim() === "",
            email: email.trim() === "",
            szul: szul.trim() === ""
        };

        setHibak(ujHibak);

        if (ujHibak.nev || ujHibak.jelszo || ujHibak.email ||ujHibak.szul) {
            alert("Töltsd ki az összes mezőt!");
            return;
        }


        for (let i = 0; i < adatok.length; i++) {
            const darab = adatok[i].split("|");
            if (darab[0] === nev) {
                 alert("Ez a név már foglalt");
                 return;
            }
        }

        //if (!nev.trim() || !jelszo.trim() || !email.trim() || !szul.trim()) {
        //    return;
        //}



        // Ha van hibás mező, ne folytassuk


        setAdatok([...adatok, nev + "|" + jelszo + "|" + email + "|" + szul]);
        setReg(false);
        console.log(adatok);
        alert("Sikeres regisztráció");
        setSzul("");
        setNev("");
        setJelszo("");
        setEmail("");
    }

  return (
      <>


              {bejeletkezve === false && reg===false &&
                  <div style={{ textAlign: "center" }}>
                      <h1>Bejelentkezés</h1>

                      <div>
                          <p>Felhasználó név</p>
                          <input onChange={t=> setBnev(t.target.value)} />
                      </div>

                      <div style={{ marginBottom: "20px" }}>
                          <p>Jelszó</p>
                          <input type="password" onChange={t=> setbjelszo(t.target.value)} />
                      </div>

                      <p onClick={() => setReg(true)}>Regisztráció</p>

                      <button onClick={() => adatokEll()}>
                          Bejelentkezés
                      </button>
                  </div>
              }

          {reg === true && bejeletkezve === false &&
              <div style={{ textAlign: "center" }}>
                  <h1>Regisztráció</h1>

                  <div>
                      <p>Felhasználó név</p>
                      <input value={nev} onChange={t => setNev(t.target.value)} style={{ border: hibak.nev ? "2px solid red" : "1px solid gray" }}/>
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                      <p>Jelszó</p>
                      <input type="password" value={jelszo} onChange={t => setJelszo(t.target.value)} style={{ border: hibak.jelszo ? "2px solid red" : "1px solid gray" }} />
                  </div>
                  <div>
                      <p>Email cim</p>
                      <input value={email} onChange={t => setEmail(t.target.value)} style={{ border: hibak.email ? "2px solid red" : "1px solid gray" }}/>
                  </div>
                  <div>
                      <p>Születési dátum</p>
                      <input  type={"date"} value={szul} onChange={t=> setSzul(t.target.value)} style={{ border: hibak.jelszo ? "2px solid red" : "1px solid gray" }}/>
                  </div>

                  <p onClick={() => setReg(false)}>Bejelentkezés</p>

                  <button onClick={() => TobbFel()}>
                      Regisztráció
                  </button>
              </div>
          }


          {bejeletkezve && reg===false &&
              <div>
              <div>
                  <p>Üdvözöllek {nev == null ? "Ismeretlen" : nev}</p>
                  <p>Jelszó {jelszo == null ? "Ismeretlen" : jelszo}</p>
                  <p>Email {email == null ? "Ismeretlen" : email}</p>
                  <p>Születési dátum {szul == null ? "Ismeretlen" : szul}</p>
              </div>

                  <button onClick={() => {
                  setBejeletkezve(false);
                  setReg(false);
              }}>Vissza</button>
              </div>
          }


      </>
  )
}

export default App
