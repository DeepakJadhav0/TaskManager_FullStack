CREATE Database todo;

use todo;

CREATE TABLE task(
	id INT AUTO_INCREMENT PRIMARY KEY,
    task VARCHAR(50) NOT NULL UNIQUE,
    time timestamp default CURRENT_TIMESTAMP
);

SELECT * FROM task;

INSERT INTO task(task)
VALUE("Drink Water");