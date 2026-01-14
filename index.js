// PART3:

const mysql = require("mysql2");
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "store_db"
});
connection.connect();

// 1.
    CREATE TABLE Suppliers (
    SupplierID INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName VARCHAR(255),
    ContactNumber VARCHAR(50)
    );

// 2.
    CREATE TABLE Products (
    ProductID INT AUTO_INCREMENT PRIMARY KEY,
    ProductName VARCHAR(255),
    Price DECIMAL(10,2),
    StockQuantity INT,
    SupplierID INT,
    FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
    );

// 3.
    CREATE TABLE Sales (
    SaleID INT AUTO_INCREMENT PRIMARY KEY,
    ProductID INT,
    QuantitySold INT,
    SaleDate DATE,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
    );

    
// PART4:

// 1.
    CREATE TABLE Suppliers (
    SupplierID INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName VARCHAR(100) NOT NULL,
    ContactNumber VARCHAR(20)
    );

    CREATE TABLE Products (
    ProductID INT AUTO_INCREMENT PRIMARY KEY,
    ProductName VARCHAR(100),
    Price DECIMAL(10,2),
    StockQuantity INT,
    SupplierID INT,
    FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
    );

    CREATE TABLE Sales (
    SaleID INT AUTO_INCREMENT PRIMARY KEY,
    ProductID INT,
    QuantitySold INT,
    SaleDate DATE,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
    );


// 2.
    ALTER TABLE Products
    ADD Category VARCHAR(50);

// 3.
    ALTER TABLE Products
    DROP COLUMN Category;

// 4.
    ALTER TABLE Suppliers
    MODIFY ContactNumber VARCHAR(15);

// 5.
    ALTER TABLE Products
    MODIFY ProductName VARCHAR(100) NOT NULL;

// 6.
    INSERT INTO Suppliers (SupplierName, ContactNumber)
    VALUES ('FreshFoods', '01001234567');

    INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
    VALUES
    ('Milk', 15.00, 50, (SELECT SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods')),
    ('Bread', 10.00, 30, (SELECT SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods')),
    ('Eggs', 20.00, 40, (SELECT SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods'));

    INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
    VALUES (
    (SELECT ProductID FROM Products WHERE ProductName = 'Milk'),
    2,
    '2025-05-20'
    );

// 7.
    UPDATE Products
    SET Price = 25.00
    WHERE ProductName = 'Bread';

// 8.
    DELETE FROM Products
    WHERE ProductName = 'Eggs';

// 9.   
    SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
    FROM Products p
    LEFT JOIN Sales s ON p.ProductID = s.ProductID
    GROUP BY p.ProductName;

// 10.
    SELECT ProductName, StockQuantity
    FROM Products
    ORDER BY StockQuantity DESC
    LIMIT 1;

// 11.
    SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%';

// 12.
    SELECT p.ProductName
    FROM Products p
    LEFT JOIN Sales s ON p.ProductID = s.ProductID
    WHERE s.SaleID IS NULL;

// 13.
    SELECT p.ProductName, s.SaleDate, s.QuantitySold
    FROM Sales s
    JOIN Products p ON s.ProductID = p.ProductID;

// 14.
    CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'password123';
    GRANT SELECT, INSERT, UPDATE
    ON *.*
    TO 'store_manager'@'localhost';

//15.
    REVOKE UPDATE
    ON *.*
    FROM 'store_manager'@'localhost';

//16.
    GRANT DELETE
    ON Sales
    TO 'store_manager'@'localhost';

    
    


    
    

    




    




