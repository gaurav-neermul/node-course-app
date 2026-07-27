require("dotenv").config();
const express = require("express") //load the express package under the var name express
//require() means " Go and find this package, then give it to me "
//now what happens, node look's whatever is inside the brackets, in this case is express, so node will go to node_modules and look for express/ and loads it into memory and store under express
const pool = require("./db")



const app = express() // create a new express application
const PORT = process.env.PORT || 3000 //start listening to port 3000
app.use(express.static("public"))// it says App, use the static middleware to serve everything inside the public folder
app.use(express.json())  //"Express, use the JSON middleware to automatically convert incoming JSON into a JavaScript object."
/* let courses = [
  { id: 1, title: "HTML Basics", instructor: "Ms Dube" },
  { id: 2, title: "CSS Basics", instructor: "Mr Naidoo" }
]; */ 



/* removed  
app.get("/api/courses",(req,res) => {
    res.json(courses)
}) //When someone sends a GET request to /api/courses, send the courses array as JSON. 
 */ 

/* removed 
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");
    res.json({
      message: "Database connection works",
      time: result.rows[0].current_time
    });
  } catch (error) {
    console.error(error);

res.status(500).json({ error: error.message });
  }
});
*/ 

//app.get = listens  to a get request or it translates to " My express application, listenn for GET request"
//GET is an HTTP method used to ask a server to send data back without changing anything.

/*Express, whenever someone sends a GET request to /api/courses, run this function. First, check whether the user included a search word. If they did, search the database and return only matching courses. If they didn't, return every course in the database. If anything goes wrong, send a server error.*/
app.get("/api/courses", async (req, res) => {
  try {
    const { search } = req.query; //"Take the search value from the URL's query string and store it in a variable called search."

    if (search) {
      const result = await pool.query( //"Ask PostgreSQL to execute this SQL query and wait for the answer."
        `SELECT * FROM courses
         WHERE title ILIKE $1 OR instructor ILIKE $1
         ORDER BY id ASC`,
        [`%${search}%`]
      );

      return res.json(result.rows);
    }

    const result = await pool.query(
      "SELECT * FROM courses ORDER BY id ASC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while loading courses" });
  }
});
 app.get("/api/courses/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      "SELECT * FROM courses WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while loading course" });
  }
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})  // once server starts successfully, print this message in the terminal 

/* for app.post : When someone sends a POST request to /api/courses, get the title and instructor from the request, validate them, create a new course, save it, and send a success response.*/
//or we could say 
/*Express, whenever someone sends a POST request to /api/courses, execute this function. Read the title and instructor from the request body. If either one is missing, stop and send an error. Otherwise, create a new course object, add it to the courses array, then send back a success message along with the newly created course. */
app.post("/api/courses", async (req, res) => {
  try {
    const { title, instructor } = req.body;

    if (!title || !instructor) {
      return res.status(400).json({
        message: "Title and instructor are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO courses (title, instructor)
       VALUES ($1, $2)
       RETURNING *`,
      [title, instructor]
    );

    res.status(201).json({
      message: "Course saved successfully",
      course: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while saving course" });
  }
});

app.put("/api/courses/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, instructor } = req.body;

    if (!title || !instructor) {
      return res.status(400).json({
        message: "Title and instructor are required"
      });
    }

    const result = await pool.query(
      `UPDATE courses
       SET title = $1,
           instructor = $2
       WHERE id = $3
       RETURNING *`,
      [title, instructor, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({
      message: "Course updated successfully",
      course: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while updating course" });
  }
});

app.delete("/api/courses/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      "DELETE FROM courses WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({
      message: "Course deleted successfully",
      course: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while deleting course" });
  }
});

