-- Sales database for Postgres
-- Run with: psql -U postgres -d sales -f seeds.sql
DROP TABLE IF EXISTS order_items, orders, customers;

CREATE TABLE customers (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_name text NOT NULL,
  country text NOT NULL
);

CREATE TABLE orders (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  order_date date NOT NULL,
  order_value numeric(10, 2) NOT NULL CHECK (order_value >= 0)
);

CREATE TABLE order_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id integer NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  item_name text NOT NULL,
  item_qty integer NOT NULL CHECK (item_qty > 0),
  item_value numeric(10, 2) NOT NULL
);

INSERT INTO customers (customer_name, country) VALUES
  ('Alice Johnson', 'USA'),
  ('Brian Smith', 'Canada'),
  ('Cynthia Lee', 'UK'),
  ('David Garcia', 'Australia'),
  ('Emma Martinez', 'Germany'),
  ('Farah Khan', 'UK');            -- no orders yet

INSERT INTO orders (customer_id, order_date, order_value) VALUES
  (1, '2024-11-01', 1425.00),
  (2, '2024-11-02', 735.00),
  (3, '2024-11-03', 1200.00),
  (4, '2024-11-04', 350.00),
  (5, '2024-11-05', 2000.00),
  (1, '2024-11-08', 210.00);

INSERT INTO order_items (order_id, item_name, item_qty, item_value) VALUES
  (1, 'Laptop', 1, 1200.00),
  (1, 'Wireless Mouse', 1, 50.00),
  (1, 'Laptop Bag', 1, 100.00),
  (1, 'USB-C Hub', 1, 75.00),
  (2, 'Monitor', 1, 500.00),
  (2, 'HDMI Cable', 2, 15.00),
  (2, 'Mechanical Keyboard', 1, 205.00),
  (3, 'Laptop', 1, 1100.00),
  (3, 'Wireless Mouse', 2, 50.00),
  (4, 'Webcam', 1, 120.00),
  (4, 'USB-C Hub', 2, 75.00),
  (4, 'HDMI Cable', 2, 40.00),
  (5, 'Laptop', 1, 1800.00),
  (5, 'Monitor', 1, 200.00),
  (6, 'Wireless Mouse', 3, 50.00),
  (6, 'HDMI Cable', 4, 15.00);
