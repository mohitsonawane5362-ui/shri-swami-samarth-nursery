-- हिरवाई — Default Settings, Marathi Categories & Clearly Marked Demonstration Plants
-- Admin can delete all demonstration plants anytime from Admin -> सर्व झाडे -> "सर्व नमुना झाडे काढा".

insert into public.business_settings (id) values (1) on conflict (id) do nothing;

insert into public.categories (name_mr, slug, image_url, sort_order) values
  ('घरातील झाडे', 'indoor-plants', '/images/demo/snake_plant.jpg', 1),
  ('घराबाहेरील झाडे', 'outdoor-plants', '/images/demo/mogra.jpg', 2),
  ('वेलवर्गीय झाडे', 'climber-plants', '/images/demo/money_plant.jpg', 3),
  ('फुलझाडे', 'flowering-plants', '/images/demo/hibiscus.jpg', 4),
  ('फळझाडे', 'fruit-plants', '/images/demo/hero_nursery.jpg', 5),
  ('औषधी वनस्पती', 'medicinal-plants', '/images/demo/tulsi.jpg', 6),
  ('शोभेची झाडे', 'ornamental-plants', '/images/demo/snake_plant.jpg', 7),
  ('कमी पाण्यात वाढणारी झाडे', 'low-water-plants', '/images/demo/aloe_vera.jpg', 8),
  ('कुंडीतील झाडे', 'potted-plants', '/images/demo/money_plant.jpg', 9)
on conflict (slug) do nothing;

-- Demo Plants (is_demo = true)
with cats as (select id, slug from public.categories)
insert into public.plants (
  code, slug, name_mr, search_aliases, category_id, short_desc, full_desc, benefits,
  original_price, sale_price, stock_qty, current_height, mature_height, pot_size, with_pot,
  environment, sunlight, watering, soil_type, fertilizer, climate, care_level, pet_safety,
  is_popular, is_new, is_special_offer, is_home_pick, is_featured_pick, status, is_demo
) values
(
  'PLANT-001', 'money-plant-golden', 'मनी प्लांट (गोल्डन पोथॉस)', 'money plant pothos indoor climber vel',
  (select id from cats where slug = 'climber-plants'),
  'घरातील खिडकीजवळ किंवा बाल्कनीत सहज वाढणारी सुंदर हिरवीगार वेल.',
  'मनी प्लांट हे महाराष्ट्रातील प्रत्येक घरात लोकप्रिय असलेले शोभेचे वेलवर्गीय झाड आहे. याची हृदयाच्या आकाराची हिरवी व सोनेरी छटा असलेली पाने घराला नैसर्गिक ताजेपणा देतात. हे झाड मातीच्या कुंडीत तसेच पाण्यातही सहज वाढते.',
  array['घरातील सजावटीसाठी उत्तम शोभेची वेल', 'कमी देखभालीत वर्षभर हिरवीगार राहते', 'हँगिंग बास्केट किंवा शेल्फवर सहज ठेवता येते'],
  190, 150, 14, '१० ते १२ इंच', '४ ते ६ फूट (आधारासह)', '६ इंच मातीची कुंडी', true,
  'indoor', 'सौम्य व अप्रत्यक्ष सूर्यप्रकाश', 'आठवड्यातून २ वेळा (माती सुकल्यावर)', 'भुसभुशीत कोकोपीट व गांडूळखत मिश्रण',
  'महिन्यातून एकदा सौम्य सेंद्रिय द्रव खत', 'सामान्य घरगुती तापमान (१८°C - ३२°C)', 'सोपी',
  'पाळीव प्राण्यांच्या आवाक्याबाहेर उंचावर ठेवावे.',
  true, false, true, true, true, 'published', true
),
(
  'PLANT-002', 'rama-tulsi', 'राम तुळस', 'tulsi holy basil aushadhi medicinal',
  (select id from cats where slug = 'medicinal-plants'),
  'घराच्या अंगणात आणि बाल्कनीत ताजेपणा देणारी पारंपरिक निरोगी तुळस.',
  'स्वतःच्या घरगुती रोपवाटिकेत नैसर्गिक खतावर वाढवलेली निरोगी व दाट पानांची राम तुळस. दैनंदिन पूजेसाठी आणि घरगुती अंगणाच्या सौंदर्यासाठी अत्यंत उपयुक्त.',
  array['घराच्या अंगणाला व बाल्कनीला पारंपरिक शोभा', 'सुगंधी आणि ताजी हिरवी पाने', 'सूर्यप्रकाशात झपाट्याने वाढते'],
  100, 80, 18, '८ ते १० इंच', '२ ते ३ फूट', '६ इंच मातीची कुंडी', true,
  'outdoor', 'दररोज ४ ते ६ तास थेट सूर्यप्रकाश', 'दररोज सकाळी मर्यादित पाणी', 'पाण्याचा निचरा होणारी बागकाम माती व शेणखत',
  'दर १५ दिवसांनी थोडे गांडूळखत', 'उबदार व मोकळी हवा', 'सोपी',
  'पाळीव प्राण्यांसाठी सुरक्षित मानली जाते.',
  true, true, true, false, true, 'published', true
),
(
  'PLANT-003', 'lal-jaswand', 'लाल जास्वंद', 'hibiscus jaswand red flower phul',
  (select id from cats where slug = 'flowering-plants'),
  'गडद हिरव्या पानांवर आकर्षक लाल फुले देणारे बहरदार फुलझाड.',
  'नियमित कळ्या आणि टवटवीत लाल फुले येणारे निरोगी जास्वंदाचे रोप. अंगण, टेरेस किंवा सूर्यप्रकाश येणाऱ्या बाल्कनीसाठी अतिशय शोभिवंत.',
  array['नियमित आकर्षक लाल फुले', 'टेरेस व अंगणातील बागेसाठी उत्तम', 'योग्य सूर्यप्रकाशात वर्षभर बहरते'],
  220, 180, 4, '१४ ते १६ इंच', '४ ते ६ फूट', '८ इंच कुंडी', true,
  'outdoor', 'दररोज ५ ते ६ तास भरपूर सूर्यप्रकाश', 'उन्हाळ्यात दररोज, हिवाळ्यात एक दिवसाआड', 'सेंद्रिय खतयुक्त निचरा होणारी माती',
  'दर २० दिवसांनी गांडूळखत किंवा केळीच्या सालीचे खत', 'उबदार व सूर्यप्रकाशयुक्त वातावरण', 'मध्यम',
  'सामान्यतः पाळीव प्राण्यांसाठी सुरक्षित.',
  true, false, true, false, true, 'published', true
),
(
  'PLANT-004', 'snake-plant', 'स्नेक प्लांट (नागफणी शोभेचे झाड)', 'snake plant sansevieria indoor low water',
  (select id from cats where slug = 'indoor-plants'),
  'अतिशय कमी पाण्यात आणि कमी प्रकाशातही टिकणारे आधुनिक घरातील झाड.',
  'सरळसोट, मजबूत आणि हिरव्या पट्ट्यांची पाने असलेले स्नेक प्लांट आधुनिक बैठकीची खोली, ऑफिस टेबल किंवा बेडरूमसाठी अतिशय आकर्षक दिसते. नवशिक्यांसाठी हे सर्वात सोपे झाड आहे.',
  array['अतिशय कमी पाण्याची गरज', 'घरातील कमी प्रकाशातही सहज टिकते', 'आधुनिक सजावटीसाठी आकर्षक आकार'],
  320, 260, 9, '१२ ते १४ इंच', '२ ते ३ फूट', '६ इंच सिरॅमिक कुंडी', true,
  'indoor', 'कमी ते मध्यम अप्रत्यक्ष प्रकाश', 'दर १० ते १२ दिवसांनी माती पूर्ण सुकल्यावर', 'वाळूमिश्रित निचरा होणारी माती',
  'दर २ महिन्यांनी थोडे सेंद्रिय खत', 'सामान्य घरगुती तापमान', 'सोपी',
  'पाळीव प्राण्यांपासून दूर ठेवावे.',
  true, true, true, true, true, 'published', true
),
(
  'PLANT-005', 'mogra-jasmine', 'सुगंधी मोगरा', 'mogra jasmine white fragrant flower',
  (select id from cats where slug = 'flowering-plants'),
  'मनमोहक सुगंध देणारी शुभ्र पांढरी फुले येणारे मोगऱ्याचे रोप.',
  'उन्हाळा व पावसाळ्यात भरपूर सुगंधी फुले देणारे निरोगी मोगऱ्याचे झाड. संध्याकाळी अंगण व बाल्कनी सुगंधाने भरून टाकणारे हे सर्वांचे आवडते फुलझाड आहे.',
  array['अत्यंत मधुर नैसर्गिक सुगंध', 'कुंडीत आणि जमिनीवर दोन्हीकडे उत्तम वाढ', 'वेळेवर छाटणी केल्यास भरपूर कळ्या येतात'],
  180, 140, 11, '१० ते १२ इंच', '३ ते ४ फूट', '७ इंच मातीची कुंडी', true,
  'outdoor', 'दररोज किमान ५ तास थेट सूर्यप्रकाश', 'माती ओलसर राहील इतके नियमित पाणी', 'भुसभुशीत लाल माती व शेणखत',
  'दर १५ दिवसांनी सेंद्रिय खत', 'उबदार व हवेशीर वातावरण', 'मध्यम',
  'पाळीव प्राण्यांसाठी सुरक्षित.',
  false, true, true, false, true, 'published', true
),
(
  'PLANT-006', 'korpad-aloe-vera', 'कोरफड (अॅलोवेरा)', 'aloe vera korpad medicinal low water succulent',
  (select id from cats where slug = 'low-water-plants'),
  'कमी पाण्यात वाढणारी आणि सहज देखभाल होणारी घरगुती कोरफड.',
  'भरदार व रसाळ पानांची निरोगी कोरफड. बाल्कनी किंवा खिडकीजवळ सूर्यप्रकाश येणाऱ्या जागेत अतिशय सहज वाढते व बाजूने नवीन रोपेही तयार होतात.',
  array['अतिशय कमी देखभाल व कमी पाणी', 'नवीन रोपे आपोआप बाजूने वाढतात', 'कुंडीत लावण्यासाठी अत्यंत सोपे'],
  150, 120, 0, '८ ते १० इंच', '१.५ ते २ फूट', '६ इंच मातीची कुंडी', true,
  'both', 'भरपूर अप्रत्यक्ष किंवा सकाळचे कोवळे ऊन', 'आठवड्यातून १ वेळा (जास्त पाणी टाळावे)', 'वाळूमिश्रित कोरडी निचरा होणारी माती',
  'दर ३ महिन्यांनी थोडे गांडूळखत', 'कोरडे व उबदार वातावरण', 'सोपी',
  'पाळीव प्राण्यांच्या आवाक्याबाहेर ठेवावे.',
  false, false, true, true, false, 'published', true
)
on conflict (code) do nothing;

-- Attach 4 gallery images per demo plant
insert into public.plant_images (plant_id, image_url, caption_mr, photo_type, is_primary, sort_order)
select id, '/images/demo/money_plant.jpg', 'प्रत्यक्ष विक्रीसाठी उपलब्ध असलेले मनी प्लांटचे रोप', 'actual', true, 1 from public.plants where code = 'PLANT-001'
union all
select id, '/images/demo/money_plant_closeup.jpg', 'सोनेरी छटा असलेल्या हिरव्या पानांचे जवळून दृश्य', 'closeup', false, 2 from public.plants where code = 'PLANT-001'
union all
select id, '/images/demo/money_plant_pot.jpg', 'सध्याची ६ इंच मातीची कुंडी व वेलीची रचना', 'pot', false, 3 from public.plants where code = 'PLANT-001'
union all
select id, '/images/demo/hero_nursery.jpg', 'पूर्ण वाढीनंतर बाल्कनी व अंगणातील प्रातिनिधिक दृश्य', 'mature', false, 4 from public.plants where code = 'PLANT-001';

insert into public.plant_images (plant_id, image_url, caption_mr, photo_type, is_primary, sort_order)
select id, '/images/demo/tulsi.jpg', 'प्रत्यक्ष विक्रीचे निरोगी राम तुळशीचे रोप', 'actual', true, 1 from public.plants where code = 'PLANT-002'
union all
select id, '/images/demo/tulsi_closeup.jpg', 'तुळशीच्या ताज्या हिरव्या पानांचे व मंजिरीचे जवळून दृश्य', 'closeup', false, 2 from public.plants where code = 'PLANT-002'
union all
select id, '/images/demo/tulsi_pot.jpg', 'कुंडीचा आकार व खोडाची मजबूत वाढ', 'pot', false, 3 from public.plants where code = 'PLANT-002'
union all
select id, '/images/demo/hero_nursery.jpg', 'पूर्ण वाढीनंतर अंगणातील प्रातिनिधिक दृश्य', 'mature', false, 4 from public.plants where code = 'PLANT-002';

insert into public.plant_images (plant_id, image_url, caption_mr, photo_type, is_primary, sort_order)
select id, '/images/demo/hibiscus.jpg', 'प्रत्यक्ष विक्रीचे लाल जास्वंदाचे फुललेले रोप', 'actual', true, 1 from public.plants where code = 'PLANT-003'
union all
select id, '/images/demo/hibiscus_closeup.jpg', 'टवटवीत लाल फुलांचे व कळ्यांचे जवळून दृश्य', 'closeup', false, 2 from public.plants where code = 'PLANT-003'
union all
select id, '/images/demo/hibiscus_pot.jpg', 'मातीची कुंडी व निरोगी फांद्या', 'pot', false, 3 from public.plants where code = 'PLANT-003'
union all
select id, '/images/demo/hero_nursery.jpg', 'पूर्ण वाढीनंतर बागेतील प्रातिनिधिक दृश्य', 'mature', false, 4 from public.plants where code = 'PLANT-003';

insert into public.plant_images (plant_id, image_url, caption_mr, photo_type, is_primary, sort_order)
select id, '/images/demo/snake_plant.jpg', 'प्रत्यक्ष विक्रीचे स्नेक प्लांट (सिरॅमिक कुंडीसह)', 'actual', true, 1 from public.plants where code = 'PLANT-004'
union all
select id, '/images/demo/snake_plant_closeup.jpg', 'हिरव्या पट्टेदार मजबूत पानांचे जवळून दृश्य', 'closeup', false, 2 from public.plants where code = 'PLANT-004'
union all
select id, '/images/demo/snake_plant_pot.jpg', 'घरातील शेल्फवरील सजावटीचे दृश्य व कुंडी', 'pot', false, 3 from public.plants where code = 'PLANT-004'
union all
select id, '/images/demo/hero_nursery.jpg', 'पूर्ण वाढीनंतरचे प्रातिनिधिक छायाचित्र', 'mature', false, 4 from public.plants where code = 'PLANT-004';

insert into public.plant_images (plant_id, image_url, caption_mr, photo_type, is_primary, sort_order)
select id, '/images/demo/mogra.jpg', 'प्रत्यक्ष विक्रीचे सुगंधी मोगऱ्याचे रोप', 'actual', true, 1 from public.plants where code = 'PLANT-005'
union all
select id, '/images/demo/mogra_closeup.jpg', 'शुभ्र पांढऱ्या फुलांचे व कळ्यांचे जवळून दृश्य', 'closeup', false, 2 from public.plants where code = 'PLANT-005'
union all
select id, '/images/demo/mogra_pot.jpg', 'मातीच्या कुंडीतील निरोगी रोपाचा आकार', 'pot', false, 3 from public.plants where code = 'PLANT-005'
union all
select id, '/images/demo/hero_nursery.jpg', 'पूर्ण वाढीनंतरचे प्रातिनिधिक दृश्य', 'mature', false, 4 from public.plants where code = 'PLANT-005';

insert into public.plant_images (plant_id, image_url, caption_mr, photo_type, is_primary, sort_order)
select id, '/images/demo/aloe_vera.jpg', 'प्रत्यक्ष विक्रीची भरदार कोरफड', 'actual', true, 1 from public.plants where code = 'PLANT-006'
union all
select id, '/images/demo/aloe_vera_closeup.jpg', 'रसाळ हिरव्या पानांचे जवळून दृश्य', 'closeup', false, 2 from public.plants where code = 'PLANT-006'
union all
select id, '/images/demo/aloe_vera_pot.jpg', 'कुंडीतील माती व मुळांची स्थिती', 'pot', false, 3 from public.plants where code = 'PLANT-006'
union all
select id, '/images/demo/hero_nursery.jpg', 'पूर्ण वाढीनंतरचे प्रातिनिधिक दृश्य', 'mature', false, 4 from public.plants where code = 'PLANT-006';
