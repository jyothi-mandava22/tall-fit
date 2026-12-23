CREATE DATABASE IF NOT EXISTS tall_fit;
USE tall_fit;

CREATE TABLE brands (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    website_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id CHAR(36) PRIMARY KEY,
    brand_id CHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    style ENUM(
        'STRAIGHT',
        'WIDE_LEG',
        'SKINNY',
        'SLIM_FIT',
        'BOOTCUT',
        'FLARED',
        'MOM',
        'BOYFRIEND',
        'CARGO'
    ) NOT NULL,
    product_url VARCHAR(500),
    length_label VARCHAR(100),
    total_length_cm DOUBLE,
    total_length_original_label VARCHAR(100),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_products_brand
        FOREIGN KEY (brand_id)
        REFERENCES brands(id)
        ON DELETE RESTRICT,

    INDEX idx_products_brand (brand_id),
    INDEX idx_products_style (style),
    INDEX idx_products_active (is_active)
);

CREATE TABLE product_sizes (
    id CHAR(36) PRIMARY KEY,
    product_id CHAR(36) NOT NULL,
    size_label VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_product_sizes_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_product_size (product_id, size_label)
);

CREATE TABLE measurement_sets (
    id CHAR(36) PRIMARY KEY,
    product_size_id CHAR(36) NOT NULL UNIQUE,
    inseam_cm DOUBLE,
    waist_cm DOUBLE,
    rise_cm DOUBLE,
    inseam_original_label VARCHAR(100),
    waist_original_label VARCHAR(100),
    rise_original_label VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_measurement_sets_size
        FOREIGN KEY (product_size_id)
        REFERENCES product_sizes(id)
        ON DELETE CASCADE
);

CREATE TABLE measurement_provenance (
    id CHAR(36) PRIMARY KEY,
    measurement_set_id CHAR(36) NOT NULL,
    dimension ENUM('INSEAM', 'WAIST', 'RISE') NOT NULL,
    source_type ENUM('SOURCE_LINKED', 'SYNTHETIC') NOT NULL,
    source_name VARCHAR(255),
    source_url VARCHAR(500),
    collected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_measurement_provenance_set
        FOREIGN KEY (measurement_set_id)
        REFERENCES measurement_sets(id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_measurement_dimension (
        measurement_set_id,
        dimension
    )
);

CREATE TABLE product_measurement_provenance (
    id CHAR(36) PRIMARY KEY,
    product_id CHAR(36) NOT NULL,
    source_type ENUM('SOURCE_LINKED', 'SYNTHETIC') NOT NULL,
    source_name VARCHAR(255),
    source_url VARCHAR(500),
    collected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_product_provenance_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_product_provenance (
        product_id,
        source_type,
        source_url
    )
);