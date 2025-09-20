import { useLocation } from "react-router-dom";
import { useState } from "react";
import { Table, Button, Form } from "react-bootstrap";

function ViewForm() {
  const location = useLocation();
  const [books, setBooks] = useState(location.state?.books || []);
  const [editIndex, setEditIndex] = useState(-1); // row index of book currently editing
  const [editedBook, setEditedBook] = useState({});

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditedBook({ ...books[index] });
  };

  const handleChange = (e) => {
    // const { name, value, files } = e.target;
    // // handle file separately
    // if (name === "bookFile") {
    //   setEditedBook({ ...editedBook, [name]: files[0]?.name || "" });
    // } else {
    //   setEditedBook({ ...editedBook, [name]: value });
    // }
     setBook({ ...book, [e.target.name]: e.target.value });
  
  };

  const handleSave = () => {
    const updatedBooks = books.map((book, index) =>
      index === editIndex ? editedBook : book
    );
    setBooks(updatedBooks);
    setEditIndex(-1);
  };

  const handleCancel = () => setEditIndex(-1);

  const handleDelete = (id) => {
    const updatedBooks = books.filter((book, index) => index !== id);
    setBooks(updatedBooks);
  };

  return (
    <div className="container mt-5"
    style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "20px"
     }}>
      <h2 className="text-center">Registrations List</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th>Email</th>
            {/* <th>Password</th> */}
            <th>Phone</th>
            <th>DOB</th>
            <th>Date & Time</th>
            <th>Gender</th>
            <th>Hobby</th>
            <th>Qualifications</th>
            {/* <th>File</th> */}
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip Code</th>
            <th>Country</th>
            <th colSpan="2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              {editIndex === index ? (
                <>
                  <td><Form.Control name="bookFirstName" value={editedBook.bookFirstName} onChange={handleChange} /></td>
                  <td><Form.Control name="bookLastName" value={editedBook.bookLastName} onChange={handleChange} /></td>
                  <td><Form.Control name="bookAge" value={editedBook.bookAge} onChange={handleChange} /></td>
                  <td><Form.Control name="bookEmail" value={editedBook.bookEmail} onChange={handleChange} /></td>
                  {/* <td><Form.Control name="bookPassword" value={editedBook.bookPassword} onChange={handleChange} /></td> */}
                  <td><Form.Control name="bookPhoneno" value={editedBook.bookPhoneno} onChange={handleChange} /></td>
                  <td><Form.Control name="bookDob" value={editedBook.bookDob} onChange={handleChange} /></td>
                  <td><Form.Control name="bookDateTime" value={editedBook.bookDateTime} onChange={handleChange} /></td>
                  <td><Form.Control name="bookGender" value={editedBook.bookGender} onChange={handleChange} /></td>
                  <td><Form.Control name="bookHobby" value={editedBook.bookHobby} onChange={handleChange} /></td>
                  <td><Form.Control name="bookQualifications" value={editedBook.bookQualifications} onChange={handleChange} /></td>
                  {/* <td><Form.Control name="bookFile" value={editedBook.bookFile} onChange={handleChange} /></td> */}
                  <td><Form.Control name="bookAddress" value={editedBook.bookAddress} onChange={handleChange} /></td>
                  <td><Form.Control name="bookCity" value={editedBook.bookCity} onChange={handleChange} /></td>
                  <td><Form.Control name="bookState" value={editedBook.bookState} onChange={handleChange} /></td>
                  <td><Form.Control name="bookZipCode" value={editedBook.bookZipCode} onChange={handleChange} /></td>
                  <td><Form.Control name="bookCountry" value={editedBook.bookCountry} onChange={handleChange} /></td>
                  <td><Button variant="success" onClick={handleSave}>Save</Button></td>
                  <td><Button variant="warning" onClick={handleCancel}>Cancel</Button></td>
                </>
              ) : (
                <>
                  <td>{book.bookFirstName}</td>
                  <td>{book.bookLastName}</td>
                  <td>{book.bookAge}</td>
                  <td>{book.bookEmail}</td>
                  {/* <td>{book.bookPassword}</td> */}
                  <td>{book.bookPhoneno}</td>
                  <td>{book.bookDob}</td>
                  <td>{book.bookDateTime}</td>
                  <td>{book.bookGender}</td>
                  <td>{book.bookHobby}</td>
                  <td>{book.bookQualifications}</td>
                  {/* <td>{book.bookFile}</td> */}
                  <td>{book.bookAddress}</td>
                  <td>{book.bookCity}</td>
                  <td>{book.bookState}</td>
                  <td>{book.bookZipCode}</td>
                  <td>{book.bookCountry}</td>
                  <td>
                    <Button onClick={() => handleEdit(index)}>Update</Button>
                  </td>
                  <td>
                    <Button variant="danger" onClick={() => handleDelete(index)}>
                      Delete
                    </Button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default ViewForm;

