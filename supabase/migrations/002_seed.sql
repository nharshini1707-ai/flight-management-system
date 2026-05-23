insert into flights
(
  flight_no,
  origin,
  destination,
  departs_at,
  arrives_at,
  aircraft_type,
  status,
  base_price
)
values

('AI101','Chennai','Delhi','2026-06-01 06:00','2026-06-01 08:30','Airbus A320','scheduled',5500),

('AI102','Delhi','Chennai','2026-06-01 10:00','2026-06-01 12:30','Airbus A320','scheduled',5400),

('6E201','Chennai','Mumbai','2026-06-02 07:00','2026-06-02 09:00','Boeing 737','scheduled',6200),

('6E202','Mumbai','Chennai','2026-06-02 11:00','2026-06-02 13:00','Boeing 737','scheduled',6100),

('SG301','Bangalore','Hyderabad','2026-06-03 09:00','2026-06-03 10:30','ATR 72','scheduled',3500),

('SG302','Hyderabad','Bangalore','2026-06-03 12:00','2026-06-03 13:30','ATR 72','scheduled',3400),

('UK401','Delhi','Mumbai','2026-06-04 15:00','2026-06-04 17:00','Airbus A321','scheduled',7000),

('UK402','Mumbai','Delhi','2026-06-04 19:00','2026-06-04 21:00','Airbus A321','scheduled',7100);

insert into seats
(
  flight_id,
  seat_number,
  class,
  is_available,
  extra_fee
)
values

(1,'1A','first',true,2500),
(1,'1B','first',true,2500),
(1,'2A','business',true,1500),
(1,'2B','business',true,1500),
(1,'3A','economy',true,0),
(1,'3B','economy',true,0),
(1,'4A','economy',true,0),
(1,'4B','economy',true,0),

(2,'1A','first',true,2500),
(2,'1B','first',true,2500),
(2,'2A','business',true,1500),
(2,'2B','business',true,1500),
(2,'3A','economy',true,0),
(2,'3B','economy',true,0),

(3,'1A','first',true,2500),
(3,'1B','first',true,2500),
(3,'2A','business',true,1500),
(3,'2B','business',true,1500),
(3,'3A','economy',true,0),
(3,'3B','economy',true,0),

(4,'1A','first',true,2500),
(4,'1B','first',true,2500),
(4,'2A','business',true,1500),
(4,'2B','business',true,1500),
(4,'3A','economy',true,0),
(4,'3B','economy',true,0),

(5,'1A','first',true,2500),
(5,'1B','first',true,2500),
(5,'2A','business',true,1500),
(5,'2B','business',true,1500),
(5,'3A','economy',true,0),
(5,'3B','economy',true,0),

(6,'1A','first',true,2500),
(6,'1B','first',true,2500),
(6,'2A','business',true,1500),
(6,'2B','business',true,1500),
(6,'3A','economy',true,0),
(6,'3B','economy',true,0),

(7,'1A','first',true,2500),
(7,'1B','first',true,2500),
(7,'2A','business',true,1500),
(7,'2B','business',true,1500),
(7,'3A','economy',true,0),
(7,'3B','economy',true,0),

(8,'1A','first',true,2500),
(8,'1B','first',true,2500),
(8,'2A','business',true,1500),
(8,'2B','business',true,1500),
(8,'3A','economy',true,0),
(8,'3B','economy',true,0);