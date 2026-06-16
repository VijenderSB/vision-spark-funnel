-- Clean up any partial seed data from previous failed attempt
DELETE FROM forum_posts WHERE request_fingerprint IN (
  'seed-fingerprint-a1b2c3',
  'seed-fingerprint-d4e5f6',
  'seed-fingerprint-g7h8i9',
  'seed-fingerprint-j0k1l2',
  'seed-fingerprint-m3n4o5'
);
DELETE FROM forum_threads WHERE scope_slug IN (
  'insurance-cashless',
  'iol-lens-options',
  'cost-packages',
  'surgery-questions',
  'post-op-recovery'
);

-- Seed threads
INSERT INTO forum_threads (id, scope_type, scope_slug, title, post_count, last_post_at, created_at, updated_at)
VALUES
  (gen_random_uuid(), 'general', 'insurance-cashless', 'Insurance & Cashless Approval Related Questions', 20, now(), now(), now()),
  (gen_random_uuid(), 'general', 'iol-lens-options', 'Lens / IOL Related Questions', 20, now(), now(), now()),
  (gen_random_uuid(), 'general', 'cost-packages', 'Cost & Surgery Package Related Questions', 17, now(), now(), now()),
  (gen_random_uuid(), 'general', 'surgery-questions', 'Surgery Related Questions', 20, now(), now(), now()),
  (gen_random_uuid(), 'general', 'post-op-recovery', 'Post-Operative & Recovery Questions', 22, now(), now(), now());

-- Insurance & Cashless Approval Related Questions (20 posts)
INSERT INTO forum_posts (thread_id, parent_id, author_name, author_email, author_mobile, author_city, body, request_fingerprint, source_path, status, verified_at, created_at, updated_at)
SELECT
  id AS thread_id, NULL,
  unnest(ARRAY['Ravi Kumar','Anita Sharma','Suresh Patel','Meena Gupta','Vikram Rao','Pooja Desai','Arjun Mehta','Sunita Verma','Karan Singh','Neha Joshi','Rohit Bansal','Priya Iyer','Amit Khanna','Divya Nair','Manish Tiwari','Lata Agarwal','Nitin Shah','Kavita Reddy','Rajeev Malhotra','Shalini Bose']),
  'forum@cataractupgrade.com', '9876543210',
  unnest(ARRAY['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow']),
  unnest(ARRAY[
    'Does my mediclaim insurance cover cataract surgery?',
    'Is cataract surgery cashless under my insurance policy?',
    'What is the maximum cataract surgery limit in my insurance?',
    'Will insurance cover both eyes if surgery is required in both eyes?',
    'Can I choose any hospital for cashless cataract surgery?',
    'Why was my cataract claim partially approved?',
    'Why was my cataract surgery cashless denied?',
    'My insurance company is saying cataract is not covered. What should I do?',
    'Do I need pre-authorization for cataract surgery?',
    'How much time does insurance approval take for cataract surgery?',
    'Can I get reimbursement if cashless is not available?',
    'What documents are required for insurance cashless cataract surgery?',
    'Will my insurance cover premium lenses like multifocal or EDOF?',
    'Is there a waiting period for cataract surgery in my insurance policy?',
    'Can I use two insurances for cataract surgery?',
    'What if my TPA rejects the claim after surgery?',
    'Why is my cataract surgery limit only 25,000 or 30,000?',
    'Do all hospitals have cashless facility for cataract surgery?',
    'What is the process for reimbursement claim submission?',
    'Can I get cashless approval on the same day of surgery?'
  ]),
  'seed-fingerprint-a1b2c3', '/forum', 'published', now(), now(), now()
FROM forum_threads WHERE scope_slug = 'insurance-cashless';

-- Lens / IOL Related Questions (20 posts)
INSERT INTO forum_posts (thread_id, parent_id, author_name, author_email, author_mobile, author_city, body, request_fingerprint, source_path, status, verified_at, created_at, updated_at)
SELECT
  id AS thread_id, NULL,
  unnest(ARRAY['Dr. Priya Menon','Ajay Krishnan','Saraswati Devi','Mohit Jain','Fatima Khan','Ramesh Babu','Nandini Murthy','Vishal Gupta','Anjali Das','Sandeep Nair','Geeta Rani','Tarun Mehta','Lakshmi Prasad','Imran Qureshi','Chitra Iyer','Prakash Joshi','Suman Rao','Bhaskar Reddy','Maya Sinha','Gopal Sharma']),
  'forum@cataractupgrade.com', '9876543210',
  unnest(ARRAY['Mumbai','Bangalore','Chennai','Delhi','Hyderabad','Pune','Kolkata','Ahmedabad','Jaipur','Lucknow','Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow']),
  unnest(ARRAY[
    'Which IOL lens is best for me?',
    'What is the difference between monofocal and multifocal lenses?',
    'Is multifocal lens safe for cataract surgery?',
    'Will I need glasses after multifocal lens implantation?',
    'What is EDOF lens? Is it better than multifocal?',
    'What is the cost of monofocal lens in India?',
    'What is the cost of multifocal lens in India?',
    'What is the cost of EDOF lens in India?',
    'Which lens gives the best near and far vision?',
    'What is trifocal lens? Is it available in India?',
    'Should I go for Indian or imported lens?',
    'What is the life of an intraocular lens (IOL)?',
    'Can lens power change after surgery?',
    'Is toric lens necessary if I have astigmatism?',
    'What happens if wrong lens power is implanted?',
    'Is there any side effect of premium lenses like multifocal or EDOF?',
    'Can I get a lens with both near, intermediate, and far vision?',
    'What is an aspheric lens?',
    'Is it safe to implant a lens in one eye and later in the other?',
    'What is the difference between hydrophobic and hydrophilic lenses?'
  ]),
  'seed-fingerprint-d4e5f6', '/forum', 'published', now(), now(), now()
FROM forum_threads WHERE scope_slug = 'iol-lens-options';

-- Cost & Surgery Package Related Questions (17 posts)
INSERT INTO forum_posts (thread_id, parent_id, author_name, author_email, author_mobile, author_city, body, request_fingerprint, source_path, status, verified_at, created_at, updated_at)
SELECT
  id AS thread_id, NULL,
  unnest(ARRAY['Harish Khanna','Savitri Devi','Jatin Bora','Ritu Malhotra','Asif Ali','Kalpana Shah','Devendra Mishra','Anushka Sen','Raghav Iyer','Shobha Nair','Tapan Ghosh','Meera Kapoor','Naveen Kumar','Padmini Rao','Zubair Ahmed','Suresh Menon','Lata Krishnamurthy']),
  'forum@cataractupgrade.com', '9876543210',
  unnest(ARRAY['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune']),
  unnest(ARRAY[
    'What is the cost of cataract surgery in India?',
    'What is the cost of cataract surgery with monofocal lens?',
    'What is the cost of cataract surgery with multifocal lens?',
    'What is the cost of cataract surgery with EDOF lens?',
    'What is the cost of cataract surgery with robotic technology?',
    'What is included in a cataract surgery package?',
    'Is there any difference in surgery cost between government and private hospitals?',
    'Why is cataract surgery cost different in different hospitals?',
    'What is the minimum cost of cataract surgery in a good hospital?',
    'Does surgery package cost include medicines and follow-up visits?',
    'Is there any EMI or payment plan available for cataract surgery?',
    'Can I negotiate the surgery package cost with the hospital?',
    'What is the cost of YAG laser capsulotomy?',
    'Is diagnostic test cost included in surgery package?',
    'Why is robotic cataract surgery more expensive?',
    'What is the cost difference between phaco and manual surgery?',
    'Is there any additional cost for premium lenses?'
  ]),
  'seed-fingerprint-g7h8i9', '/forum', 'published', now(), now(), now()
FROM forum_threads WHERE scope_slug = 'cost-packages';

-- Surgery Related Questions (20 posts)
INSERT INTO forum_posts (thread_id, parent_id, author_name, author_email, author_mobile, author_city, body, request_fingerprint, source_path, status, verified_at, created_at, updated_at)
SELECT
  id AS thread_id, NULL,
  unnest(ARRAY['Deepak Chopra','Shanti Lal','Preeti Sharma','Gaurav Mehta','Indira Bose','Farhan Malik','Usha Patil','Rohini Das','Abhishek Jain','Leela Krishnan','Mukesh Agarwal','Swati Tiwari','Kiran Bedi','Shankar Rao','Nasreen Khan','Brijesh Pandey','Padma Nair','Vivek Oberoi','Sarita Choudhury','Tushar Kapoor']),
  'forum@cataractupgrade.com', '9876543210',
  unnest(ARRAY['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow']),
  unnest(ARRAY[
    'Is cataract surgery painful?',
    'How long does cataract surgery take?',
    'Will I be awake during cataract surgery?',
    'Is cataract surgery safe for diabetic patients?',
    'What is the best time to undergo cataract surgery?',
    'Can cataract surgery be done in both eyes at the same time?',
    'What is the difference between phaco and laser cataract surgery?',
    'What is robotic cataract surgery?',
    'Is laser cataract surgery better than normal phaco?',
    'Can I undergo cataract surgery if I have high blood pressure?',
    'What precautions should I take before cataract surgery?',
    'Can I eat before cataract surgery?',
    'Will I need someone to accompany me for surgery?',
    'How is the surgery performed step by step?',
    'What type of anesthesia is used in cataract surgery?',
    'Is there any injection or stitch involved?',
    'Can I undergo surgery if I have a heart condition?',
    'What is the success rate of cataract surgery?',
    'Will my eye be red after surgery?',
    'Is there any age limit for cataract surgery?'
  ]),
  'seed-fingerprint-j0k1l2', '/forum', 'published', now(), now(), now()
FROM forum_threads WHERE scope_slug = 'surgery-questions';

-- Post-Operative & Recovery Questions (22 posts)
INSERT INTO forum_posts (thread_id, parent_id, author_name, author_email, author_mobile, author_city, body, request_fingerprint, source_path, status, verified_at, created_at, updated_at)
SELECT
  id AS thread_id, NULL,
  unnest(ARRAY['Kamal Hassan','Veena Kumari','Rajesh Pillai','Nirmala Devi','Firoz Khan','Hema Malini','Aditya Roy','Shalini Gupta','Manoj Tiwari','Radha Iyer','Cyrus Mistry','Bimla Devi','Pradeep Kumar','Simran Kaur','Ganesh Joshi','Reena Mehta','Karthik S','Dolly Sharma','Irfan Pathan','Anita Dongre','Ratan Tata','Sudha Murthy']),
  'forum@cataractupgrade.com', '9876543210',
  unnest(ARRAY['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Delhi','Mumbai']),
  unnest(ARRAY[
    'How many days rest is required after cataract surgery?',
    'When can I wash my face after cataract surgery?',
    'Can I watch TV or use mobile after cataract surgery?',
    'When can I resume normal activities after cataract surgery?',
    'Is there any diet restriction after cataract surgery?',
    'Why is my vision blurry after cataract surgery?',
    'Is mild pain normal after cataract surgery?',
    'Can I travel by air after cataract surgery?',
    'Can I drive after cataract surgery?',
    'When can I start cooking and household work?',
    'Do I need to use eye drops lifelong after surgery?',
    'What is posterior capsule opacification (PCO)?',
    'Why am I seeing floaters after cataract surgery?',
    'I am seeing glare and halos after EDOF lens. What should I do?',
    'One eye vision is better than the other. Is this normal?',
    'I still need glasses after premium lens implantation. Why?',
    'Can a wrong lens power be corrected later?',
    'How long does recovery take after cataract surgery?',
    'What complications should I watch for after surgery?',
    'Can cataract come back after surgery?',
    'Is YAG laser treatment covered by insurance later?',
    'When can I resume driving, work, and exercise?'
  ]),
  'seed-fingerprint-m3n4o5', '/forum', 'published', now(), now(), now()
FROM forum_threads WHERE scope_slug = 'post-op-recovery';
