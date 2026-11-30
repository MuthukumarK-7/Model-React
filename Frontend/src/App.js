
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

function App() {

  // Store all students/books
  const [books, setBooks] = useState([]);

  // Store input values
  const [formData, setFormData] = useState({
    addName: "",
    addRegNumber: "",
    addDept: "",
    updateId: "",
    updateName: "",
    updateRegNumber: "",
    updateDept: "",
    deleteId: ""
  });
  // =====================================
  // GET - Get all records
  // =====================================
  const getBooks = async () => {
    try {

      const response = await axios.get(
        "https://student-management-api-jl2c.onrender.com/api/stud"
      );

      setBooks(response.data);

    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };
  // =====================================
  // POST - Add record
  // =====================================
  const addBook = async () => {

    try {

      const response = await axios.post(
        "https://student-management-api-jl2c.onrender.com/api/stud",
        {
          name: formData.addName,
          regNumber: formData.addRegNumber,
          dept: formData.addDept
        }
      );

      console.log(response.data);

      alert("Student added successfully");

      // Clear fields
      setFormData({
        ...formData,
        addName: "",
        addRegNumber: "",
        addDept: ""
      });

      // Refresh list
      getBooks();

    } catch (error) {

      console.log("Error adding student:", error);

      alert("Error adding student");

    }
  };


  // =====================================
  // PUT - Update record
  const updateBook = async () => {
  try {

    const updateData = {};

    if (formData.updateName !== "") {
      updateData.name = formData.updateName;
    }

    if (formData.updateRegNumber !== "") {
      updateData.regNumber = formData.updateRegNumber;
    }

    if (formData.updateDept !== "") {
      updateData.dept = formData.updateDept;
    }
    const response = await axios.put(
      `https://student-management-api-jl2c.onrender.com/api/stud/${formData.updateId}`,
      updateData
    );
    console.log(response.data);
    alert("Student updated successfully");

    setFormData({
      ...formData,
      updateId: "",
      updateName: "",
      updateRegNumber: "",
      updateDept: ""
    });

    getBooks();

  } catch (error) {

    alert(
      error.response?.data?.message ||
      "Student not found"
    );

  }
};

  // =====================================
  // DELETE - Delete record
  // =====================================
  const deleteBook = async () => {

    try {

      const response = await axios.delete(
        `https://student-management-api-jl2c.onrender.com/api/stud/${formData.deleteId}`
      );

      console.log(response.data);

      alert("Student deleted successfully");

      // Refresh list
      getBooks();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Student not found"
      );

    } finally {

      setFormData({
        ...formData,
        deleteId: ""
      });

    }
  };


  // =====================================
  // GET when page loads
  // =====================================
  useEffect(() => {

    getBooks();

  }, []);


  // =====================================
  // DISPLAY
  // =====================================
  return (

    <div className="container mt-4">

      <h1 className="text-center">
        Student Management System
      </h1>


      {/* =================================
          GET - DISPLAY STUDENTS
      ================================= */}

      <h2 className="mt-4">
        Student List
      </h2>

      {books.map((book) => (

        <div
          key={book._id}
          className="card p-3 mb-3"
        >

          <p>
            <b>MongoDB ID:</b> {book._id}
          </p>

          <p>
            <b>Name:</b> {book.name}
          </p>

          <p>
            <b>Register Number:</b> {book.regNumber}
          </p>

          <p>
            <b>Department:</b> {book.dept}
          </p>

        </div>

      ))}


      {/* =================================
          POST - ADD STUDENT
      ================================= */}

      <h2 className="mt-4">
        Add Student
      </h2>

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter name"
        value={formData.addName}
        onChange={(e) =>
          setFormData({
            ...formData,
            addName: e.target.value
          })
        }
      />

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter register number"
        value={formData.addRegNumber}
        onChange={(e) =>
          setFormData({
            ...formData,
            addRegNumber: e.target.value
          })
        }
      />

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter department"
        value={formData.addDept}
        onChange={(e) =>
          setFormData({
            ...formData,
            addDept: e.target.value
          })
        }
      />

      <button
        className="btn btn-success"
        onClick={addBook}
      >
        Add Student
      </button>


      {/* =================================
          PUT - UPDATE STUDENT
      ================================= */}

      <h2 className="mt-4">
        Update Student
      </h2>

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter MongoDB ID"
        value={formData.updateId}
        onChange={(e) =>
          setFormData({
            ...formData,
            updateId: e.target.value
          })
        }
      />

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter new name"
        value={formData.updateName}
        onChange={(e) =>
          setFormData({
            ...formData,
            updateName: e.target.value
          })
        }
      />

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter new register number"
        value={formData.updateRegNumber}
        onChange={(e) =>
          setFormData({
            ...formData,
            updateRegNumber: e.target.value
          })
        }
      />

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter new department"
        value={formData.updateDept}
        onChange={(e) =>
          setFormData({
            ...formData,
            updateDept: e.target.value
          })
        }
      />

      <button
        className="btn btn-primary"
        onClick={updateBook}
      >
        Update Student
      </button>


      {/* =================================
          DELETE STUDENT
      ================================= */}

      <h2 className="mt-4">
        Delete Student
      </h2>

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter MongoDB ID"
        value={formData.deleteId}
        onChange={(e) =>
          setFormData({
            ...formData,
            deleteId: e.target.value
          })
        }
      />

      <button
        className="btn btn-danger"
        onClick={deleteBook}
      >
        Delete Student
      </button>

    </div>
  );
}

export default App;
