-- 003_package_images.sql : photos per package (first one is the cover). URLs like /images/x.jpg or /uploads/x.jpg
ALTER TABLE packages ADD COLUMN IF NOT EXISTS images TEXT[] NOT NULL DEFAULT '{}';

-- Default photos for the 5 catalogue packages (from frontend/public/images). Change them in the admin panel.
UPDATE packages SET images = ARRAY['/images/pangong-lake.jpg','/images/nubra-valley.jpg','/images/khardung-la.jpg','/images/leh-palace.jpg']
 WHERE code = 'classic-leh-nubra-pangong' AND images = '{}';
UPDATE packages SET images = ARRAY['/images/hero-ladakh.jpg','/images/pangong-lake.jpg','/images/nubra-valley.jpg','/images/khardung-la.jpg']
 WHERE code = 'grand-ladakh-explorer-hanle-tso-moriri' AND images = '{}';
UPDATE packages SET images = ARRAY['/images/leh-palace.jpg','/images/zanskar-valley.jpg','/images/hero-ladakh.jpg']
 WHERE code = 'sham-valley-alchi-lamayuru' AND images = '{}';
UPDATE packages SET images = ARRAY['/images/zanskar-valley.jpg','/images/khardung-la.jpg','/images/nubra-valley.jpg','/images/pangong-lake.jpg']
 WHERE code = 'srinagar-kargil-leh-nubra-pangong' AND images = '{}';
UPDATE packages SET images = ARRAY['/images/hero-ladakh.jpg','/images/khardung-la.jpg','/images/nubra-valley.jpg','/images/pangong-lake.jpg','/images/zanskar-valley.jpg']
 WHERE code = 'grand-manali-leh-nubra-pangong-road-trip' AND images = '{}';
