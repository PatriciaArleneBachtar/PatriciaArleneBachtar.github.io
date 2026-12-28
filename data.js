// EDIT ONLY THIS FILE. Add or remove entries freely. "[ADD: …]" marks what is still missing.
const p=(k,n,s=0)=>Array.from({length:n},(_,i)=>`img/${k}${i+s}.jpg`);
const Q='[ADD: your part]', R='[ADD: results]';
const DATA={
me:{name:'Patricia Arlene Bachtar',nick:'Pat · Patrice',place:'Jakarta, Indonesia',phone:'+62 851-7165-2425',instagram:'https://instagram.com/patriciaarlnn',github:'https://github.com/PatriciaArleneBachtar',email:'patricia.a.b25@gmail.com',linkedin:'https://linkedin.com/in/patricia-arlene-bachtar/',hero:'img/hero.jpg',face:'img/face.jpg',
 line:'Information Systems student specializing in Big Data.',
 about:'Hi, I'm Patricia, an Information Systems undergraduate with a growing interest in Data Analytics, Business Intelligence, and Big Data.

I enjoy exploring data, uncovering patterns, and understanding the stories behind the numbers. For me, data is more than just numbers and visualizations. It's a way to understand problems, discover opportunities, and support better decisions.

Throughout my academic journey, I've worked on various projects involving data analysis, visualization, and database management. I've explored tools such as SQL, Python, Power BI, and Tableau to transform raw data into meaningful insights and practical solutions.

I'm always curious to learn something new, experiment with different approaches, and challenge myself through projects that connect technology with real-world problems.

Currently, I'm looking forward to growing my experience in the data field and turning what I learn into something impactful.',
 dots:['Data projects','Teamwork','Badminton']},
education:[{t:'Universitas Multimedia Nusantara',sub:'Bachelor’s in Information Systems, Big Data',when:'2024 – Present',score:'3.79',out:'GPA / 4.0',tags:['Database Systems','Data Analysis','Big Data Analytics','Data Warehouse','Data Visualization','Data Modelling','Advance Big Data Analytics']}],
work:[
 {t:'PT Panca Jaya Setia',sub:'Administrative Staff, GIIAS 2024',when:'July 2024 · 12 days',story:'Administrative support at the GIIAS 2024 exhibition.',role:'Managed sales order data and recaps in Google Sheets, coordinated operational supplies, and handled guest tickets and administration.',results:R,photos:p('pjs',3)},
 {t:'PT Tunas Ridean Tbk',sub:'Administrative Intern (vocational school)',when:'Mar – Apr 2023',story:'A two-month vocational school internship in Jakarta.',role:'Kept sales invoices and customer records, logged demo car loans and mileage, processed orders in Microsoft Dynamics 365 and updated STNK records.',results:R,photos:p('tr',3)}],
orgs:[
 {t:'Lions Badminton (UMN)',sub:'Treasurer, Executive Board',when:'Nov 2025 – Nov 2026',story:'The badminton community at UMN.',role:'Kept financial records, tracked income and expenses, helped plan budgets and prepared reports.',results:'Helped coordinate the needs of 40+ participants at each meeting.',photos:p('lions',3).concat('img/lions9.jpg')},
 {t:'Lions Badminton Cup 2026',sub:'Tenant Relations, Event Operations',when:'Oct – Nov 2026',story:'A badminton cup run by a 40+ person committee.',role:'Managed event expenses, equipment and consumption, and coordinated with 5+ tenants.',results:R,photos:p('lbc',4)},
 {t:'Latihan Dasar Kepemimpinan 2026',sub:'Consumption Committee',when:'2026',story:'[ADD: story]',role:'Consumption Committee.',results:R,photos:p('ldk',2)},
 {t:'Perkenalan Prodi Sistem Informasi 2026',sub:'Security Coordinator',when:'2026',story:'[ADD: story]',role:'Security Coordinator.',results:R,photos:p('pp',3)},
 {t:'Sportskuy 2026',sub:'Committee Member, Badminton Competition',when:'2026',story:'[ADD: story]',role:'Committee Member, Badminton Competition.',results:R,photos:p('sk',3)},
 {t:'Social Is Me 2026',sub:'Security Coordinator',when:'2026',story:'[ADD: story]',role:'Security Coordinator.',results:R,photos:p('sim26',3)},
 {t:'Social Is Me 2025',sub:'Security Committee Member',when:'2025',story:'[ADD: story]',role:'Security Committee Member.',results:R,photos:p('sim25',3)},
 {t:'UMN Festival 2025',sub:'Committee Member, Badminton Tournament',when:'2025',story:'[ADD: story]',role:'Committee Member, Badminton Tournament.',results:R,photos:p('uf',3)}],
projects:[
 {photos:p('crop',3),links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Big%20Data%20Analytics']],t:'Cloud Crop Recommendation',sub:'Big Data Analytics',when:'Nov 2026',art:'net',tags:['BigQuery ML'],story:'Cloud-based analytics to support farming decisions at GrowSync Tech.',role:'Prepared and explored the data and built a logistic regression classifier with Google BigQuery ML.',results:'About 0.907 accuracy in recommending crop types.'},
 {photos:p('churn',3),links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Advance%20Big%20Data%20Analytics']],t:'Banking Customer Churn Analytics',sub:'Advance Big Data Analytics',when:'Oct 2026',art:'bars',tags:['SAS'],story:'An end-to-end CRISP-DM solution on 10,127 customer records.',role:'Prepared data in SAS Studio, built KPI, path and network dashboards in SAS Viya, and a logistic regression churn model.',results:'617 high-risk, 877 medium-risk and 8,633 low-risk customers. A 10,000-run Monte Carlo simulation estimated about 340 of the high-risk group could be retained (90% interval 236–441).'},
 {photos:p('dwh',3),t:'Research Publication Data Warehouse',sub:'Data Warehouse, Group 4',when:'Dec 2025',art:'star',tags:['Power BI','DAX','Power Query','ETL'],story:'UMN research publications, 2020–2025, as a star schema.',role:'Built 1 fact, 1 bridge and 7 dimension tables, a repeatable Power Query ETL and DAX measures.',results:'Dashboards with drill-down and faculty-level security showed a 2023–2024 spike dominated by Q4 journals, with quality improving in 2025.'},
 {photos:p('defo',3),t:'Global Deforestation Dashboard',sub:'Data Visualization, Group 7',when:'2026',art:'line',tags:['Tableau'],story:'Tree cover loss across 226 countries, 2001–2025.',role:'Designed 4 interactive dashboards with drill-down, calculated fields, K-means clusters and a 2026–2030 forecast.',results:'Forest area lost does not predict climate impact: Indonesia and Malaysia emit far more carbon per hectare than Russia and Canada.',links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Data%20Visualization'],['Open in Tableau Public','https://public.tableau.com/shared/G4FF2DRPQ']]},
 {photos:p('food',3),links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Data%20Modeling']],t:'Food Delivery Time Prediction',sub:'Data Modelling, Group 6',when:'[ADD: date]',art:'scatter',tags:['Python'],story:'Predicting delivery time from 1,000 records.',role:'Built leakage-safe pipelines, compared 5 regression models, tuned XGBoost and deployed a Streamlit app.',results:'Linear Regression won: test R² 0.82, MAE 6.08 minutes.'},
 {photos:p('dl',2),links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Deep%20Learning']],t:'Post-Disaster Recovery Needs Classifier',sub:'Deep Learning course paper, Group 7',when:'Dec 2026',art:'net',tags:['Python'],story:'Classifying flood and landslide news from West Java, using text and photos.',role:Q,results:'The hybrid IndoBERT + ResNet18 model scored the highest macro-F1 (0.873) on 78 test articles.'},
 {photos:p('db',3),links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Database%20Systems']],t:'Fix & Ride Workshop Database',sub:'Database Systems, team of 5',when:'2025',art:'star',tags:['SQL (MySQL)'],story:'An online car workshop system with admin and customer roles.',role:'Project Manager. Led the team; MySQL design (UNF to 3NF, 9 tables) and a PHP web system.',results:'Delivered booking, tire and oil orders, emergency towing and admin panels.'},
 {photos:p('stat',2),links:[['View on GitHub','https://github.com/PatriciaArleneBachtar/Portofolio/tree/main/Probability%20Statics']],t:'Social Media and Teen Consumer Behaviour',sub:'Probability and Statistics, Group 6',when:'Jun 2025',art:'scatter',tags:['R'],story:'A study of how social media relates to consumptive behaviour in teenagers.',role:Q,results:'Advertisement frequency alone did not significantly influence impulsive buying (Spearman rho 0.202, p = 0.055).'}],
certs:[
 {t:'UI/UX Research Design',sub:'KarirNex short class',when:'Aug 2026 · valid to Aug 2027',photos:p('knx',1)},
 {t:'Introduction to Data Analytics',sub:'RevoU',when:'Dec 2025',photos:p('rev',1)},
 {t:'Introduction to Data Science',sub:'Cisco Networking Academy',when:'Dec 2025'},
 {t:'Introduction to Modern AI',sub:'Cisco Networking Academy',when:'Dec 2025'},
 {t:'UI/UX Design Training, IFC 2025',sub:'Universitas Udayana',when:'Sep 2025',photos:p('ifc',3)}],
skills:{'Analytics & BI':['Tableau','Power BI','DAX','Power Query','SAS','Microsoft Excel'],'Data & programming':['SQL (MySQL)','Python','R','ETL','BigQuery ML'],'Tools':['Google Colab','Jupyter Notebook','Microsoft Dynamics 365','Canva']}
};
