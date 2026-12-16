SELECT name, COUNT(*) AS total
FROM users
GROUP BY name
ORDER BY total DESC;
