FROM mysql:latest

# Initialize database with SQL schema and sample data
COPY ./init.sql /docker-entrypoint-initdb.d/
