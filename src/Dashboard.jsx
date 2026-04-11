import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { UserContext } from "./AuthContex";
import axios from "axios";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const [bal, setBal] = useState(0);
  const [data, setPass] = useState([]);
  const [ttlc, setCdt] = useState(0);
  const [ttld, setDebit] = useState(0);

  const Getbal = () => {
    axios.get("https://codingshika.com/APP/EXP/opbal_list.php?uid=" + user.id)
      .then((res) => {
        setBal(res.data.posts.post[0].OPBAL);
      });
  };

  const pass = () => {
  axios
    .get(
      "https://codingshika.com/APP/EXP/transaction_list.php?uid=" + user.id
    )
    .then((res) => {
      const transactions = res?.data?.posts?.post || [];

      setPass(transactions);

      const totalc = transactions.reduce(
        (sum, item) => sum + Number(item.CREDIT || 0),
        0
      );
      setCdt(totalc);

      const totald = transactions.reduce(
        (sum, item) => sum + Number(item.DEBIT || 0),
        0
      );
      setDebit(totald);
    })
    .catch((err) => {
      console.log(err);
      setPass([]);
      setCdt(0);
      setDebit(0);
    });
};

  const [show, setShow] = useState(false);
  const [crd, setCrd] = useState(0);
  const [dat, setDate] = useState("");
  const [not, setNote] = useState("");

  const amt = (e) => setCrd(e.target.value);
  const date = (e) => setDate(e.target.value);
  const note = (e) => setNote(e.target.value);

  const creadit = () => {
    axios.post(
      "https://codingshika.com/APP/EXP/insert_credit.php?date=" + dat +"&note=" +not +"&credit=" +crd +"&uid=" + user.id)
      .then(() => {
      alert("Creadit Successfull");
      setShow(false);
      pass();
      Getbal();
    });
  };

  const [shown, setShown] = useState(false);
  const [dbt, setDbt] = useState(0);
  const [dt, setDt] = useState("");
  const [noted, setNot] = useState("");

  const amount = (e) => setDbt(e.target.value);
  const dated = (e) => setDt(e.target.value);
  const notes = (e) => setNot(e.target.value);

  const debit = () => {
    axios.post(
      "https://codingshika.com/APP/EXP/insert_debit.php?date=" + dt + "&note=" + noted +"&debit=" +dbt +"&uid=" +user.id)
       .then(() => {
      alert("Debit successfull");
      setShown(false);
      pass();
      Getbal();
    });
  };

  useEffect(() => {
    pass();
    Getbal();
  }, []);

  return (
    
    <Container
      
      fluid
      className="py-5 px-4"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%)",
      }}
    >   
      <h1
        className="text-center text-white fw-bold mb-5"
        style={{
              fontSize: "42px",
            letterSpacing: "1px",
         textTransform: "uppercase",
        }}>
  📒 Daily Transaction Manager
</h1>
      
      <Row className="justify-content-center g-4 mb-4">
        {/* ATM Card */}
        <Col md={4}>
          <div
            style={{ perspective: "1000px" }}
            onMouseEnter={(e) => {
              e.currentTarget.firstChild.style.transform = "rotateY(180deg)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.firstChild.style.transform = "rotateY(0deg)";
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "240px",
                transformStyle: "preserve-3d",
                transition: "transform 0.8s",
              }}
            >
              {/* Front */}
              <Card
                className="shadow-lg border-0 rounded-4"
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  background:
                    "linear-gradient(135deg,#2563eb,#1d4ed8,#1e40af)",
                  color: "white",
                }}
              >
                <Card.Body className="d-flex flex-column justify-content-between p-4">
                  <div>
                    <h5>💳 Creadit Card</h5>
                    <h2>₹ {bal}</h2>
                  </div>

                  <div>
                    <h6>{user?.id}</h6>
                    <h4>Card Holder Name</h4>
                    <h5>{user?.uname}</h5>
                    <div className="text-end fw-bold fs-4">VISA</div>
                  </div>
                </Card.Body>
              </Card>

              {/* Back */}
              <Card
                className="shadow-lg border-0 rounded-4"
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  background: "linear-gradient(135deg,#111827,#1f2937)",
                  color: "white",
                }}
              >
                <Card.Body className="d-flex flex-column justify-content-center align-items-center">
                  <div
                    style={{
                      width: "100%",
                      height: "45px",
                      background: "#000",
                      marginBottom: "20px",
                    }}
                  />
                  <p>CVV: 456</p>
                  <small>Hover to rotate card</small>
                </Card.Body>
              </Card>
            </div>
          </div>
        </Col>

        {/* Credit */}
        <Col md={4}>
          <Card
            className="shadow-lg border-0 rounded-4 h-100 text-white"
            style={{
              background: "linear-gradient(135deg,#16a34a,#15803d)",
            }}
          >
            <Card.Body className="text-center p-4">
              <h3>💰 Credit Amount</h3>
              <h1 className="fw-bold">₹{ttlc}</h1>
              <Button
                variant="light"
                className="rounded-pill px-4 fw-bold"
                onClick={() => setShow(true)}
              >
                Add Credit
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Debit */}
        <Col md={4}>
          <Card
            className="shadow-lg border-0 rounded-4 h-100 text-white"
            style={{
              background: "linear-gradient(135deg,#dc2626,#991b1b)",
            }}
          >
            <Card.Body className="text-center p-4">
              <h3>🏧 Debit Amount</h3>
              <h1 className="fw-bold">₹{ttld}</h1>
              <Button
                variant="light"
                className="rounded-pill px-4 fw-bold"
                onClick={() => setShown(true)}
              >
                Add Debit
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Table */}
      <Card className="shadow-lg border-0 rounded-4">
        <Card.Body>
          <h3 className="mb-4">🏦 Transaction History</h3>
          <Table striped bordered hover responsive className="align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>User Id</th>
                <th>Date</th>
                <th>Notes</th>
                <th>Debit</th>
                <th>Credit</th>
                <th>CLBAL</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.T_ID}>
                  <td>{item.U_ID}</td>
                  <td>{item.T_ID}</td>
                  <td>{item.DATE}</td>
                  <td>{item.NOTE}</td>
                  <td className="text-danger fw-bold">{item.DEBIT}</td>
                  <td className="text-success fw-bold">{item.CREDIT}</td>
                  <td>{item.CLBAL}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Credit Modal */}
      <Modal show={show} centered>
        <Modal.Header closeButton>
          <Modal.Title>💰 Add Credit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" onChange={amt} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control type="date" onChange={date} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Note</Form.Label>
              <Form.Control type="text" onChange={note} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
          <Button variant="success" onClick={creadit}>
            Creadit
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Debit Modal */}
      <Modal show={shown} centered>
        <Modal.Header closeButton>
          <Modal.Title>🏧 Add Debit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" onChange={amount} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control type="date" onChange={dated} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Note</Form.Label>
              <Form.Control type="text" onChange={notes} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShown(false)}>
            Close
          </Button>
          <Button variant="danger" onClick={debit}>
            Debit
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}