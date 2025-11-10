-- Use these statements to insert data into the database if needed

CREATE TABLE pokemon (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    dualType BOOLEAN,
    type1 VARCHAR(15),
    type2 VARCHAR(15),
    lv INT,
    ability VARCHAR(255),
    nature VARCHAR(50),
    attack1 VARCHAR(15),
    attack2 VARCHAR(15),
    attack3 VARCHAR(15),
    attack4 VARCHAR(15),
    img VARCHAR(255),
    hp INT,
    attack INT,
    defense INT,
    specialAttack INT,
    specialDefense INT,
    speed INT
);

INSERT INTO pokemon (
    id, name, dualType, type1, type2, lv, ability, nature, 
    attack1, attack2, attack3, attack4, img, 
    hp, attack, defense, specialAttack, specialDefense, speed
) VALUES
(0, 'Pikachu', FALSE, 'electric', '', 25, 'Lightning Rod', 'adamant', 
 'Thunderbolt', 'Double Team', 'Body Slam', 'Iron Tail', './images/025.png',
 35, 55, 40, 50, 50, 90),
(1, 'Charmander', FALSE, 'fire', '', 10, 'Blaze', 'timid', 
 'Weather Ball', 'Fire Blast', 'Overheat', 'Sleep Talk', './images/004.png',
 39, 52, 43, 60, 50, 65),
(2, 'Suicune', FALSE, 'water', '', 60, 'Pressure', 'bold', 
 'Calm Mind', 'Scald', 'Rest', 'Sleep Talk', './images/245.png',
 100, 75, 115, 90, 115, 85),
(3, 'Latios', TRUE, 'dragon', 'psychic', 40, 'Levitate', 'timid', 
 'Draco Meteor', 'Luster Purge', 'Surf', 'Flip Turn', './images/381.png',
 80, 90, 80, 130, 110, 110),
(4, 'Lucario', TRUE, 'fighting', 'steel', 35, 'Inner Focus', 'jolly', 
 'Swords Dance', 'Close Combat', 'Meteor Mash', 'Extreme Speed', './images/448.png',
 70, 110, 70, 115, 70, 90);