
-- 1. Temel Listeleme
-- Stok miktarı 20'den az olan ürünlerin adını ve stok
-- miktarını, stok miktarına göre azalan sırada listeleme.
-- Kullanılanlar: SELECT, WHERE, ORDER BY

SELECT ProductName, Stock
FROM Products
WHERE Stock < 20
ORDER BY Stock DESC;


-- 2. Veri Birleştirme (JOIN)
-- Müşterilerin adını, şehrini, sipariş tarihini
-- ve toplam sipariş tutarını listeleme.
-- Kullanılanlar: INNER JOIN

SELECT
    c.FullName,
    c.City,
    o.OrderDate,
    o.TotalAmount
FROM Customers c
INNER JOIN Orders o
    ON c.CustomerID = o.CustomerID;


-- 3. Çoklu Birleştirme ve Detay Raporu
-- Ahmet Yılmaz isimli müşterinin satın aldığı ürünlerin
-- isimlerini, fiyatlarını ve kategorilerini listeleme.
-- Kullanılanlar: INNER JOIN, WHERE

SELECT
    p.ProductName,
    p.Price,
    cat.CategoryName
FROM Customers c
INNER JOIN Orders o
    ON c.CustomerID = o.CustomerID
INNER JOIN OrderDetails od
    ON o.OrderID = od.OrderID
INNER JOIN Products p
    ON od.ProductID = p.ProductID
INNER JOIN Categories cat
    ON p.CategoryID = cat.CategoryID
WHERE c.FullName = 'Ahmet Yılmaz';


-- 4. Gruplama ve Aggregate Fonksiyonlar
-- Her kategoride bulunan toplam ürün çeşidi sayısını
-- listeleme. Ürünü olmayan kategoriler de dahil edilir.
-- Kullanılanlar: GROUP BY, COUNT(), LEFT JOIN

SELECT
    c.CategoryName,
    COUNT(p.ProductID) AS ProductCount
FROM Categories c
LEFT JOIN Products p
    ON c.CategoryID = p.CategoryID
GROUP BY c.CategoryID, c.CategoryName;


-- 5. Ciro Analizi
-- Her müşterinin şirkete kazandırdığı toplam ciroyu
-- hesaplama ve en yüksekten en düşüğe sıralama.
-- Sipariş vermeyen müşterilerin cirosu 0 gösterilir.
-- Kullanılanlar: SUM(), GROUP BY, ORDER BY, LEFT JOIN

SELECT
    c.FullName,
    ISNULL(SUM(o.TotalAmount), 0) AS TotalRevenue
FROM Customers c
LEFT JOIN Orders o
    ON c.CustomerID = o.CustomerID
GROUP BY c.CustomerID, c.FullName
ORDER BY TotalRevenue DESC;


-- 6. Zaman Analizi
-- Bugünün tarihine göre her siparişin üzerinden
-- kaç gün geçtiğini hesaplama.
-- Kullanılanlar: DATEDIFF(), GETDATE()

SELECT
    OrderID,
    OrderDate,
    DATEDIFF(DAY, OrderDate, GETDATE()) AS DaysPassed
FROM Orders;



-- 1. View (Görünüm) Oluşturma
-- Müşteri adı, sipariş tarihi, ürün adı ve satın alınan
-- ürün adedini tek bir görünüm üzerinden listeleme.
-- Kullanılanlar: CREATE VIEW, INNER JOIN

CREATE VIEW dbo.vw_SiparisOzet AS
SELECT
    c.FullName AS MusteriAdi,
    o.OrderDate AS SiparisTarihi,
    p.ProductName AS UrunAdi,
    od.Quantity AS Adet
FROM Customers c
INNER JOIN Orders o
    ON c.CustomerID = o.CustomerID
INNER JOIN OrderDetails od
    ON o.OrderID = od.OrderID
INNER JOIN Products p
    ON od.ProductID = p.ProductID;

-- Oluşturulan View üzerinden sipariş bilgilerini listeleme.

SELECT * FROM dbo.vw_SiparisOzet;


-- Docker Linux ortamında veri tabanı yedeğinin alınması.

BACKUP DATABASE NovaStoreDB
TO DISK = '/var/opt/mssql/data/NovaStoreDB.bak';
