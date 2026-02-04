/*
CREATE DATABASE InternetscopyDB;
GO

USE InternetscopyDB;
GO

CREATE TABLE ResearchData (
    id INT PRIMARY KEY IDENTITY(1,1),
    category_name NVARCHAR(255) NOT NULL,
    research_year INT NOT NULL,
    effort_level FLOAT,      -- Bubble ölçüsü üçün (məs: 1-15 arası)
    strategic_value FLOAT    -- Rəng üçün (0-1 arası)
);
GO


INSERT INTO ResearchData (category_name, research_year, effort_level, strategic_value) VALUES
('Information Retrieval', 1992, 5.0, 0.25),
('Software Engineering & Systems', 1992, 7.5, 0.30),
('Information Retrieval', 1996, 8.2, 0.45),
('Data Mining', 1996, 6.0, 0.55),


('Knowledge Discovery', 2001, 9.0, 0.75),
('Decision Support Systems (DSS)', 2001, 7.0, 0.50),
('Web Data Semantics', 2002, 11.0, 0.85),
('Business Intelligence', 2003, 10.5, 0.70),
('Folksonomy', 2004, 12.0, 0.65),
('Human–Computer Interaction', 2004, 8.5, 0.55),
('Information Retrieval', 2005, 14.5, 0.90),
('eGovernment at W3C', 2005, 6.5, 0.80),


('Smart Government', 2006, 9.5, 0.75),
('Network Science', 2007, 13.0, 0.85),
('Network Telemetry', 2007, 7.0, 0.40),
('Internet Tomography', 2008, 6.0, 0.35),
('Business Process Management', 2008, 11.0, 0.70),
('Digital Innovation', 2009, 12.5, 0.90),
('eGovernment 2.0', 2009, 10.0, 0.85),
('Web Observatory', 2010, 11.5, 0.75),
('Computational Intelligence', 2010, 13.0, 0.80),
('Enterprise Architecture', 2010, 8.5, 0.60),


('Smart Governance', 2011, 14.0, 0.95),
('Systems Science and Complexity', 2011, 12.0, 0.75),
('Smart Government', 2012, 15.0, 0.98),
('Software Engineering & Systems', 2012, 11.0, 0.65),
('Data Mining', 2013, 13.5, 0.85),
('Network Science', 2013, 14.0, 0.90),
('Digital Innovation', 2013, 13.0, 0.95),
('Human–Computer Interaction', 2013, 11.0, 0.70);
*/


select* from ResearchData;
