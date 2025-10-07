
const pool = require("../config/db.js");
 // import PostgreSQL pool connection

// ✅ Create a new booking
// const createBooking = async (req, res) => {
//   try {
//     const { client_name, client_email, client_phone, booking_date, status } = req.body;

//     if (!client_name || !booking_date) {
//       return res.status(400).json({ error: "Client name and booking date are required" });
//     }

//     const result = await pool.query(
//       `INSERT INTO photography.bookings 
//         (client_name, client_email, client_phone, booking_date, status) 
//        VALUES ($1, $2, $3, $4, $5, $6) 
//        RETURNING id, client_name, client_email, client_phone, booking_date, status`,
//       [client_name, client_email || null, client_phone || null, booking_date, status || 'pending' || null]
//     );

//     res.status(201).json({ message: "Booking created", booking: result.rows[0] });
//   } catch (err) {
//     console.error("Error creating booking:", err);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ Get all bookings
// const getBookings = async (req, res) => {
//   try {
//     const result = await pool.query(
//       `SELECT id, client_name, client_email, client_phone, booking_date, status
//        FROM photography.bookings 
//        ORDER BY booking_date ASC`
//     );
//     res.json(result.rows);
//   } catch (err) {
//     console.error("Error fetching bookings:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // ✅ Get single booking by ID
// const getBookingById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const result = await pool.query(
//       `SELECT id, client_name, client_email, client_phone, booking_date, status 
//        FROM photography.bookings WHERE id = $1`,
//       [id]
//     );

//     if (result.rows.length === 0) 
//       return res.status(404).json({ message: "Booking not found" });

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error("Error fetching booking:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // ✅ Update a booking
// const updateBooking = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { client_name, client_email, client_phone, booking_date, status } = req.body;

//     console.log("Request params:", { id });
//     console.log("Request body:", req.body);

//     const result = await pool.query(
//       `UPDATE photography.bookings
//        SET client_name = $1, client_email = $2, client_phone = $3, booking_date = $4, status = $5
//        WHERE id = $6
//        RETURNING id, client_name, client_email, client_phone, booking_date, status`,
//       [client_name, client_email || null, client_phone || null, booking_date, status, id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: "Booking not found" });
//     }

//     res.json({ message: "Booking updated", booking: result.rows[0] });
//   } catch (err) {
//     console.error("Error updating booking:", err);
//     res.status(500).json({ error: err.message });
//   }
// };
// // ✅ Delete a booking
// const deleteBooking = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const result = await pool.query(
//       `DELETE FROM photography.bookings WHERE id = $1 RETURNING id`,
//       [id]
//     );

//     if (result.rowCount === 0)
//       return res.status(404).json({ message: "Booking not found" });

//     res.json({ message: "Booking deleted", booking_id: result.rows[0].id });
//   } catch (err) {
//     console.error("Error deleting booking:", err);
//     res.status(500).json({ error: err.message });
//   }
// };


// ✅ Create a booking
const createBooking = async (req, res) => {
  try {
    const { client_name, client_email, client_phone, booking_date, event_type, status } = req.body;

    if (!client_name || !booking_date) {
      return res.status(400).json({ error: "Client name and booking date are required" });
    }

    const result = await pool.query(
      `INSERT INTO photography.bookings 
        (client_name, client_email, client_phone, booking_date, event_type, status) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, client_name, client_email, client_phone, booking_date, event_type, status`,
      [
        client_name,
        client_email || null,
        client_phone || null,
        booking_date,
        event_type || null,
        status || 'pending'
      ]
    );

    res.status(201).json({ message: "Booking created successfully", booking: result.rows[0] });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// ✅ Get all bookings
const getBookings = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, client_name, client_email, client_phone, booking_date, event_type, status
       FROM photography.bookings 
       ORDER BY booking_date ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get single booking by ID
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT id, client_name, client_email, client_phone, booking_date, event_type, status
       FROM photography.bookings WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) 
      return res.status(404).json({ message: "Booking not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching booking:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update a booking
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { client_name, client_email, client_phone, booking_date, event_type, status } = req.body;

    const result = await pool.query(
      `UPDATE photography.bookings
       SET client_name = $1, client_email = $2, client_phone = $3, booking_date = $4, event_type = $5, status = $6
       WHERE id = $7
       RETURNING id, client_name, client_email, client_phone, booking_date, event_type, status`,
      [client_name, client_email || null, client_phone || null, booking_date, event_type || null, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ message: "Booking updated", booking: result.rows[0] });
  } catch (err) {
    console.error("Error updating booking:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete a booking
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM photography.bookings WHERE id = $1 RETURNING id`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ message: "Booking not found" });

    res.json({ message: "Booking deleted", booking_id: result.rows[0].id });
  } catch (err) {
    console.error("Error deleting booking:", err);
    res.status(500).json({ error: err.message });
  }
};





// ✅ Create a new available date
const createAvailableDate = async (req, res) => {
  try {
    const { date, is_available } = req.body;

    if (!date) {
      return res.status(400).json({ error: "Date is required" });
    }

    const result = await pool.query(
      `INSERT INTO photography.available_dates (date, is_available) 
       VALUES ($1, $2) RETURNING id, date, is_available`,
      [date, is_available !== undefined ? is_available : true]
    );

    res.status(201).json({ message: "Date added", available_date: result.rows[0] });
  } catch (err) {
    console.error("Error creating available date:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all available dates
const getAvailableDates = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, date, is_available FROM photography.available_dates ORDER BY date ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching available dates:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get single date by ID
const getAvailableDateById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT id, date, is_available FROM photography.available_dates WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Date not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching date:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update an available date
const updateAvailableDate = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, is_available } = req.body;

    const result = await pool.query(
      `UPDATE photography.available_dates
       SET date = $1, is_available = $2
       WHERE id = $3 RETURNING id, date, is_available`,
      [date, is_available, id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Date not found" });

    res.json({ message: "Date updated", available_date: result.rows[0] });
  } catch (err) {
    console.error("Error updating date:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete an available date
const deleteAvailableDate = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM photography.available_dates WHERE id = $1 RETURNING id`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ message: "Date not found" });

    res.json({ message: "Date deleted", date_id: result.rows[0].id });
  } catch (err) {
    console.error("Error deleting date:", err);
    res.status(500).json({ error: err.message });
  }
};


module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
   createAvailableDate,
  getAvailableDates,
  getAvailableDateById,
  updateAvailableDate,
  deleteAvailableDate
};
