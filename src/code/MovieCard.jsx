import React from "react"
import { Link } from "react-router";

  const MovieCard = () => {
      return (
          <div className="card-container">
          <div className="card">

              <img className="card-img-top" src="" alt="Card image cap"/>
              <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">Η Καζαμπλάνκα (αγγλικά: Casablanca) είναι Αμερικανική ρομαντική δραματική
                      ταινία του 1942, σκηνοθετημένο από τον Μάικλ Κερτίζ, βασισμένο σε θεατρικό έργο των Μάρεϊ Μπέρνετ,
                      Τζόαν Άλισον, με τίτλο Everybody Comes to Rick's. Πρωταγωνιστούν ο Χάμφρεϊ Μπόγκαρτ, η Ίνγκριντ
                      Μπέργκμαν και ο Πολ Χένριντ. Η ταινία τοποθετείται στην εποχή του Β΄ Παγκοσμίου Πολέμου και
                      επικεντρώνεται στο δίλημμα ενός Αμερικανού που ζει στην Καζαμπλάνκα, ο οποίος έχει να επιλέξει
                      μεταξύ της γυναίκας που αγαπάει και της βοήθειας που μπορεί να δώσει σε έναν Τσεχοσλοβάκο
                      αντιστασιακό, σύζυγο της αγαπημένης του, ο οποίος θέλει να διαφύγει από τη γαλλοκρατούμενη
                      Καζαμπλάνκα του Μαρόκου, ώστε να συνεχίσει τον αγώνα κατά του Γ' Ράιχ.</p>
                  <Link to="/Films" className="btn btn-primary">Films</Link>
                  <button className="btn btn-primary">Favourite ♡</button>
              </div>
          </div>
      <div className="card">
          <img className="card-img-top" src="" alt="Card image cap"/>
          <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">Rocky is a 1976 American independent[3] sports drama film directed by John G.
                  Avildsen, written by and starring Sylvester Stallone. It is the first installment in the Rocky
                  franchise and also stars Talia Shire, Burt Young, Carl Weathers, and Burgess Meredith. In the film,
                  Rocky Balboa (Stallone), a poor small-time club fighter and loanshark debt collector from
                  Philadelphia, gets an unlikely once in a lifetime shot at the world heavyweight championship held by
                  Apollo Creed (Weathers).</p>
              <Link to="/Films" className="btn btn-primary">Films</Link>
          </div>
      </div>
      <div className="card">
          <img className="card-img-top" src="" alt="Card image cap"/>
          <div className="card-body">
              <h5 className="card-title">Wake Up Dead Man</h5>
              <p className="card-text">Wake Up Dead Man (marketed as Wake Up Dead Man: A Knives Out Mystery) is a 2025
                  American mystery film written and directed by Rian Johnson. It is the third film in the Knives Out
                  series. The film stars Daniel Craig, who reprises his role as master detective Benoit Blanc.[4][5] In
                  the film, Blanc investigates the death of a divisive Catholic priest against the backdrop of a missing
                  inheritance. The ensemble cast also includes Josh O'Connor, Glenn Close, Josh Brolin, Mila Kunis,
                  Jeremy Renner, Kerry Washington, Andrew Scott, Cailee Spaeny, Daryl McCormack, and Thomas Haden
                  Church.

                  The film had its world premiere at the Toronto International Film Festival on September 6, 2025, and
                  was released in select theaters on November 26, before streaming on Netflix on December 12. Like its
                  predecessors, it received generally positive reviews, with most praise for the performances, in
                  particular those of Craig and O'Connor.</p>
              <Link to="/Films" className="btn btn-primary">Films</Link>
          </div>
      </div>
      <div className="card">
          <img className="card-img-top" src="" alt="Card image cap"/>
          <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">Some quick example text to build on the card title and make up the bulk of the
                  card's content.</p>
              <a href="#" className="btn btn-primary">Go somewhere</a>
          </div>
      </div>
          </div>
  )
  }

export default MovieCard;