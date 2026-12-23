import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Container, Nav, Navbar } from "react-bootstrap";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route, Link } from "react-router-dom";
import ProductsAll from "./com/ProductAll";
import Glove from "./com/Glove";
import Bats from "./com/Bats";
import Detail from "./com/Detail";
import { useState } from "react";
import data from "./data";

function App() {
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
          </Nav>
        </Container>
      </Navbar>
      {/* <div className="category"></div> */}
      <Routes>
        <Route path="/" element={<ProductsAll />}></Route>
        <Route path="/glove" element={<Glove />}></Route>
        <Route path="/bats" element={<Bats />}></Route>
        <Route path="/product/:id" element={<Detail />}></Route>
      </Routes>
    </>
  );
}

export default App;
