let express = require("express");
let router = express.Router();
const crypto = require('crypto');





function decryptCNIC(encryptedBase64, hexKey) {
    const key = Buffer.from(hexKey, 'hex');

    // First, split the base64-encoded string into its components
    const parts = encryptedBase64.split('::');
    if (parts.length !== 2) {
        throw new Error('The encrypted data is incorrectly formatted.');
    }

    // Decode both parts from base64
    const encryptedData = Buffer.from(parts[0], 'base64');
    const iv = Buffer.from(parts[1], 'base64'); // Ensure the IV is properly extracted
    console.log("iv",iv);
    console.log("data",encryptedData);
    
    // // Verify the IV is the correct length
    // if (iv.length !== 16) {
    //     throw new Error('Invalid initialization vector length. IV must be 16 bytes.');
    // }

    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
    let decrypted = decipher.update(encryptedData);
    decrypted = Buffer.concat([decrypted, decipher.final()]);

    return decrypted.toString();
}

router.get("/getvendors", (req, res) => {
    //const vendorIds = ['34', '35']; // Example vendor IDs
   // const query = 'SELECT * FROM vendor WHERE id IN (?, ?)'; // Parameterized SQL query
   const query = 'SELECT * FROM vendor';
    req.pool.query(query, (error, vendors) => {
        if (error) {
            console.error('Database query error:', error);
            return res.status(500).json({ message: 'Error retrieving vendors', error });
        }

        const ENCRYPTION_KEY = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08';

        try {
            const decryptedVendors = vendors.map(vendor => {
                if (vendor.CNIC) {
                    try {
                        // Decrypt the CNIC
                        return { ...vendor, CNIC: decryptCNIC(vendor.CNIC, ENCRYPTION_KEY) };
                    } catch (decryptError) {
                        console.error('CNIC decryption error:', decryptError);
                        return { ...vendor, CNIC: null }; // or decide to keep the original encrypted CNIC
                    }
                }
                return vendor;
            });

            res.json(decryptedVendors);
        } catch (processingError) {
            console.error('Error processing vendors:', processingError);
            res.status(500).json({ message: 'Error processing vendor data' });
        }
    });
});

router.post("/createvendor", async (req, res) => {
    const {
        First_name,
        Last_name,
        gender='male',
        CNIC = '47405-1266166-7',
        Password,
        Email,
        Phone_number,
        Address,
        Category,
        Approval_status,
        total_rating = 0,
        aspect_time = 0,
        aspect_quality = 0,
        aspect_expertise = 0,
        total_orders = 0
    } = req.body;

    // Check that all required fields are provided and not null/undefined.
    // if (!first_name || !last_name || !gender || !CNIC || !password || !email || !phone_number || !address || !category) {
    //     return res.status(400).json({ message: 'All required fields must be provided' });
    // }

    // Hash the password if it's present
    //const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');

    // Create empty buffers for the BLOB fields
    const emptyBlob = Buffer.alloc(0);  // Represents an empty blob

    const query = `
        INSERT INTO vendor
        (first_name, last_name, gender, CNIC, password, email, phone_number, address, category, approval_status, total_rating, aspect_time, aspect_quality, aspect_expertise, total_orders, picture, cnic_front, cnic_back)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    try {
        const [result] = await req.pool.promise().query(query, [
            First_name,
            Last_name,
            gender,
            CNIC,
            Password,
            Email,
            Phone_number,
            Address,
            Category,
            Approval_status,
            total_rating,
            aspect_time,
            aspect_quality,
            aspect_expertise,
            total_orders,
            emptyBlob,  // picture
            emptyBlob,  // cnic_front
            emptyBlob   // cnic_back
        ]);

        res.status(201).json({ message: 'Vendor created successfully', vendorId: result.insertId });
    } catch (error) {
        console.error('Error creating new vendor:', error);
        res.status(500).json({ message: 'Error creating new vendor', error });
    }
});


router.put("/editvendor/:id", (req, res) => {
    // Extract the vendor ID from the URL parameter
    const vendorId = req.params.id;

    // Extract the fields you expect to be updated from the request body
    const {
        first_name,
        last_name,
        email,
        phone_number,
        address,
        category,
        approvalStatus,
        // ... add other fields you expect to update
    } = req.body;

    // Construct the SQL query to update the vendor
    const query = `
        UPDATE vendor 
        SET 
            first_name = ?, 
            last_name = ?, 
            email = ?, 
            phone_number = ?, 
            address = ?, 
            category = ?, 
            approval_status = ?
        WHERE id = ?
    `;

    // Execute the query with the provided data
    req.pool.query(query, [
        first_name, 
        last_name, 
        email, 
        phone_number, 
        address, 
        category, 
        approvalStatus,
        vendorId
    ], (error, results) => {
        if (error) {
            // If there's an error, such as a constraint violation, handle it here
            return res.status(500).json({ message: 'Error updating vendor', error });
        }

        // If the update was successful, send a success response
        if (results.affectedRows === 0) {
            // If no rows were affected, it means the vendor ID does not exist
            return res.status(404).json({ message: 'Vendor not found' });
        }

        res.json({ message: 'Vendor updated successfully', vendorId });
    });
});




router.get("/getproducts", async (req, res) => {
    req.pool.query('SELECT * FROM product', (error, results, fields) => {
        if (error) {
          // Send an error response if there's an issue with the query
          return res.status(500).json({ message: 'Error retrieving products', error });
        }
        // Send the results of the query back to the client
        res.json(results);
      });
});
router.get("/getitems", async (req, res) => {
    req.pool.query('SELECT * FROM item', (error, results, fields) => {
        if (error) {
          // Send an error response if there's an issue with the query
          return res.status(500).json({ message: 'Error retrieving products', error });
        }
        // Send the results of the query back to the client
        res.json(results);
      });
});
router.get("/getbookings", async (req, res) => {
    const query = `
        SELECT 
            booking_normal.*,
            user.First_name,
            user.Last_name,
            user.phone_number,
            item.name,
            item.hourlyrate FROM booking_normal
        JOIN user ON booking_normal.user_id = user.id
        JOIN item ON booking_normal.service_id = item.id  
    `;
    req.pool.query(query, (error, results, fields) => {
        if (error) {
            return res.status(500).json({ message: 'Error retrieving bookings with user and item details', error });
        }
        res.json(results);
    });
});



router.get("/getusers", async (req, res) => {
    req.pool.query('SELECT * FROM user', (error, results, fields) => {
        if (error) {
          // Send an error response if there's an issue with the query
          return res.status(500).json({ message: 'Error retrieving users', error });
        }
        // Send the results of the query back to the client
        res.json(results);
      });
});

router.delete("/deleteuser/:id", async (req, res) => {
    const userId = req.params.id;

    // SQL query to delete the user
    const query = 'DELETE FROM user WHERE id = ?';
    req.pool.query(query, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error deleting user', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    });
});

router.delete("/deletevendor/:id", async (req, res) => {
    const userId = req.params.id;

    // SQL query to delete the user
    const query = 'DELETE FROM vendor WHERE id = ?';
    req.pool.query(query, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error deleting user', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    });
});
router.delete("/deletproduct/:id", async (req, res) => {
    const userId = req.params.id;

    // SQL query to delete the user
    const query = 'DELETE FROM product WHERE id = ?';
    req.pool.query(query, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error deleting user', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    });
});
router.delete("/deleteitem/:id", async (req, res) => {
    const userId = req.params.id;

    // SQL query to delete the user
    const query = 'DELETE FROM item WHERE id = ?';
    req.pool.query(query, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error deleting user', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    });
});
router.delete("/deleteproduct/:id", async (req, res) => {
    const userId = req.params.id;

    // SQL query to delete the user
    const query = 'DELETE FROM product WHERE id = ?';
    req.pool.query(query, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error deleting product', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'product not found' });
        }
        res.json({ message: 'product deleted successfully' });
    });
});
router.delete("/deletebooking/:id", async (req, res) => {
    const userId = req.params.id;

    // SQL query to delete the user
    const query = 'DELETE FROM booking_normal WHERE id = ?';
    req.pool.query(query, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error deleting product', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'product not found' });
        }
        res.json({ message: 'product deleted successfully' });
    });
});

router.get("/getProductsByBooking/:bookingId", async (req, res) => {
    const { bookingId } = req.params;

    const productsQuery = `
        SELECT 
            p.id, 
            p.name, 
            p.price, 
            pb.quantity
        FROM product_booking pb
        JOIN product p ON pb.product_id = p.id
        WHERE pb.booking_id = ?;
    `;

    try {
        const [products] = await req.pool.promise().query(productsQuery, [bookingId]);

        if (products.length === 0) {
            // This condition checks if there are no products associated with the booking.
            // You can decide to return an empty array with a 200 status code or a 404 not found status based on your application's needs.
            return res.status(404).json({ message: 'No products found for this booking.' });
        }

        // Respond with associated products
        res.json(products);
    } catch (error) {
        console.error('Error fetching associated products:', error);
        res.status(500).json({ message: 'Error fetching associated products', error });
    }
});

 
router.put("/edituser/:id", async (req, res) => {
    const userId = req.params.id;
    const { First_name, Last_name, Email, Password, Profile_pic, address, phone_number } = req.body;
    console.log(req.body);
    console.log(userId);
    // Construct the SQL query
    const query = `
        UPDATE user 
        SET First_name = ?, Last_name = ?, Email = ?, Password = ?,  address = ?, phone_number = ? 
        WHERE id = ?
    `;

    // Perform the update query, make sure to handle Profile_pic appropriately if it's a binary data type
    req.pool.query(query, [First_name, Last_name, Email, Password,  address, phone_number, userId], (error, results) => {
        if (error) {
            console.log(error);
            // Handle any errors, such as a duplicate email address, if that's a unique field in your schema
            return res.status(500).json({ message: 'Error updating user', error });
        }
        if (results.affectedRows === 0) {
            console.log("User not found");
            // No rows affected means no user with this ID was found
            return res.status(404).json({ message: 'User not found' });
           
        }
        res.json({ message: 'User updated successfully' });
    });
});

router.post("/createuser", async (req, res) => {
    const { First_name, Last_name, Email, Password, Profile_pic, address, phone_number } = req.body;

    // Construct the SQL query to insert a new user
    const query = `
        INSERT INTO user  (First_name, Last_name, Email, Password, Profile_pic, address, phone_number)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    // Execute the query
    req.pool.query(query, [First_name, Last_name, Email, Password, Profile_pic, address, phone_number], (error, results) => {
        if (error) {
            // Handle any errors, such as a duplicate email address
            return res.status(500).json({ message: 'Error creating new user', error });
        }
        // Send a success response. Include the ID of the newly created user if possible
        res.status(201).json({ message: 'User created successfully', userId: results.insertId });
    });
});
router.post("/createproduct", async (req, res) => {
    const { name, description, quantity, category, price, availability, img } = req.body;

    // Construct the SQL query to insert a new product
    const query = `
        INSERT INTO product (name, description, quantity, category, price, availability)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    // Execute the query
    req.pool.query(query, [name, description, quantity, category, price, availability, img], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error creating new product', error });
        }
        res.status(201).json({ message: 'Product created successfully', productId: results.insertId });
    });
});

router.put("/editproduct/:id", async (req, res) => {
    const productId = req.params.id;
    const { name, description, quantity, category, price, availability } = req.body;

    // Construct the SQL query to update the product
    const query = `
        UPDATE product
        SET name = ?, description = ?, quantity = ?, category = ?, price = ?, availability = ?
        WHERE id = ?;
    `;

    // Execute the query
    req.pool.query(query, [name, description, quantity, category, price, availability, productId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error updating product', error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product updated successfully', productId });
    });
});
// In your Express router file, e.g., routes.js

router.put('/updateBooking/:bookingId', (req, res) => {
    const { bookingId } = req.params;
    const { date, address, status } = req.body;

    const updateQuery = `
        UPDATE booking_normal 
        SET date = ?, address = ?, status = ?
        WHERE id = ?;
    `;

    // Using the callback-based query execution
    req.pool.query(updateQuery, [date, address, status, bookingId], (error, results) => {
        if (error) {
            console.error('Error updating booking:', error);
            return res.status(500).json({ message: 'Error updating booking', error });
        }
        // Check if any row is affected
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Booking not found' });
        } else {
            res.json({ message: 'Booking updated successfully' });
        }
    });
});

router.put("/edititem/:id", async (req, res) => {
    const itemId = req.params.id; // Assuming it's the ID of the item you want to update
    const { name, hourlyrate, description, city, category, type, img } = req.body;

    
    // Construct the SQL query to update the item
    const query = `
    UPDATE Item
    SET name = ?, hourlyrate = ?, description = ?, city = ?, category = ?, type = ?
    WHERE id = ?;
    `;

    // Execute the query
    req.pool.query(query, [name, hourlyrate, description, city, category, type,itemId], (error, results) => {
        if (error) {
            console.error('Error updating item:', error);
            return res.status(500).json({ message: 'Error updating item' });
        }

        // Check if the item was actually updated (results.affectedRows should be 1)
        if (results.affectedRows === 1) {
            return res.status(200).json({ message: 'Item updated successfully', itemId });
        } else {
            return res.status(404).json({ message: 'Item not found' });
        }
    });
});
router.put("/editproduct/:id", async (req, res) => {
    const itemId = req.params.id; // Assuming it's the ID of the item you want to update
    // Adjusted to match the database fields
    const { name, description, quantity, category, price, availability } = req.body;

    // Assuming 'img' is the field where you pass the image, but you'll need to handle it according to your application's logic
    // For example, converting the image to a buffer if it's not already in the correct format
    const img = req.body.img; // This needs specific handling

    // Construct the SQL query to update the item
    const query = `
    UPDATE product
    SET name = ?, description = ?, quantity = ?, category = ?, price = ?, availability = ?, image = ?
    WHERE id = ?;
    `;

    // Execute the query
    // Ensure the order of variables matches the placeholders in the SQL query
    req.pool.query(query, [name, description, quantity, category, price, availability, img, itemId], (error, results) => {
        if (error) {
            console.error('Error updating item:', error);
            return res.status(500).json({ message: 'Error updating product' });
        }

        // Check if the item was actually updated (results.affectedRows should be 1)
        if (results.affectedRows === 1) {
            return res.status(200).json({ message: 'product updated successfully', itemId });
        } else {
            return res.status(404).json({ message: 'product not found' });
        }
    });
});


router.post("/createproduct", async (req, res) => {
    const { name, description, quantity, category, price, availability, img } = req.body;

    // Construct the SQL query to insert a new product
    const query = `
        INSERT INTO product (name, description, quantity, category, price, availability, image)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    // Execute the query
    req.pool.query(query, [name, description, quantity, category, price, availability, img], (error, results) => {
        if (error) {
            // Handle any errors, such as a duplicate entry or invalid data
            return res.status(500).json({ message: 'Error creating new product', error });
        }
        // Send a success response. Include the ID of the newly created product if possible
        res.status(201).json({ message: 'Product created successfully', productId: results.insertId });
    });
});
router.post("/createitem", async (req, res) => {
    const { name, hourlyrate, description, city, category, type, img } = req.body;

    // Construct the SQL query to insert a new item
    const query = `
        INSERT INTO item (name, hourlyrate, description, city, category, type)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    // Execute the query
    req.pool.query(query, [name, hourlyrate, description, city, category, type, img], (error, results) => {
        if (error) {
            // Handle any errors, such as a duplicate entry or invalid data
            return res.status(500).json({ message: 'Error creating new item', error });
        }
        // Send a success response. Include the ID of the newly created item if possible
        res.status(201).json({ message: 'Item created successfully', itemId: results.insertId });
    });
});

router.get("/totalusers", async (req, res) => {
    req.pool.query('SELECT COUNT(*) AS totalUsers FROM user', (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error retrieving total number of users', error });
        }
        res.json(results[0]); // Send the count back to the client
    });
});


router.get("/totalvendors", async (req, res) => {
    req.pool.query('SELECT COUNT(*) AS totalVendors FROM vendor', (error, results) => {
        if (error) {
            return res.status(500).json({ message: 'Error retrieving total number of vendors', error });
        }
        res.json(results[0]); // Send the count back to the client
    });
});

router.get("/totalsales", async (req, res) => {
    // Calculate total sales from products
    const productSalesQuery = `
        SELECT SUM(p.price * bp.quantity) AS totalProductSales
        FROM product p
        JOIN product_booking bp ON p.id = bp.product_id;
    `;

    // Calculate total sales from items booked
    const itemSalesQuery = `
        SELECT SUM(i.hourlyrate) AS totalItemSales
        FROM item i
        JOIN booking_normal b ON i.id = b.service_id;
    `;

    try {
        // Execute product sales query
        const [productSalesResults] = await req.pool.promise().query(productSalesQuery);
        // Parse the result as a float to ensure numerical addition
        const totalProductSales = parseFloat(productSalesResults[0].totalProductSales) || 0;

        // Execute item sales query
        const [itemSalesResults] = await req.pool.promise().query(itemSalesQuery);
        // Parse the result as a float to ensure numerical addition
        const totalItemSales = parseFloat(itemSalesResults[0].totalItemSales) || 0;

        // Calculate total sales by adding the two floats
        const totalSales = totalProductSales + totalItemSales;

        res.json({ totalSales, totalItemSales, totalProductSales }); // Send the total sales back to the client
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error calculating total sales', error });
    }
});
router.get("/bookingStats", async (req, res) => {
    const totalBookingsQuery = `
        SELECT COUNT(*) AS totalBookings
        FROM booking_normal;
    `;

    const bookingsByCategoryQuery = `
    SELECT i.category, COUNT(bn.id) AS totalBookings
    FROM booking_normal bn
    JOIN item i ON bn.service_id = i.id
    GROUP BY i.category;
`;

    try {
        // Execute both queries
        const [[{ totalBookings }]] = await req.pool.promise().query(totalBookingsQuery);
        const [bookingsByCategory] = await req.pool.promise().query(bookingsByCategoryQuery);

        // Return both the total bookings and the bookings by category to the client
        res.json({ totalBookings, bookingsByCategory });
    } catch (error) {
        console.error('Error fetching booking statistics:', error);
        res.status(500).json({ message: 'Error fetching booking statistics', error });
    }
});
router.get("/OngoingbookingStats", async (req, res) => {
    const totalBookingsQuery = `
        SELECT COUNT(*) AS totalBookings
        FROM booking_normal
        WHERE status IN ('Accepted', 'In-progress','Pending');
    `;

    const bookingsByCategoryQuery = `
    SELECT i.category, COUNT(bn.id) AS totalBookings
    FROM booking_normal bn
    JOIN item i ON bn.service_id = i.id
    WHERE bn.status IN ('Accepted', 'In-progress','Pending') 
    GROUP BY i.category;
`;

    try {
        // Execute both queries
        const [[{ totalBookings }]] = await req.pool.promise().query(totalBookingsQuery);
        const [bookingsByCategory] = await req.pool.promise().query(bookingsByCategoryQuery);

        // Return both the total bookings and the bookings by category to the client
        res.json({ totalBookings, bookingsByCategory });
    } catch (error) {
        console.error('Error fetching booking statistics:', error);
        res.status(500).json({ message: 'Error fetching booking statistics', error });
    }
});
router.get("/completedBookingsCount", async (req, res) => {
    const query = `
        SELECT COUNT(*) AS completedBookingsCount
        FROM booking_normal
        WHERE status = 'Completed';
    `;

    try {
        const [[completedBookingsCount]] = await req.pool.promise().query(query);
        res.json(completedBookingsCount);
    } catch (error) {
        console.error('Error fetching completed bookings count:', error);
        res.status(500).json({ message: 'Error fetching completed bookings count', error });
    }
});
router.get("/bookingsOverTime", async (req, res) => {
    const bookingsOverTimeQuery = `
        SELECT DATE_FORMAT(STR_TO_DATE(date, '%e/%c/%Y'), '%Y-%m-%d') AS day, COUNT(*) AS totalBookings
        FROM booking_normal
        WHERE date IS NOT NULL AND date != '0000-00-00'
        GROUP BY day
        ORDER BY day ASC;
    `;

    try {
        const [bookingsOverTime] = await req.pool.promise().query(bookingsOverTimeQuery);
        res.json(bookingsOverTime);
    } catch (error) {
        console.error('Error fetching bookings over time:', error);
        res.status(500).json({ message: 'Error fetching bookings over time', error });
    }
});


router.get("/bookingsByCategoryAndStatus", async (req, res) => {
    const bookingsQuery = `
        SELECT i.category AS category, bn.status, COUNT(*) AS totalBookings
        FROM booking_normal bn
        JOIN item i ON bn.service_id = i.id
        GROUP BY i.category, bn.status
        ORDER BY i.category, bn.status;
    `;

    try {
        const [bookings] = await req.pool.promise().query(bookingsQuery);
        res.json(bookings);
    } catch (error) {
        console.error('Error fetching bookings by category and status:', error);
        res.status(500).json({ message: 'Error fetching bookings by category and status', error });
    }
});




module.exports = router;