import { useState } from "react";
import { Card, CardHeader, Form, CardFooter, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


function Student() {
  const [books, setBooks] = useState([]);
  const [book, setBook] = useState({
    bookFirstName: "",
    bookLastName: "",
    bookAge: "",
    bookEmail: "",
    // bookPassword: "",
    bookPhoneno: "",
    bookDob: "",
    bookDateTime: "",
    bookGender: "",
    bookHobby: "",
    bookQualifications: "",
    // bookFile: "",
    bookAddress: "",
    bookCity: "",
    bookState: "",
    bookZipCode: "",
    bookCountry: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    // if (e.target.type === "file") {
    //   setBook({ ...book, [e.target.name]: e.target.files[0] });
    // } else {
      setBook({ ...book, [e.target.name]: e.target.value });
    // }
    };
  

  const handleSubmit = (e) => {
    e.preventDefault();
    setBooks([...books, book]);
    setBook({
      bookFirstName: "",
      bookLastName: "",
      bookAge: "",
      bookEmail: "",
      // bookPassword: "",
      bookPhoneno: "",
      bookDob: "",
      bookDateTime: "",
      bookGender: "",
      bookHobby: "",
      bookQualifications: "",
      // bookFile: "",
      bookAddress: "",
      bookCity: "",
      bookState: "",
      bookZipCode: "",
      bookCountry: "",
    });
  };

  const handleClick = () => {
    navigate("/books", {
      state: { books: books },
    });
  };

  

  return (
     

    <div className="container w-100"
      style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "20px"
     }}
    >
      <Card className="w-100 bg-light bg-opacity-75">
        <CardHeader>
          <h2>Student Registration Form</h2>
        </CardHeader>
        <Form onSubmit={handleSubmit} className="p-3">
          {/* First Name */}
          <Form.Group className="mb-3">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter First Name"
              name="bookFirstName"
              value={book.bookFirstName}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Last Name */}
          <Form.Group className="mb-3">
            <Form.Label>Last Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Last Name"
              name="bookLastName"
              value={book.bookLastName}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Age</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter Age"
              name="bookAge"
              value={book.Age}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter Email"
              name="bookEmail"
              value={book.bookEmail}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Password */}
          {/* <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter Password"
              name="bookPassword"
              value={book.bookPassword}
              onChange={handleChange}
              required
            />
          </Form.Group> */}

          {/* Phone */}
          <Form.Group className="mb-3">
            <Form.Label>Phone No</Form.Label>
            <Form.Control
              type="tel"
              placeholder="Enter Phone Number"
              name="bookPhoneno"
              value={book.bookPhoneno}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Date of Birth */}
          <Form.Group className="mb-3">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control
              type="date"
              name="bookDob"
              value={book.bookDob}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Date & Time */}
          <Form.Group className="mb-3">
            <Form.Label>Date & Time</Form.Label>
            <Form.Control
              type="datetime-local"
              name="bookDateTime"
              value={book.bookDateTime}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Gender */}
          <Form.Group className="mb-3">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              name="bookGender"
              value={book.bookGender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>

          {/* Hobby */}
          <Form.Group className="mb-3">
            <Form.Label>Hobby</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Hobby"
              name="bookHobby"
              value={book.bookHobby}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Qualifications */}
          <Form.Group className="mb-3">
            <Form.Label>Qualifications</Form.Label>
            <Form.Select
              name="bookQualifications"
              value={book.bookQualifications}
              onChange={handleChange}
              required
            >
              <option value="">Select Qualification</option>
              <option value="10th">10th</option>
              <option value="12th">12th</option>
              <option value="Bachelor">Graduate (Bachelor's degree)</option>
              <option value="Master">Post Graduate (Master's degree)</option>
            </Form.Select>
          </Form.Group>

          {/* File */}
          {/* <Form.Group className="mb-3">
            <Form.Label>Upload File</Form.Label>
            <Form.Control
              type="file"
              name="bookFile"
              onChange={handleChange}
            />
          </Form.Group> */}

          {/* Address */}
          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter Address"
              name="bookAddress"
              value={book.bookAddress}
              onChange={handleChange}
            />
          </Form.Group>

          {/* City */}
          <Form.Group className="mb-3">
            <Form.Label>City</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter City"
              name="bookCity"
              value={book.bookCity}
              onChange={handleChange}
            />
             
          </Form.Group>

          {/* State */}
          <Form.Group className="mb-3">
            <Form.Label>State</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter State"
              name="bookState"
              value={book.bookState}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Zip Code */}
          <Form.Group className="mb-3">
            <Form.Label>Zip Code</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter Zip Code"
              name="bookZipCode"
              value={book.bookZipCode}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Country */}
          <Form.Group className="mb-3">
            <Form.Label>Country</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Country"
              name="bookCountry"
              value={book.bookCountry}
              onChange={handleChange}
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Submit 
          </Button>
        </Form>

        <CardFooter className="text-center">
          <Button variant="success" onClick={handleClick}>
            VIEW ALL
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Student;
