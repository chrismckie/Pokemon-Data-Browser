CREATE DATABASE IF NOT EXISTS DataBrowser;
USE DataBrowser;

CREATE TABLE `pokemon` (
  `id` int(11) PRIMARY KEY,
  `name` varchar(50) NOT NULL,
  `dualType` tinyint(1) NOT NULL,
  `type1` varchar(15) NOT NULL,
  `type2` varchar(15) NOT NULL,
  `lv` int(11) NOT NULL,
  `ability` varchar(50) NOT NULL,
  `nature` varchar(15) NOT NULL,
  `attack1` varchar(50) NOT NULL,
  `attack2` varchar(50) NOT NULL,
  `attack3` varchar(50) NOT NULL,
  `attack4` varchar(50) NOT NULL,
  `img` varchar(100) NOT NULL,
  `hp` int(11) NOT NULL,
  `attack` int(11) NOT NULL,
  `defense` int(11) NOT NULL,
  `specialAttack` int(11) NOT NULL,
  `specialDefense` int(11) NOT NULL,
  `speed` int(11) NOT NULL
);
