-- Tall Fit Deniverse seed data generated from deniverse_jeans_collection_clean.csv
-- Uses stable UUIDs and is safe to re-run with INSERT IGNORE.
USE tall_fit;

INSERT IGNORE INTO brands (id, name, slug, website_url) VALUES
('0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'Deniverse', 'deniverse', 'https://deniverse.co');

INSERT IGNORE INTO products
(id, brand_id, name, style, product_url, length_label, total_length_cm, total_length_original_label, is_active)
VALUES
('80767bd7-8388-50c1-b54a-42b646e51d90', '0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'Sapphire Bootcut Tall Women Jeans', 'BOOTCUT', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', '45-inch total length', 114.30, '45-inch total length', TRUE);

INSERT IGNORE INTO product_measurement_provenance
(id, product_id, source_type, source_name, source_url, collected_at, notes)
VALUES
('2dc7bb64-03f9-5fc1-b287-6ee2112a8334', '80767bd7-8388-50c1-b54a-42b646e51d90', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Official page advertises total garment length; not inseam.');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('53d6c05d-b007-5322-97d5-f8d334df40d9', '80767bd7-8388-50c1-b54a-42b646e51d90', '28');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('79a4fda3-3faf-52d2-bef0-f190006b5d1e', '53d6c05d-b007-5322-97d5-f8d334df40d9', 86.36, 71.12, NULL, '34 in', '28 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('05b0f6db-3e2b-5b01-8c62-be6795ff82f1', '79a4fda3-3faf-52d2-bef0-f190006b5d1e', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('2037a5e9-45e2-5754-8436-caf03c7b3e50', '79a4fda3-3faf-52d2-bef0-f190006b5d1e', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('e924a18d-8e52-5459-a1fd-dd535953e9a5', '80767bd7-8388-50c1-b54a-42b646e51d90', '30');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('226337c4-c884-5062-b9c4-29d4456175ae', 'e924a18d-8e52-5459-a1fd-dd535953e9a5', 86.36, 76.20, NULL, '34 in', '30 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('c04a0a46-f336-53e0-b779-25b13b9c1aa9', '226337c4-c884-5062-b9c4-29d4456175ae', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('3d14225e-736e-5ccb-94b7-4bfc5a42dabb', '226337c4-c884-5062-b9c4-29d4456175ae', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('16149b85-2f8c-5b74-9f72-05617a70378a', '80767bd7-8388-50c1-b54a-42b646e51d90', '32');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('6a5524ad-4b5f-5a81-b3d2-fe19577cff79', '16149b85-2f8c-5b74-9f72-05617a70378a', 86.36, 81.28, NULL, '34 in', '32 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('10137ba6-82b8-54bc-87ba-a7c49ac17cfb', '6a5524ad-4b5f-5a81-b3d2-fe19577cff79', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('971e689f-e3c0-5648-a55b-f815272af035', '6a5524ad-4b5f-5a81-b3d2-fe19577cff79', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('59afd27d-4529-5884-965b-c420c79e990f', '80767bd7-8388-50c1-b54a-42b646e51d90', '34');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('281b56cd-f7e4-5f58-aa0e-09fcfdf87d4f', '59afd27d-4529-5884-965b-c420c79e990f', 86.36, 86.36, NULL, '34 in', '34 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('3fe23bce-98ec-584a-9d39-6f244be464ac', '281b56cd-f7e4-5f58-aa0e-09fcfdf87d4f', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('b5e06f86-2e85-582a-940f-0484569781a4', '281b56cd-f7e4-5f58-aa0e-09fcfdf87d4f', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('a59c74ac-0fdf-5b4e-964f-a571313f90b7', '80767bd7-8388-50c1-b54a-42b646e51d90', '36');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('98daa44f-7f43-5ae4-891b-22cb968d7a61', 'a59c74ac-0fdf-5b4e-964f-a571313f90b7', 86.36, 91.44, NULL, '34 in', '36 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('60ccf3b8-b879-5bef-baa1-125cc83068c4', '98daa44f-7f43-5ae4-891b-22cb968d7a61', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('47b6e8c0-b5ed-5c5f-a9ab-117465f5b98a', '98daa44f-7f43-5ae4-891b-22cb968d7a61', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('15add24d-c168-58d7-8bb6-b838b3c50a5d', '80767bd7-8388-50c1-b54a-42b646e51d90', '38');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('f01f16dc-3e4d-5500-bcdb-ae993ead9f26', '15add24d-c168-58d7-8bb6-b838b3c50a5d', 86.36, 96.52, NULL, '34 in', '38 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('5db30ebf-99a6-5318-a830-b802646c70f3', 'f01f16dc-3e4d-5500-bcdb-ae993ead9f26', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('a04dd05b-92c7-5591-a45a-ce36036cb4b7', 'f01f16dc-3e4d-5500-bcdb-ae993ead9f26', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/sapphire-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO products
(id, brand_id, name, style, product_url, length_label, total_length_cm, total_length_original_label, is_active)
VALUES
('a010f60c-d533-51e6-ab25-e0521a75a8da', '0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'Skyline Bootcut Tall Women Jeans', 'BOOTCUT', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', '45-inch total length', 114.30, '45-inch total length', TRUE);

INSERT IGNORE INTO product_measurement_provenance
(id, product_id, source_type, source_name, source_url, collected_at, notes)
VALUES
('3d3f85e0-3ed9-5535-9ac9-49bdf8da3c4d', 'a010f60c-d533-51e6-ab25-e0521a75a8da', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Official page advertises total garment length; not inseam.');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('a54f744d-2ef4-5ea7-8182-e5960dada185', 'a010f60c-d533-51e6-ab25-e0521a75a8da', '28');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('0826de42-4fc0-5750-849f-69250e419d9c', 'a54f744d-2ef4-5ea7-8182-e5960dada185', 86.36, 68.58, NULL, '34 in', '27 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('b009c533-cdab-5184-9800-03c8c465ea22', '0826de42-4fc0-5750-849f-69250e419d9c', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('50f1dede-4e0d-5573-8eec-f53ae4888e84', '0826de42-4fc0-5750-849f-69250e419d9c', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('45501b80-43cc-5c68-b21d-3a61f175563a', 'a010f60c-d533-51e6-ab25-e0521a75a8da', '30');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('eae5e10a-6bb9-5f70-bca3-a036daabb322', '45501b80-43cc-5c68-b21d-3a61f175563a', 86.36, 73.66, NULL, '34 in', '29 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('906e687c-b024-5858-9f23-ebd4b1fdd496', 'eae5e10a-6bb9-5f70-bca3-a036daabb322', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('f4b4acc0-a5e7-560d-a0e1-1d4b81ee5890', 'eae5e10a-6bb9-5f70-bca3-a036daabb322', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('b53b9bea-5b61-5827-817c-09628edd5fca', 'a010f60c-d533-51e6-ab25-e0521a75a8da', '32');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('af32bd31-5bcd-5ef3-9027-85f82400084d', 'b53b9bea-5b61-5827-817c-09628edd5fca', 86.36, 78.74, NULL, '34 in', '31 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('20087887-2059-5aeb-8ef0-39945fc7f534', 'af32bd31-5bcd-5ef3-9027-85f82400084d', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('fb8c2472-a1f8-5099-bf03-86621c06f802', 'af32bd31-5bcd-5ef3-9027-85f82400084d', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('29ee521a-9fd9-50b5-b28f-b435685e9ccf', 'a010f60c-d533-51e6-ab25-e0521a75a8da', '34');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('48f770c2-13e8-54e2-9680-0d53ba975913', '29ee521a-9fd9-50b5-b28f-b435685e9ccf', 86.36, 83.82, NULL, '34 in', '33 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('c7d39236-b7fb-5887-811f-c15f7a07ea81', '48f770c2-13e8-54e2-9680-0d53ba975913', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('039d12c0-f65a-55db-914a-7b053c86b258', '48f770c2-13e8-54e2-9680-0d53ba975913', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('b58ce7b3-db69-58f1-a6c9-0a3c9a7b93fa', 'a010f60c-d533-51e6-ab25-e0521a75a8da', '36');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('f8d9cbb7-9a99-586e-a34a-56c0c5a2c3de', 'b58ce7b3-db69-58f1-a6c9-0a3c9a7b93fa', 86.36, 88.90, NULL, '34 in', '35 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('91b7a6a0-e325-5002-ac69-085892d28163', 'f8d9cbb7-9a99-586e-a34a-56c0c5a2c3de', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('68b9aa9f-9fd5-5cf2-8f7b-6a63c1c690b2', 'f8d9cbb7-9a99-586e-a34a-56c0c5a2c3de', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('54aa96f8-b82b-5a92-9027-b364b89e73c7', 'a010f60c-d533-51e6-ab25-e0521a75a8da', '38');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('ba602c6c-11d1-5b5b-96eb-431ed4ea36d2', '54aa96f8-b82b-5a92-9027-b364b89e73c7', 86.36, 93.98, NULL, '34 in', '37 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('0b26abcb-91b4-52ad-a5ce-e82e8743d85c', 'ba602c6c-11d1-5b5b-96eb-431ed4ea36d2', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('4fbb0253-4cd8-5b7e-a254-12d0045f8085', 'ba602c6c-11d1-5b5b-96eb-431ed4ea36d2', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/skyline-bootcut-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO products
(id, brand_id, name, style, product_url, length_label, total_length_cm, total_length_original_label, is_active)
VALUES
('772381ef-6abb-50e2-bdb7-8947d2b63660', '0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'Glacier Ice Wide Leg Tall Women Jeans', 'WIDE_LEG', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', '43-inch total length', 109.22, '43-inch total length', TRUE);

INSERT IGNORE INTO product_measurement_provenance
(id, product_id, source_type, source_name, source_url, collected_at, notes)
VALUES
('06d59145-b5d5-58fa-b00c-dadd11344d18', '772381ef-6abb-50e2-bdb7-8947d2b63660', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Official page advertises total garment length; not inseam.');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('982d75fe-7b7d-578a-901a-e29486ee0e93', '772381ef-6abb-50e2-bdb7-8947d2b63660', '26');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('6b95541e-1d1b-56cf-96f5-1065b1f01130', '982d75fe-7b7d-578a-901a-e29486ee0e93', 86.36, 66.04, NULL, '34 in', '26 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('447b7988-ba47-5a9d-b1a3-03dec32d00c8', '6b95541e-1d1b-56cf-96f5-1065b1f01130', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('10375b18-7331-5852-bf0b-61ea9fc45fe0', '6b95541e-1d1b-56cf-96f5-1065b1f01130', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('98dce1c8-a055-5fed-9618-3ff30c216097', '772381ef-6abb-50e2-bdb7-8947d2b63660', '28');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('d4e97267-e40d-5821-8454-3a2642dfd229', '98dce1c8-a055-5fed-9618-3ff30c216097', 86.36, 71.12, NULL, '34 in', '28 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('16c0da70-7d08-5a14-84db-3b00d719b7c5', 'd4e97267-e40d-5821-8454-3a2642dfd229', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('91d3069a-ab36-52cf-99f6-4a60dcab12ff', 'd4e97267-e40d-5821-8454-3a2642dfd229', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('59de5847-832b-5da1-9bb7-4397abadd62b', '772381ef-6abb-50e2-bdb7-8947d2b63660', '30');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('c5d2cd83-5087-5917-98ee-4ca9216c4c72', '59de5847-832b-5da1-9bb7-4397abadd62b', 86.36, 76.20, NULL, '34 in', '30 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('9a7a1044-2f99-5cbc-a8bd-728c9f56e0c7', 'c5d2cd83-5087-5917-98ee-4ca9216c4c72', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('c0717c52-b5ef-52f0-9569-1ae78aefd345', 'c5d2cd83-5087-5917-98ee-4ca9216c4c72', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('18608bc2-45c2-520f-8504-4497a950baa7', '772381ef-6abb-50e2-bdb7-8947d2b63660', '32');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('4d8351be-2e7b-5c5d-bff0-a9fd6f716093', '18608bc2-45c2-520f-8504-4497a950baa7', 86.36, 81.28, NULL, '34 in', '32 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('e0373190-f54b-50dc-9274-582424554d0c', '4d8351be-2e7b-5c5d-bff0-a9fd6f716093', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('9c509ff9-83f1-5da4-8593-2c4409f91a75', '4d8351be-2e7b-5c5d-bff0-a9fd6f716093', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/glacier-ice-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO products
(id, brand_id, name, style, product_url, length_label, total_length_cm, total_length_original_label, is_active)
VALUES
('9336041b-f37e-5bc5-88b4-fa1b63b93b30', '0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'Indigo Wide Leg Tall Women Jeans', 'WIDE_LEG', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', '43-inch total length', 109.22, '43-inch total length', TRUE);

INSERT IGNORE INTO product_measurement_provenance
(id, product_id, source_type, source_name, source_url, collected_at, notes)
VALUES
('d98a3433-49e4-55c8-b66b-c7efc06d2ed5', '9336041b-f37e-5bc5-88b4-fa1b63b93b30', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Official page advertises total garment length; not inseam.');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('f41f9735-5698-5fa5-a6fb-18ddcafbd219', '9336041b-f37e-5bc5-88b4-fa1b63b93b30', '26');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('023f2427-c0d8-572f-a1c1-6963fc0add8d', 'f41f9735-5698-5fa5-a6fb-18ddcafbd219', 86.36, 66.04, NULL, '34 in', '26 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('0ea13c45-c14b-5ac9-8c5e-b64141d504f1', '023f2427-c0d8-572f-a1c1-6963fc0add8d', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('85949ff3-e4b7-553a-b1de-05f8fdc4ad26', '023f2427-c0d8-572f-a1c1-6963fc0add8d', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('cea1cc6d-bf40-57b5-a45e-9b612e838957', '9336041b-f37e-5bc5-88b4-fa1b63b93b30', '28');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('5f217f18-1435-5df8-899c-6dbf4c278f8e', 'cea1cc6d-bf40-57b5-a45e-9b612e838957', 86.36, 71.12, NULL, '34 in', '28 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('e7f63e2e-33f8-560d-9f02-796aba432d7e', '5f217f18-1435-5df8-899c-6dbf4c278f8e', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('6e55ad0d-74d8-558f-8d82-b1104bca4870', '5f217f18-1435-5df8-899c-6dbf4c278f8e', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('0a2733cd-2def-50f8-be02-8b2a354b6814', '9336041b-f37e-5bc5-88b4-fa1b63b93b30', '30');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('13447f97-0d2b-5e8e-95df-721e14161477', '0a2733cd-2def-50f8-be02-8b2a354b6814', 86.36, 76.20, NULL, '34 in', '30 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('5c76e694-9714-5691-8f45-1a8c92e51cbc', '13447f97-0d2b-5e8e-95df-721e14161477', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('dea1a180-cd1a-549f-9b64-2eedde154da6', '13447f97-0d2b-5e8e-95df-721e14161477', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('43aece4c-363f-5524-a1f6-149e56184c21', '9336041b-f37e-5bc5-88b4-fa1b63b93b30', '32');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('7e4182a3-bdf7-5b33-95db-3c523f5d080b', '43aece4c-363f-5524-a1f6-149e56184c21', 86.36, 81.28, NULL, '34 in', '32 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('90fbac3b-789b-559c-bf0c-a2b1a7a19d80', '7e4182a3-bdf7-5b33-95db-3c523f5d080b', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('cf127ec6-b824-5699-8e0a-210774e24b86', '7e4182a3-bdf7-5b33-95db-3c523f5d080b', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/indigo-wide-leg-tall-women-jeans', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO products
(id, brand_id, name, style, product_url, length_label, total_length_cm, total_length_original_label, is_active)
VALUES
('8b8439da-1b72-506c-9c11-cf0d3ba37766', '0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'DUSTLINE TALL CARGO', 'CARGO', 'https://deniverse.co/products/dustline-tall-cargo', '45-inch total length', 114.30, '45-inch total length', TRUE);

INSERT IGNORE INTO product_measurement_provenance
(id, product_id, source_type, source_name, source_url, collected_at, notes)
VALUES
('94bf1df3-0a77-5381-8a5e-84f3a4530467', '8b8439da-1b72-506c-9c11-cf0d3ba37766', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Official page advertises total garment length; not inseam.');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('889c265a-86cf-515b-9bad-3d8c025350db', '8b8439da-1b72-506c-9c11-cf0d3ba37766', '30');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('24543b8f-a3e5-5dcc-8bdb-9fb2313fd04a', '889c265a-86cf-515b-9bad-3d8c025350db', 86.36, 76.20, NULL, '34 in', '30 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('bdbd7f34-4b8f-55b9-bbc3-a8dc765836e5', '24543b8f-a3e5-5dcc-8bdb-9fb2313fd04a', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('926e5e55-3289-5070-9503-58dff4d0ae3c', '24543b8f-a3e5-5dcc-8bdb-9fb2313fd04a', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('68f0b052-ec62-5179-86a6-cbbf270cd06b', '8b8439da-1b72-506c-9c11-cf0d3ba37766', '32');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('781102af-2d69-557f-b41d-75fa1b09f6ea', '68f0b052-ec62-5179-86a6-cbbf270cd06b', 86.36, 81.28, NULL, '34 in', '32 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('6d7db418-e155-5f55-82be-76d453430050', '781102af-2d69-557f-b41d-75fa1b09f6ea', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('60b6a2df-d5cb-51fd-b2ad-0c7054042e23', '781102af-2d69-557f-b41d-75fa1b09f6ea', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('2aabe5c9-974d-522a-b6b2-2b8c3cee18d8', '8b8439da-1b72-506c-9c11-cf0d3ba37766', '34');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('e6efc77b-15f1-5d13-b28f-571aa8008f48', '2aabe5c9-974d-522a-b6b2-2b8c3cee18d8', 86.36, 86.36, NULL, '34 in', '34 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('92588d4d-d581-50ca-8d8b-c2aa2eb3cf07', 'e6efc77b-15f1-5d13-b28f-571aa8008f48', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('de32c104-9cde-5151-9aa9-fe9249b949ce', 'e6efc77b-15f1-5d13-b28f-571aa8008f48', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('f4b91f2b-89a9-597f-812a-0d51d1a435dc', '8b8439da-1b72-506c-9c11-cf0d3ba37766', '36');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('ccfb0ca2-7b15-555d-b487-f6ab2661d045', 'f4b91f2b-89a9-597f-812a-0d51d1a435dc', 86.36, 91.44, NULL, '34 in', '36 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('80dc7162-520f-54bf-83bf-8c468776db66', 'ccfb0ca2-7b15-555d-b487-f6ab2661d045', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('461bac13-9941-5417-b537-8f3183462fbf', 'ccfb0ca2-7b15-555d-b487-f6ab2661d045', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/dustline-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO products
(id, brand_id, name, style, product_url, length_label, total_length_cm, total_length_original_label, is_active)
VALUES
('f171410d-4301-5abc-bb3b-d7142d780e62', '0de18ed3-0d2e-5d5d-a36a-da7ebd68db0d', 'BLUEFORM TALL CARGO', 'CARGO', 'https://deniverse.co/products/blueform-tall-cargo', '45-inch total length', 114.30, '45-inch total length', TRUE);

INSERT IGNORE INTO product_measurement_provenance
(id, product_id, source_type, source_name, source_url, collected_at, notes)
VALUES
('31e9012b-42b2-5d3f-9374-7ee05c929edc', 'f171410d-4301-5abc-bb3b-d7142d780e62', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Official page advertises total garment length; not inseam.');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('5fbab87e-091f-5675-9357-fc14fd0f7259', 'f171410d-4301-5abc-bb3b-d7142d780e62', '30');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('a41744a7-6618-5b0e-b184-1c864663f7c7', '5fbab87e-091f-5675-9357-fc14fd0f7259', 86.36, 76.20, NULL, '34 in', '30 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('f7caa0e6-e0fe-5065-bb59-4c0f85f56c23', 'a41744a7-6618-5b0e-b184-1c864663f7c7', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('5ef79b53-1c8f-5134-af6f-7196cda6d72a', 'a41744a7-6618-5b0e-b184-1c864663f7c7', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('03017da7-f0a3-5aa7-a39d-e27ec28058fd', 'f171410d-4301-5abc-bb3b-d7142d780e62', '32');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('18eddc71-88c2-50e4-9c8f-4288774e1bb3', '03017da7-f0a3-5aa7-a39d-e27ec28058fd', 86.36, 81.28, NULL, '34 in', '32 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('e7851779-f537-50b9-bfd7-6cca4cd7ef60', '18eddc71-88c2-50e4-9c8f-4288774e1bb3', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('491ddd53-f4f0-55c9-81ec-819bf1c82ffe', '18eddc71-88c2-50e4-9c8f-4288774e1bb3', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('44f73096-c087-5c95-90cd-27115300c115', 'f171410d-4301-5abc-bb3b-d7142d780e62', '34');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('bc257261-3cd1-58ff-b62d-8b5ad044a5f4', '44f73096-c087-5c95-90cd-27115300c115', 86.36, 86.36, NULL, '34 in', '34 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('3284c19a-afee-5c67-934f-304424f9872b', 'bc257261-3cd1-58ff-b62d-8b5ad044a5f4', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('622eb19c-abdd-5098-85aa-b68d9442083a', 'bc257261-3cd1-58ff-b62d-8b5ad044a5f4', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');

INSERT IGNORE INTO product_sizes (id, product_id, size_label)
VALUES ('20492147-0afa-55df-8e2e-533b1fb77d7e', 'f171410d-4301-5abc-bb3b-d7142d780e62', '36');

INSERT IGNORE INTO measurement_sets
(id, product_size_id, inseam_cm, waist_cm, rise_cm, inseam_original_label, waist_original_label, rise_original_label)
VALUES ('6a9fecc8-eebf-59a3-8fed-583d685bcbd5', '20492147-0afa-55df-8e2e-533b1fb77d7e', 86.36, 91.44, NULL, '34 in', '36 in', NULL);

INSERT IGNORE INTO measurement_provenance
(id, measurement_set_id, dimension, source_type, source_name, source_url, collected_at, notes)
VALUES
('0a1b534f-5714-53d5-8312-71a595dbc361', '6a9fecc8-eebf-59a3-8fed-583d685bcbd5', 'INSEAM', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), '34-inch inseam listed in dataset'),
('554e7baa-b6c6-58f0-8c8d-de86076ef014', '6a9fecc8-eebf-59a3-8fed-583d685bcbd5', 'WAIST', 'SOURCE_LINKED', 'Deniverse Official Product Page', 'https://deniverse.co/products/blueform-tall-cargo', STR_TO_DATE('02-12-2026','%d-%m-%Y'), 'Verified garment waist measurement from supplied CSV; inches converted to cm');
