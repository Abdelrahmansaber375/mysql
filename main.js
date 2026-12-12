//Coding Questions
// 1




// 1. Entities and Attributes
// 1. Musician

// MusicianID (PK)

// Name

// Street

// City

// Phone

// 2. Instrument

// InstrumentName (PK)

// MusicalKey

// 3. Album

// AlbumID (PK)

// Title (Unique)

// CopyrightDate

// 4. Song

// SongTitle (PK)

// Author

// 2. Relationships
// Relationship

// Cardinality

// Musician-Instrument

// M:N

// Album - Song

// 1:N

// Musician - Song

// M:N

// Musician-Album (Producer)

// 1:N


// SQL)
// CREATE TABLE Musician (
//     MusicianID INT PRIMARY KEY,
//     Name VARCHAR(100),
//     Street VARCHAR(100),
//     City VARCHAR(100),
//     Phone VARCHAR(20)
// );

// CREATE TABLE Instrument (
//     InstrumentName VARCHAR(100) PRIMARY KEY,
//     MusicalKey VARCHAR(30)
// );

// CREATE TABLE Album (
//     AlbumID INT PRIMARY KEY,
//     Title VARCHAR(150) UNIQUE,
//     CopyrightDate DATE,
//     ProducerID INT NOT NULL,
//     FOREIGN KEY (ProducerID)
//         REFERENCES Musician(MusicianID)
// );

// CREATE TABLE Song (
//     SongTitle VARCHAR(150) PRIMARY KEY,
//     Author VARCHAR(100),
//     AlbumID INT,
//     FOREIGN KEY (AlbumID)
//         REFERENCES Album(AlbumID)
// );

// CREATE TABLE Musician_Instrument (
//     MusicianID INT,
//     InstrumentName VARCHAR(100),
//     PRIMARY KEY (MusicianID, InstrumentName),
//     FOREIGN KEY (MusicianID)
//         REFERENCES Musician(MusicianID),
//     FOREIGN KEY (InstrumentName)
//         REFERENCES Instrument(InstrumentName)
// );

// CREATE TABLE Musician_Song (
//     MusicianID INT,
//     SongTitle VARCHAR(150),
//     PRIMARY KEY (MusicianID, SongTitle),
//     FOREIGN KEY (MusicianID)
//         REFERENCES Musician(MusicianID),
//     FOREIGN KEY (SongTitle)
//         REFERENCES Song(SongTitle)
// );

// 2)

// CREATE TABLE User (
//     id INT PRIMARY KEY,
//     firstName VARCHAR(100),
//     lastName VARCHAR(100),
//     email VARCHAR(150) UNIQUE,
//     role VARCHAR(50),
//     password VARCHAR(255)
// );

// CREATE TABLE Product (
//     id INT PRIMARY KEY,
//     name VARCHAR(150),
//     stock INT,
//     price DECIMAL(10,2),
//     isDeleted BOOLEAN,
//     user_id INT,
//     FOREIGN KEY (user_id)
//         REFERENCES User(id)
// );

// CREATE TABLE UserPhone (
//     user_id INT,
//     phone VARCHAR(20),
//     PRIMARY KEY (user_id, phone),
//     FOREIGN KEY (user_id)
//         REFERENCES User(id)
// );
// 3

// CREATE DATABASE RetailStore;
// USE RetailStore;

// CREATE TABLE Suppliers (
//     SupplierID INT PRIMARY KEY AUTO_INCREMENT,
//     SupplierName TEXT,
//     ContactNumber TEXT
// );

// CREATE TABLE Products (
//     ProductID INT PRIMARY KEY AUTO_INCREMENT,
//     ProductName TEXT,
//     Price DECIMAL(10,2),
//     StockQuantity INT,
//     SupplierID INT,
//     FOREIGN KEY (SupplierID)
//     REFERENCES Suppliers(SupplierID)
// );

// CREATE TABLE Sales (
//     SaleID INT PRIMARY KEY AUTO_INCREMENT,
//     ProductID INT,
//     QuantitySold INT,
//     SaleDate DATE,
//     FOREIGN KEY (ProductID)
//     REFERENCES Products(ProductID)
// );
// 4)
// 1)

// const mysql = require('mysql2/promise');

// // Create connection pool
// const pool = mysql.createPool({
//     host: 'localhost',
//     user: 'root',
//     password: 'your_password',
//     waitForConnections: true,
//     connectionLimit: 10
// });

// async function createDatabase() {

//     // Create database
//     await pool.query(
//         'CREATE DATABASE IF NOT EXISTS RetailStore'
//     );

//     // Select database
//     await pool.query('USE RetailStore');

//     // Create Suppliers table
//     await pool.query(`
//         CREATE TABLE IF NOT EXISTS Suppliers (
//             SupplierID INT PRIMARY KEY AUTO_INCREMENT,
//             SupplierName TEXT,
//             ContactNumber TEXT
//         )
//     `);

//     // Create Products table
//     await pool.query(`
//         CREATE TABLE IF NOT EXISTS Products (
//             ProductID INT PRIMARY KEY AUTO_INCREMENT,
//             ProductName TEXT,
//             Price DECIMAL(10,2),
//             StockQuantity INT,
//             SupplierID INT,
//             FOREIGN KEY (SupplierID)
//             REFERENCES Suppliers(SupplierID)
//         )
//     `);

//     // Create Sales table
//     await pool.query(`
//         CREATE TABLE IF NOT EXISTS Sales (
//             SaleID INT PRIMARY KEY AUTO_INCREMENT,
//             ProductID INT,
//             QuantitySold INT,
//             SaleDate DATE,
//             FOREIGN KEY (ProductID)
//             REFERENCES Products(ProductID)
//         )
//     `);

//     console.log('Database and tables created successfully');
// }

// createDatabase();

// 2)

// Create Product
// app.post('/api/products', async (req, res) => {
//     try {
//         const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//         const [result] = await pool.query(
//             `INSERT INTO Products
//             (ProductName, Price, StockQuantity, SupplierID)
//             VALUES (?, ?, ?, ?)`,
//             [ProductName, Price, StockQuantity, SupplierID]
//         );

//         res.status(201).json({
//             message: 'Product created successfully',
//             ProductID: result.insertId
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Retrieve All Products
// app.get('/api/products', async (req, res) => {
//     try {
//         const [rows] = await pool.query(
//             'SELECT * FROM Products'
//         );

//         res.json(rows);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Retrieve Product By ID
// app.get('/api/products/:id', async (req, res) => {
//     try {
//         const [rows] = await pool.query(
//             'SELECT * FROM Products WHERE ProductID = ?',
//             [req.params.id]
//         );

//         res.json(rows);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Update Product
// app.put('/api/products/:id', async (req, res) => {
//     try {
//         const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//         await pool.query(
//             `UPDATE Products
//             SET ProductName = ?,
//                 Price = ?,
//                 StockQuantity = ?,
//                 SupplierID = ?
//             WHERE ProductID = ?`,
//             [ProductName, Price, StockQuantity, SupplierID, req.params.id]
//         );

//         res.json({ message: 'Product updated successfully' });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Delete Product
// app.delete('/api/products/:id', async (req, res) => {
//     try {
//         await pool.query(
//             'DELETE FROM Products WHERE ProductID = ?',
//             [req.params.id]
//         );

//         res.json({ message: 'Product deleted successfully' });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

// 3)

// Create Supplier
// app.post('/api/suppliers', async (req, res) => {
//     try {
//         const { SupplierName, ContactNumber } = req.body;

//         const [result] = await pool.query(
//             `INSERT INTO Suppliers
//             (SupplierName, ContactNumber)
//             VALUES (?, ?)`,
//             [SupplierName, ContactNumber]
//         );

//         res.status(201).json({
//             message: 'Supplier created successfully',
//             SupplierID: result.insertId
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Retrieve All Suppliers
// app.get('/api/suppliers', async (req, res) => {
//     try {
//         const [rows] = await pool.query(
//             'SELECT * FROM Suppliers'
//         );

//         res.json(rows);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Update Supplier
// app.put('/api/suppliers/:id', async (req, res) => {
//     try {
//         const { SupplierName, ContactNumber } = req.body;

//         await pool.query(
//             `UPDATE Suppliers
//             SET SupplierName = ?,
//                 ContactNumber = ?
//             WHERE SupplierID = ?`,
//             [SupplierName, ContactNumber, req.params.id]
//         );

//         res.json({
//             message: 'Supplier updated successfully'
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Delete Supplier
// app.delete('/api/suppliers/:id', async (req, res) => {
//     try {
//         await pool.query(
//             'DELETE FROM Suppliers WHERE SupplierID = ?',
//             [req.params.id]
//         );

//         res.json({
//             message: 'Supplier deleted successfully'
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

// 4)

// Record a Sale
// app.post('/api/sales', async (req, res) => {
//     try {
//         const { ProductID, QuantitySold, SaleDate } = req.body;

//         const [result] = await pool.query(
//             `INSERT INTO Sales
//             (ProductID, QuantitySold, SaleDate)
//             VALUES (?, ?, ?)`,
//             [ProductID, QuantitySold, SaleDate]
//         );

//         res.status(201).json({
//             message: 'Sale recorded successfully',
//             SaleID: result.insertId
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Retrieve All Sales
// app.get('/api/sales', async (req, res) => {
//     try {
//         const [rows] = await pool.query(
//             'SELECT * FROM Sales'
//         );

//         res.json(rows);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // Retrieve Sales For A Specific Product
// app.get('/api/sales/product/:id', async (req, res) => {
//     try {
//         const [rows] = await pool.query(
//             'SELECT * FROM Sales WHERE ProductID = ?',
//             [req.params.id]
//         );

//         res.json(rows);

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

// 5)

// // 1. Add Category Column
// app.post('/api/products/add-category', async (req, res) => {
//     try {
//         await pool.query(
//             'ALTER TABLE Products ADD COLUMN Category VARCHAR(100)'
//         );

//         res.json({
//             message: 'Category column added successfully'
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // 2. Remove Category Column
// app.delete('/api/products/remove-category', async (req, res) => {
//     try {
//         await pool.query(
//             'ALTER TABLE Products DROP COLUMN Category'
//         );

//         res.json({
//             message: 'Category column removed successfully'
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // 3. Change ContactNumber to VARCHAR(15)
// app.patch('/api/suppliers/change-contact-number', async (req, res) => {
//     try {
//         await pool.query(
//             'ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)'
//         );

//         res.json({
//             message: 'ContactNumber changed successfully'
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// // 4. Add NOT NULL Constraint to ProductName
// app.patch('/api/products/product-name-not-null', async (req, res) => {
//     try {
//         await pool.query(
//             'ALTER TABLE Products MODIFY ProductName TEXT NOT NULL'
//         );

//         res.json({
//             message: 'ProductName is now NOT NULL'
//         });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

// 6)

// app.post('/api/initialize-data', async (req, res) => {
//     try {

//         // Insert Supplier
//         const [supplier] = await pool.query(
//             `INSERT INTO Suppliers
//             (SupplierName, ContactNumber)
//             VALUES (?, ?)`,
//             ['FreshFoods', '01001234567']
//         );

//         const supplierID = supplier.insertId;


//         // Insert Milk
//         const [milk] = await pool.query(
//             `INSERT INTO Products
//             (ProductName, Price, StockQuantity, SupplierID)
//             VALUES (?, ?, ?, ?)`,
//             ['Milk', 15.00, 50, supplierID]
//         );


//         // Insert Bread
//         await pool.query(
//             `INSERT INTO Products
//             (ProductName, Price, StockQuantity, SupplierID)
//             VALUES (?, ?, ?, ?)`,
//             ['Bread', 10.00, 30, supplierID]
//         );


//         // Insert Eggs
//         await pool.query(
//             `INSERT INTO Products
//             (ProductName, Price, StockQuantity, SupplierID)
//             VALUES (?, ?, ?, ?)`,
//             ['Eggs', 20.00, 40, supplierID]
//         );


//         // Insert Sale for Milk
//         await pool.query(
//             `INSERT INTO Sales
//             (ProductID, QuantitySold, SaleDate)
//             VALUES (?, ?, ?)`,
//             [milk.insertId, 2, '2025-05-20']
//         );


//         res.status(201).json({
//             message: 'Data inserted successfully'
//         });

//     } catch (error) {
//         res.status(500).json({
//             error: error.message
//         });
//     }
// });

// 7)

// app.put('/api/products/update-bread-price', async (req, res) => {
//     try {
//         await pool.query(
//             'UPDATE Products SET Price = ? WHERE ProductName = ?',
//             [25.00, 'Bread']
//         );

//         res.json({
//             message: 'Bread price updated to 25.00 successfully'
//         });

//     } catch (error) {
//         res.status(500).json({
//             error: error.message
//         });
//     }
// });

// 8)

// app.delete('/api/products/delete-eggs', async (req, res) => {
//     try {
//         await pool.query(
//             'DELETE FROM Products WHERE ProductName = ?',
//             ['Eggs']
//         );

//         res.json({
//             message: 'Eggs deleted successfully'
//         });

//     } catch (error) {
//         res.status(500).json({
//             error: error.message
//         });
//     }
// });

// 9)

// app.get('/api/reports/total-sold', async (req, res) => {
//     try {
//         const [rows] = await pool.query(`
//             SELECT
//                 Products.ProductName,
//                 SUM(Sales.QuantitySold) AS TotalQuantitySold
//             FROM Products
//             INNER JOIN Sales
//             ON Products.ProductID = Sales.ProductID
//             GROUP BY Products.ProductID, Products.ProductName
//         `);

//         res.json(rows);

//     } catch (error) {
//         res.status(500).json({
//             error: error.message
//         });
//     }
// });

// 10)
// app.get('/api/reports/highest-stock', async (req, res) => {
//   try {
//     const [rows] = await pool.query(`
//       SELECT *
//       FROM Products
//       ORDER BY StockQuantity DESC
//       LIMIT 1
//     `);

//     res.json(rows);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });
// 11)
// app.get('/suppliers', (req, res) => {
//     const sql = "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'";

//     db.query(sql, (err, result) => {
//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json(result);
//     });
// });
// // 12)
// app.get('/products/unsold', (req, res) => {
//     const sql = `
//         SELECT *
//         FROM Products
//         WHERE ProductID NOT IN (
//             SELECT ProductID FROM Sales
//         )
//     `;

//     db.query(sql, (err, result) => {
//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json(result);
//     });
// });
// // 13)
// app.get('/sales/report', (req, res) => {
//     const sql = `
//         SELECT 
//             Products.ProductName,
//             Sales.Quantity,
//             Sales.SaleDate
//         FROM Sales
//         INNER JOIN Products
//         ON Sales.ProductID = Products.ProductID
//     `;

//     db.query(sql, (err, result) => {
//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.json(result);
//     });
// });
// // 14)
// CREATE USER 'store_manager'@'localhost'
// IDENTIFIED BY 'StrongPassword123!';

// GRANT SELECT, INSERT, UPDATE
// ON store_db.*
// TO 'store_manager'@'localhost';
// // 15)
// REVOKE UPDATE
// ON store_db.*
// FROM 'store_manager'@'localhost';
// // 16
// GRANT DELETE
// ON store_db.Sales
// TO 'store_manager'@'localhost';



