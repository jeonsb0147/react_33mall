import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Container, Nav, Navbar } from "react-bootstrap";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route, Link } from "react-router-dom";
import ProductsAll from "./com/ProductAll";
import Glove from "./com/Glove";
import Bats from "./com/Bats";
import Detail from "./com/Detail";
import Footer from "./com/Footer";
import Board from "./com/Board";
import { useState } from "react";
import data from "./data";
import Chatbot from "./com/Chatbot";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeadset } from "@fortawesome/free-solid-svg-icons";

function App() {
  const [tik, setTik] = useState(false);

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">
            NEXT BASE
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/glove">
              Glove
            </Nav.Link>
            <Nav.Link as={Link} to="/bats">
              bats
            </Nav.Link>
            <Nav.Link as={Link} to="/board">
              게시판
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      {/* <div className="category"></div> */}
      <Routes>
        <Route path="/" element={<ProductsAll />}></Route>
        <Route path="/glove" element={<Glove />}></Route>
        <Route path="/bats" element={<Bats />}></Route>
        <Route path="/product/:id" element={<Detail />}></Route>
        <Route path="/board" element={<Board />}></Route>
      </Routes>
      <Footer />
      <button
        onClick={() => {
          setTik(!tik);
        }}
        className="btn01"
      >
        <FontAwesomeIcon className="headset" icon={faHeadset} />
        <br />
        Chatbot
      </button>

      {tik == true ? <Chatbot /> : null}
    </>
  );
}

export default App;
